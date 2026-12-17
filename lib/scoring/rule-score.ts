import type { Taxonomy } from "../taxonomy";
import { phraseMatches } from "./text";

export type RuleInput = {
  title: string;
  body: string;
  stage: string | null;
  valueInrCrore: number | null;
};

export type RuleResult = {
  ruleScore: number;
  applicationGroupId: string | null;
  sectorWeight: number | null;
  matched: { phrase: string; weight: number }[];
  negativeMatches: string[];
  hardExclude: boolean;
  globalBoost: number;
  stageBonus: number;
  valueBonus: number;
  featureCounts: { strong: number; medium: number; weak: number; negative: number; hardExclude: number };
};

function weightFor(level: "strong" | "medium" | "weak", taxonomy: Taxonomy): number {
  return taxonomy.scoring.keyword_weights[level];
}

function collect(
  text: string,
  bag: { strong?: string[]; medium?: string[]; weak?: string[] } | undefined,
  taxonomy: Taxonomy,
): { phrases: { phrase: string; weight: number }[]; counts: { strong: number; medium: number; weak: number } } {
  const phrases: { phrase: string; weight: number }[] = [];
  const counts = { strong: 0, medium: 0, weak: 0 };
  for (const level of ["strong", "medium", "weak"] as const) {
    for (const phrase of bag?.[level] ?? []) {
      if (!phraseMatches(text, phrase)) continue;
      phrases.push({ phrase, weight: weightFor(level, taxonomy) });
      counts[level] += 1;
    }
  }
  return { phrases, counts };
}

export function valueBonus(value: number | null, taxonomy: Taxonomy): number {
  if (value == null || Number.isNaN(value)) return 0;
  const bands = taxonomy.scoring.value_bonus_inr_crore;
  for (let i = 0; i < bands.length; i += 1) {
    const band = bands[i];
    if (!band) continue;
    const last = i === bands.length - 1;
    if (value >= band.min && (last ? value <= band.max : value < band.max)) return band.bonus;
  }
  return 0;
}

/** Rule score from the taxonomy. Negative keywords are recorded and not subtracted: the taxonomy sets no penalty. A hard exclude is flagged and does not change the number: the taxonomy does not say which score the cap applies to. */
export function ruleScore(input: RuleInput, taxonomy: Taxonomy): RuleResult {
  const text = `${input.title}\n${input.body}`;
  let best: { id: string; weight: number; phrases: { phrase: string; weight: number }[]; counts: { strong: number; medium: number; weak: number } } | null = null;
  for (const group of taxonomy.application_groups) {
    const found = collect(text, group.keywords, taxonomy);
    const contribution = group.sector_weight * found.phrases.reduce((sum, row) => sum + row.weight, 0);
    if (!best || contribution > best.weight * best.phrases.reduce((s, r) => s + r.weight, 0)) {
      best = { id: group.id, weight: group.sector_weight, phrases: found.phrases, counts: found.counts };
    }
  }
  const groupSum = best ? best.phrases.reduce((sum, row) => sum + row.weight, 0) : 0;
  const sectorWeight = groupSum > 0 && best ? best.weight : null;
  const global = collect(text, taxonomy.global_boost, taxonomy);
  const globalBoost = global.phrases.reduce((sum, row) => sum + row.weight, 0);
  const stageBonus = input.stage ? (taxonomy.scoring.stage_bonus[input.stage] ?? 0) : 0;
  const bonus = valueBonus(input.valueInrCrore, taxonomy);
  const weighted = (sectorWeight ?? 0) * groupSum + globalBoost + stageBonus + bonus;
  const rule = Math.min(taxonomy.scoring.max_score, weighted);
  const negativeMatches = taxonomy.application_groups.flatMap((group) =>
    (group.keywords.negative ?? []).filter((phrase) => phraseMatches(text, phrase)),
  );
  const hardExclude = taxonomy.hard_exclude.some((phrase) => phraseMatches(text, phrase));
  return {
    ruleScore: rule,
    applicationGroupId: groupSum > 0 && best ? best.id : null,
    sectorWeight,
    matched: [...(best && groupSum > 0 ? best.phrases : []), ...global.phrases],
    negativeMatches,
    hardExclude,
    globalBoost,
    stageBonus,
    valueBonus: bonus,
    featureCounts: {
      strong: (best?.counts.strong ?? 0) + global.counts.strong,
      medium: (best?.counts.medium ?? 0) + global.counts.medium,
      weak: (best?.counts.weak ?? 0) + global.counts.weak,
      negative: negativeMatches.length,
      hardExclude: hardExclude ? 1 : 0,
    },
  };
}
