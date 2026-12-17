import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { hashEmbedding } from "../embeddings";
import { contentHash } from "../hash";
import { proposeWeights, type Sample } from "../scoring/learn";
import { loadTaxonomy } from "../taxonomy";
import { importProjectCsv, importTradeCsv, type ColumnMapping, type TradeRow } from "../trade";
import { collectorRisks } from "../compliance";
import { competitionGroups } from "../competition";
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

let memory: State | null = null;

function file(): string {
  const dir = process.env.VERCEL ? path.join(tmpdir(), "pumpradar") : path.join(process.cwd(), "data");
  mkdirSync(dir, { recursive: true });
  return path.join(dir, "state.json");
}

function readSnapshot(): State | null {
  try {
    const raw = readFileSync(path.join(process.cwd(), "fixtures", "demo-state.json"), "utf8");
    return { ...empty(), ...JSON.parse(raw) } as State;
  } catch {
    return null;
  }
}

function load(): State {
  if (memory) return memory;
  try {
    memory = { ...empty(), ...JSON.parse(readFileSync(file(), "utf8")) } as State;
    return memory;
  } catch {
    memory = readSnapshot() ?? empty();
    return memory;
  }
}

function save(state: State) {
  memory = state;
  try {
    writeFileSync(file(), JSON.stringify(state));
  } catch {
    // A hosted copy can keep the working set in memory when the disk is read-only.
  }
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
  if (typeof row.payload.url === "string" && row.payload.url.startsWith("https://")) return row.payload.url;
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

export function feed(query: FeedQuery, limit = 200) {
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
  return { rows: rows.slice(0, limit), total: rows.length, minScore };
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

const NIP_SOURCE = "https://www.pppinindia.gov.in/report/Report-of-the%20Task-Force-National-Infrastructure-Pipeline-(NIP)-%20Volume-3A_1686032737.pdf";

const nipStage: Record<string, string> = {
  "under implementation": "construction",
  conceptualisation: "announced",
  development: "feed_design",
};

export function importNipProjects() {
  const state = load();
  const rows = JSON.parse(readFileSync(path.join(process.cwd(), "fixtures", "nip-mopng-projects.json"), "utf8")) as Array<{
    n: number;
    name: string;
    agency: string | null;
    stage: string;
    tpc: number | null;
  }>;
  let inserted = 0;
  for (const row of rows) {
    const externalId = `NIP-MOPNG-${String(row.n).padStart(3, "0")}`;
    if (state.items.some((item) => item.sourceKey === "nip_mopng" && item.externalId === externalId)) continue;
    const name = row.name.split(/\s---\s|\*\*/)[0].replace(/\s+/g, " ").trim();
    const agency = row.agency ?? "not named in the table";
    const cost = row.tpc == null ? "not stated" : `Rs ${row.tpc.toLocaleString("en-IN")} crore`;
    state.items.push(enrichItem({
      id: randomUUID(),
      sourceKey: "nip_mopng",
      externalId,
      kind: "project",
      title: name,
      body: `${name}. Implementing agency ${agency}. NIP stage: ${row.stage}. Estimated total project cost ${cost}. Listed in Table 5 of the NIP Task Force report, Ministry of Petroleum and Natural Gas.`,
      state: null,
      closingAt: null,
      publishedAt: "2020-04-29T00:00:00Z",
      valueInrCrore: row.tpc,
      sourceValue: row.tpc == null ? null : cost,
      stage: nipStage[row.stage] ?? null,
      url: NIP_SOURCE,
      org: row.agency,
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
  if (inserted > 0) save(state);
  return inserted;
}

export function ensureFixtureData() {
  if (load().items.length === 0) runFixturePipeline();
  importNipProjects();
}

export function sourcedProjects() {
  return load().items
    .filter((item) => item.sourceKey === "nip_mopng" && item.kind === "project")
    .sort((a, b) => (b.valueInrCrore ?? 0) - (a.valueInrCrore ?? 0));
}

export function countsByKind() {
  const counts: Record<string, number> = { tender: 0, project: 0, news: 0, trade: 0 };
  for (const item of load().items) counts[item.kind] = (counts[item.kind] ?? 0) + 1;
  return counts;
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

export function competitionReport() {
  return competitionGroups(load().items, loadTaxonomy());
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
