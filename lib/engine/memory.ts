import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { hashEmbedding } from "../embeddings";
import { contentHash } from "../hash";
import { proposeWeights, type Sample } from "../scoring/learn";
import { loadTaxonomy } from "../taxonomy";
import { importProjectCsv, importTradeCsv, type ColumnMapping, type TradeRow } from "../trade";
import { collectorRisks } from "../compliance";
import { enrichItem, mergeNearDuplicate, planAlerts, planBrief, type EngineAlert, type EngineItem } from "./plan";

type Feedback = { itemId: string; label: "relevant" | "not_relevant" | "won" | "lost"; at: string };
type DeadLetter = { id: string; source: string; error: string; attempts: number; at: string };
type Run = { id: string; job: string; status: string; startedAt: string; finishedAt: string | null; counts: Record<string, number>; error: string | null };
type Brief = { id: string; createdAt: string; payload: ReturnType<typeof planBrief> };

type State = {
  items: EngineItem[];
  alerts: EngineAlert[];
  feedback: Feedback[];
  deadLetters: DeadLetter[];
  runs: Run[];
  briefs: Brief[];
  views: { name: string; filters: Record<string, string> }[];
  mappings: { sourceKey: string; mapping: ColumnMapping }[];
  trade: TradeRow[];
  proposals: { at: string; sampleSize: number; proposal: unknown }[];
};

const empty = (): State => ({
  items: [],
  alerts: [],
  feedback: [],
  deadLetters: [],
  runs: [],
  briefs: [],
  views: [],
  mappings: [],
  trade: [],
  proposals: [],
});

function file(): string {
  const dir = path.join(process.cwd(), "data");
  mkdirSync(dir, { recursive: true });
  return path.join(dir, "state.json");
}

function load(): State {
  try {
    return { ...empty(), ...JSON.parse(readFileSync(file(), "utf8")) } as State;
  } catch {
    return empty();
  }
}

function save(state: State) {
  writeFileSync(file(), JSON.stringify(state));
}

export type FeedQuery = {
  kind?: string;
  application?: string;
  state?: string;
  pump?: string;
  minScore?: string;
  withinDays?: string;
  sort?: string;
};

function fixtureUrl(row: { source_key: string; external_id: string; payload: Record<string, unknown> }): string {
  return `https://sources.pumpradar.local/${row.source_key}/${encodeURIComponent(row.external_id)}`;
}

export function resetLocalState() {
  save(empty());
}

export function runFixturePipeline() {
  const started = new Date().toISOString();
  const state = load();
  const taxonomy = loadTaxonomy();
  const fixtures = JSON.parse(readFileSync(path.join(process.cwd(), "fixtures", "items.json"), "utf8")) as Array<{
    source_key: string;
    external_id: string;
    kind: EngineItem["kind"];
    title: string;
    body: string;
    state: string | null;
    closing_at: string | null;
    published_at: string;
    value_inr_crore: string | null;
    source_value: string | null;
    stage: string | null;
    payload: Record<string, unknown>;
  }>;
  let inserted = 0;
  let merged = 0;
  for (const row of fixtures) {
    const hash = contentHash(row.payload);
    if (state.items.some((item) => item.sourceKey === row.source_key && item.externalId === row.external_id)) continue;
    const base: EngineItem = {
      id: randomUUID(),
      sourceKey: row.source_key,
      externalId: row.external_id,
      kind: row.kind,
      title: row.title,
      body: row.body,
      state: row.state,
      closingAt: row.closing_at,
      publishedAt: row.published_at,
      valueInrCrore: row.value_inr_crore ? Number(row.value_inr_crore) : null,
      sourceValue: row.source_value,
      stage: row.stage,
      url: fixtureUrl(row),
      org: typeof row.payload.buyer === "string" ? row.payload.buyer : typeof row.payload.owner === "string" ? row.payload.owner : null,
      raw: row.payload,
      contentHash: hash,
      embedding: hashEmbedding(`${row.title}\n${row.body}`),
      mergedFrom: [],
      applicationGroupId: null,
      pumpTypes: [],
      ruleScore: null,
      llmRelevance: null,
      finalScore: null,
      valueBand: null,
      rationale: null,
      enrichmentStatus: null,
      modelVersion: null,
      taxonomyVersion: null,
      hardExclude: false,
      featureCounts: null,
    };
    const deduped = mergeNearDuplicate(state.items, base);
    if (deduped.mergedInto) {
      const target = state.items.find((item) => item.id === deduped.mergedInto);
      if (target && !target.mergedFrom.includes(row.external_id)) target.mergedFrom.push(row.external_id);
      merged += 1;
      continue;
    }
    state.items.push(enrichItem(base, taxonomy));
    inserted += 1;
  }
  const competitors = taxonomy.watchlists.competitors ?? [];
  const planned = planAlerts(state.items, taxonomy, competitors);
  let alerts = 0;
  for (const alert of planned) {
    if (state.alerts.some((row) => row.id === alert.id)) continue;
    state.alerts.push(alert);
    alerts += 1;
  }
  const brief = { id: randomUUID(), createdAt: new Date().toISOString(), payload: planBrief(state.items, state.trade, taxonomy) };
  state.briefs.unshift(brief);
  const counts = { inserted, merged, alerts, items: state.items.length, deadLetters: state.deadLetters.length };
  state.runs.unshift({ id: randomUUID(), job: "fixture-pipeline", status: "complete", startedAt: started, finishedAt: new Date().toISOString(), counts, error: null });
  save(state);
  return counts;
}

export function importTradeText(text: string) {
  const state = load();
  const mapping = state.mappings.find((row) => row.sourceKey === "trade")?.mapping ?? {};
  const result = importTradeCsv(text, mapping, loadTaxonomy());
  let inserted = 0;
  for (const row of result.rows) {
    const externalId = `${row.hsCode}:${row.period}:${row.country}`;
    if (state.trade.some((item) => item.hsCode === row.hsCode && item.period === row.period && item.country === row.country)) continue;
    state.trade.push(row);
    state.items.push(enrichItem({
      id: randomUUID(),
      sourceKey: "dgcis",
      externalId,
      kind: "trade",
      title: `HS ${row.hsCode} ${row.period} ${row.country}`,
      body: `Monthly aggregate. Value USD ${row.valueUsd}. Quantity ${row.quantity ?? "not provided"}. PD trend ${row.pdTrend ? "included" : "monitor only"}.`,
      state: null,
      closingAt: null,
      publishedAt: new Date().toISOString(),
      valueInrCrore: null,
      sourceValue: `USD ${row.valueUsd}`,
      stage: null,
      url: null,
      org: row.country,
      raw: row,
      contentHash: contentHash(row),
      embedding: null,
      mergedFrom: [],
      applicationGroupId: null,
      pumpTypes: [],
      ruleScore: null,
      llmRelevance: null,
      finalScore: null,
      valueBand: null,
      rationale: null,
      enrichmentStatus: null,
      modelVersion: null,
      taxonomyVersion: null,
      hardExclude: false,
      featureCounts: null,
    }, loadTaxonomy()));
    inserted += 1;
  }
  save(state);
  return { inserted, rejected: result.rejected };
}

export function importProjectText(text: string) {
  const state = load();
  const mapping = state.mappings.find((row) => row.sourceKey === "projects")?.mapping ?? {};
  const rows = importProjectCsv(text, mapping);
  let inserted = 0;
  for (const row of rows) {
    const externalId = row.name;
    if (state.items.some((item) => item.sourceKey === "project_csv" && item.externalId === externalId)) continue;
    state.items.push(enrichItem({
      id: randomUUID(),
      sourceKey: "project_csv",
      externalId,
      kind: "project",
      title: row.name,
      body: `${row.promoter}. Sector ${row.sector}. Completion ${row.completion ?? "not provided"}.`,
      state: row.state || null,
      closingAt: null,
      publishedAt: new Date().toISOString(),
      valueInrCrore: row.capexCrore,
      sourceValue: row.sourceValue,
      stage: row.stage,
      url: null,
      org: row.promoter,
      raw: row,
      contentHash: contentHash(row),
      embedding: null,
      mergedFrom: [],
      applicationGroupId: null,
      pumpTypes: [],
      ruleScore: null,
      llmRelevance: null,
      finalScore: null,
      valueBand: null,
      rationale: null,
      enrichmentStatus: null,
      modelVersion: null,
      taxonomyVersion: null,
      hardExclude: false,
      featureCounts: null,
    }, loadTaxonomy()));
    inserted += 1;
  }
  save(state);
  return { inserted };
}

export function feed(query: FeedQuery) {
  const taxonomy = loadTaxonomy();
  const minDefault = taxonomy.scoring.min_feed_score;
  const minScore = query.minScore ? Number(query.minScore) : minDefault;
  const now = Date.now();
  let rows = load().items.filter((item) => !item.hardExclude);
  if (query.kind) rows = rows.filter((item) => item.kind === query.kind);
  if (query.application) rows = rows.filter((item) => item.applicationGroupId === query.application);
  if (query.state) rows = rows.filter((item) => item.state === query.state);
  const pump = query.pump;
  if (pump) rows = rows.filter((item) => item.pumpTypes.includes(pump));
  rows = rows.filter((item) => (item.finalScore ?? 0) >= minScore);
  if (query.withinDays) {
    const days = Number(query.withinDays);
    rows = rows.filter((item) => {
      if (!item.closingAt) return false;
      const closing = new Date(item.closingAt).getTime();
      return closing >= now && closing <= now + days * 24 * 60 * 60 * 1000;
    });
  }
  rows.sort((a, b) => query.sort === "closing" ? (a.closingAt ?? "").localeCompare(b.closingAt ?? "") : (b.finalScore ?? 0) - (a.finalScore ?? 0));
  return { rows: rows.slice(0, 100), total: rows.length, minScore };
}

export function getItem(id: string) {
  const state = load();
  const item = state.items.find((row) => row.id === id) ?? null;
  if (!item) return null;
  const related = state.items.filter((row) => row.id !== id && row.applicationGroupId && row.applicationGroupId === item.applicationGroupId).slice(0, 5);
  return { item, related };
}

export function projectsByStage() {
  const stages = ["announced", "approvals", "feed_design", "epc_award", "tender_open", "construction", "commissioning", "unset"];
  const items = load().items.filter((item) => item.kind === "project");
  return stages.map((stage) => ({
    stage,
    items: items.filter((item) => (item.stage ?? "unset") === stage),
  }));
}

export function addFeedback(itemId: string, label: Feedback["label"]) {
  const state = load();
  state.feedback.push({ itemId, label, at: new Date().toISOString() });
  save(state);
}

export function snapshot() {
  const state = load();
  const failed = state.items.filter((item) => item.enrichmentStatus === "needs_review").length;
  const bySource: Record<string, number> = {};
  for (const item of state.items) bySource[item.sourceKey] = (bySource[item.sourceKey] ?? 0) + 1;
  const scores = state.items.map((item) => item.finalScore).filter((score): score is number => score != null);
  const mean = scores.length ? scores.reduce((sum, score) => sum + score, 0) / scores.length : 0;
  return {
    mode: "local-file",
    counts: bySource,
    items: state.items.length,
    failed,
    alerts: state.alerts.length,
    deadLetters: state.deadLetters,
    runs: state.runs.slice(0, 12),
    meanScore: mean,
    risks: collectorRisks(),
    proposals: state.proposals.slice(0, 5),
    llmCostUsd: 0,
  };
}

export function listAlerts() {
  const state = load();
  return state.alerts.map((alert) => ({ ...alert, item: state.items.find((item) => item.id === alert.itemId) ?? null }));
}

export function latestBrief() {
  return load().briefs[0] ?? null;
}

export function listViews() {
  return load().views;
}

export function saveView(name: string, filters: Record<string, string>) {
  const state = load();
  state.views = state.views.filter((view) => view.name !== name);
  state.views.push({ name, filters });
  save(state);
}

export function saveMapping(sourceKey: string, mapping: ColumnMapping) {
  const state = load();
  state.mappings = state.mappings.filter((row) => row.sourceKey !== sourceKey);
  state.mappings.push({ sourceKey, mapping });
  save(state);
}

export function currentMappings() {
  return load().mappings;
}

export function fitFromFeedback() {
  const state = load();
  const samples: Sample[] = [];
  for (const row of state.feedback) {
    const item = state.items.find((candidate) => candidate.id === row.itemId);
    if (!item?.featureCounts) continue;
    const y = row.label === "relevant" || row.label === "won" ? 1 : 0;
    samples.push({ y, ...item.featureCounts });
  }
  const proposal = proposeWeights(samples);
  state.proposals.unshift({ at: new Date().toISOString(), sampleSize: proposal.sampleSize, proposal });
  save(state);
  return proposal;
}

export function recordDeadLetter(source: string, error: string, attempts: number) {
  const state = load();
  state.deadLetters.push({ id: randomUUID(), source, error, attempts, at: new Date().toISOString() });
  save(state);
}
