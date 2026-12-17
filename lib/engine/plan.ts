import { classifyCompetition, competitionGroups } from "../competition";
import { cosine, DEDUPE_CANDIDATE_WINDOW, hashEmbedding, NEAR_DUPLICATE_COSINE } from "../embeddings";
import { deterministicEnrich } from "../scoring/enrich";
import type { Taxonomy } from "../taxonomy";
import type { TradeRow } from "../trade";
import { tradeTrends } from "../trade";

export type Kind = "tender" | "project" | "news" | "trade";

export type EngineItem = {
  id: string;
  sourceKey: string;
  externalId: string;
  kind: Kind;
  title: string;
  body: string;
  state: string | null;
  closingAt: string | null;
  publishedAt: string;
  valueInrCrore: number | null;
  sourceValue: string | null;
  stage: string | null;
  url: string | null;
  org: string | null;
  raw: unknown;
  contentHash: string;
  embedding: number[] | null;
  mergedFrom: string[];
  applicationGroupId: string | null;
  pumpTypes: string[];
  ruleScore: number | null;
  llmRelevance: number | null;
  finalScore: number | null;
  valueBand: string | null;
  rationale: string | null;
  enrichmentStatus: string | null;
  modelVersion: string | null;
  taxonomyVersion: string | null;
  hardExclude: boolean;
  featureCounts: { strong: number; medium: number; weak: number; negative: number; hardExclude: number } | null;
};

export type EngineAlert = { id: string; itemId: string; kind: "instant_tender" | "instant_news" | "digest"; reason: string };

const DAY = 24 * 60 * 60 * 1000;

export function enrichItem(item: EngineItem, taxonomy: Taxonomy): EngineItem {
  const scored = deterministicEnrich(
    { title: item.title, body: item.body, stage: item.stage, valueInrCrore: item.valueInrCrore },
    taxonomy,
  );
  return {
    ...item,
    embedding: item.embedding ?? hashEmbedding(`${item.title}\n${item.body}`),
    applicationGroupId: scored.output.application,
    pumpTypes: scored.output.pump_types,
    ruleScore: scored.rule.ruleScore,
    llmRelevance: scored.output.relevance,
    finalScore: scored.finalScore,
    valueBand: scored.output.value_band,
    rationale: scored.output.rationale,
    enrichmentStatus: scored.status,
    modelVersion: scored.modelVersion,
    taxonomyVersion: taxonomy.taxonomy_version,
    hardExclude: scored.rule.hardExclude,
    featureCounts: scored.rule.featureCounts,
  };
}

export function mergeNearDuplicate(existing: EngineItem[], incoming: EngineItem): { item: EngineItem; mergedInto: string | null } {
  if (incoming.kind !== "news" || !incoming.embedding) return { item: incoming, mergedInto: null };
  const candidates = existing.filter((item) => item.kind === "news" && item.embedding).slice(-DEDUPE_CANDIDATE_WINDOW);
  for (const candidate of candidates) {
    if (!candidate.embedding || !incoming.embedding) continue;
    if (cosine(candidate.embedding, incoming.embedding) > NEAR_DUPLICATE_COSINE) {
      return { item: incoming, mergedInto: candidate.id };
    }
  }
  return { item: incoming, mergedInto: null };
}

export function planAlerts(items: EngineItem[], taxonomy: Taxonomy, competitors: string[], now = Date.now()): EngineAlert[] {
  const alerts: EngineAlert[] = [];
  for (const item of items) {
    if (item.finalScore == null || item.hardExclude) continue;
    const closing = item.closingAt ? new Date(item.closingAt).getTime() : null;
    const within10 = closing != null && closing >= now && closing <= now + 10 * DAY;
    if (item.kind === "tender" && item.finalScore >= taxonomy.scoring.min_alert_score && within10) {
      alerts.push({ id: `${item.id}:instant_tender`, itemId: item.id, kind: "instant_tender", reason: "Score is at the alert threshold and closing is within 10 days." });
      continue;
    }
    const move = classifyCompetition(item, taxonomy, competitors);
    if (move) {
      alerts.push({ id: `${item.id}:instant_news`, itemId: item.id, kind: "instant_news", reason: `${move.label}: ${move.competitor}` });
      continue;
    }
    if (item.finalScore >= taxonomy.scoring.min_feed_score) {
      alerts.push({ id: `${item.id}:digest`, itemId: item.id, kind: "digest", reason: "Included in the weekly digest." });
    }
  }
  return alerts;
}

export function planBrief(items: EngineItem[], trade: TradeRow[], taxonomy: Taxonomy) {
  const tenders = items
    .filter((item) => item.kind === "tender" && !item.hardExclude && (item.finalScore ?? 0) >= taxonomy.scoring.min_feed_score)
    .sort((a, b) => (b.finalScore ?? 0) - (a.finalScore ?? 0))
    .slice(0, 10)
    .map((item) => ({ id: item.id, title: item.title, closingAt: item.closingAt, url: item.url, finalScore: item.finalScore }));
  const projects = items
    .filter((item) => item.kind === "project" && !item.hardExclude)
    .sort((a, b) => (b.finalScore ?? 0) - (a.finalScore ?? 0))
    .slice(0, 5)
    .map((item) => ({
      id: item.id,
      title: item.title,
      state: item.state,
      stage: item.stage,
      pumpTypes: item.pumpTypes,
      application: item.applicationGroupId,
      url: item.url,
    }));
  const competitorMoves = competitionGroups(items, taxonomy).map((group) => ({
    id: group.id,
    label: group.label,
    items: group.items.slice(0, 5).map((item) => ({ id: item.id, title: item.title, url: item.url, competitor: item.competitor })),
  }));
  const trend = tradeTrends(trade).slice(-8);
  const actions = [...tenders.slice(0, 2), ...projects.slice(0, 1)].map((item) => {
    const when = "closingAt" in item && item.closingAt ? ` Closing ${item.closingAt}.` : "";
    return `Follow up on “${item.title}”.${when} Source: ${item.url ?? "no url on the item"}.`;
  });
  return {
    territory: "Unassigned",
    territoryNote: "Sales territories are not in the taxonomy, so this brief is not split.",
    tenders,
    projects,
    competitorMoves,
    tradeTrend: trend,
    actions,
    excludedHs: "841320",
  };
}
