import { z } from "zod";
import type { Taxonomy } from "../taxonomy";
import { ruleScore, type RuleResult } from "./rule-score";

const wordCount = (value: string) => value.trim().split(/\s+/).filter(Boolean).length;

export const enrichmentOutputSchema = z.object({
  sector: z.string().nullable(),
  application: z.string().nullable(),
  pump_types: z.array(z.string()),
  relevance: z.number(),
  value_band: z.string().nullable(),
  stage: z.string().nullable(),
  rationale: z.string().refine((value) => wordCount(value) <= 40, "rationale over 40 words"),
});

export type EnrichmentOutput = z.infer<typeof enrichmentOutputSchema>;

export type ScoredItem = {
  rule: RuleResult;
  output: EnrichmentOutput;
  finalScore: number;
  status: "complete" | "needs_review";
  modelVersion: string;
};

function pumpTypesInText(text: string, ids: string[], taxonomy: Taxonomy): string[] {
  return ids.filter((id) => {
    const label = taxonomy.pump_types[id]?.label ?? id;
    return text.toLowerCase().includes(id.replaceAll("_", " ")) || text.toLowerCase().includes(label.toLowerCase());
  });
}

/** Offline matcher. A configured LLM replaces this; a failed parse retries once, then needs_review. */
export function deterministicEnrich(input: { title: string; body: string; stage: string | null; valueInrCrore: number | null }, taxonomy: Taxonomy): ScoredItem {
  const rule = ruleScore(input, taxonomy);
  const group = taxonomy.application_groups.find((row) => row.id === rule.applicationGroupId);
  const text = `${input.title}\n${input.body}`;
  const pumps = group ? pumpTypesInText(text, group.pump_types, taxonomy) : [];
  const relevance = Math.min(
    taxonomy.scoring.max_score,
    rule.matched.reduce((sum, row) => sum + row.weight, 0),
  );
  const rationale = group
    ? `${group.label}. Matched ${rule.matched.length} taxonomy terms.`
    : "No application group matched.";
  const output: EnrichmentOutput = {
    sector: group?.label ?? null,
    application: group?.id ?? null,
    pump_types: pumps,
    relevance,
    value_band: group?.typical_value_band ?? null,
    stage: input.stage,
    rationale,
  };
  const parsed = enrichmentOutputSchema.safeParse(output);
  if (!parsed.success) {
    return { rule, output, finalScore: 0, status: "needs_review", modelVersion: "deterministic-taxonomy-matcher" };
  }
  const finalScore = Math.min(
    taxonomy.scoring.max_score,
    taxonomy.scoring.final_blend.rule * rule.ruleScore + taxonomy.scoring.final_blend.llm * parsed.data.relevance,
  );
  return { rule, output: parsed.data, finalScore, status: "complete", modelVersion: "deterministic-taxonomy-matcher" };
}

export function scoreFromModel(raw: unknown, input: { title: string; body: string; stage: string | null; valueInrCrore: number | null }, taxonomy: Taxonomy, retryRaw?: unknown): ScoredItem {
  const rule = ruleScore(input, taxonomy);
  const first = enrichmentOutputSchema.safeParse(raw);
  const second = first.success || retryRaw === undefined ? first : enrichmentOutputSchema.safeParse(retryRaw);
  if (!second.success) {
    return {
      rule,
      output: {
        sector: null,
        application: null,
        pump_types: [],
        relevance: 0,
        value_band: null,
        stage: input.stage,
        rationale: "Model output failed validation.",
      },
      finalScore: 0,
      status: "needs_review",
      modelVersion: "llm",
    };
  }
  const finalScore = Math.min(
    taxonomy.scoring.max_score,
    taxonomy.scoring.final_blend.rule * rule.ruleScore + taxonomy.scoring.final_blend.llm * second.data.relevance,
  );
  return { rule, output: second.data, finalScore, status: "complete", modelVersion: "llm" };
}
