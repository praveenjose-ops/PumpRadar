import type { Taxonomy } from "./taxonomy";

export type TradeRow = {
  hsCode: string;
  period: string;
  country: string;
  valueUsd: number;
  quantity: number | null;
  pdTrend: boolean;
};

export type ColumnMapping = Record<string, string>;

export const TRADE_FIELDS = ["hs_code", "period", "country", "value_usd", "quantity"] as const;
export const PROJECT_FIELDS = ["name", "promoter", "sector", "state", "capex", "stage", "completion"] as const;

const ALLOWED = new Set(["841350", "841360", "841320", "841391"]);

export function parseCsv(text: string): string[][] {
  return text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.split(",").map((cell) => cell.trim()));
}

export function importTradeCsv(text: string, mapping: ColumnMapping, taxonomy: Taxonomy): { rows: TradeRow[]; rejected: string[] } {
  const table = parseCsv(text);
  const header = table[0] ?? [];
  const index = (field: string) => header.indexOf(mapping[field] ?? field);
  const rows: TradeRow[] = [];
  const rejected: string[] = [];
  const allowed = new Set(taxonomy.trade_hs_codes.map((row) => row.code));
  for (const cells of table.slice(1)) {
    const code = cells[index("hs_code")] ?? "";
    if (!allowed.has(code) || !ALLOWED.has(code)) {
      rejected.push(code || "(blank)");
      continue;
    }
    const value = Number(cells[index("value_usd")]);
    if (!Number.isFinite(value)) {
      rejected.push(code);
      continue;
    }
    const quantityRaw = cells[index("quantity")];
    const quantity = quantityRaw ? Number(quantityRaw) : null;
    rows.push({
      hsCode: code,
      period: cells[index("period")] ?? "",
      country: cells[index("country")] ?? "",
      valueUsd: value,
      quantity: quantity != null && Number.isFinite(quantity) ? quantity : null,
      pdTrend: code !== "841320",
    });
  }
  return { rows, rejected };
}

export type TrendPoint = TradeRow & { mom: number | null; yoy: number | null };

export function tradeTrends(rows: TradeRow[]): TrendPoint[] {
  const series = rows.filter((row) => row.pdTrend);
  const key = (row: TradeRow) => `${row.hsCode}|${row.country}`;
  const byKey = new Map<string, TradeRow[]>();
  for (const row of series) {
    const list = byKey.get(key(row)) ?? [];
    list.push(row);
    byKey.set(key(row), list);
  }
  const points: TrendPoint[] = [];
  for (const list of byKey.values()) {
    const ordered = [...list].sort((a, b) => a.period.localeCompare(b.period));
    for (const row of ordered) {
      const prev = ordered.filter((item) => item.period < row.period).at(-1);
      const [year, month] = row.period.split("-");
      const yoyPeriod = year && month ? `${Number(year) - 1}-${month}` : "";
      const lastYear = ordered.find((item) => item.period === yoyPeriod);
      const mom = prev && prev.valueUsd !== 0 ? (row.valueUsd - prev.valueUsd) / prev.valueUsd : null;
      const yoy = lastYear && lastYear.valueUsd !== 0 ? (row.valueUsd - lastYear.valueUsd) / lastYear.valueUsd : null;
      points.push({ ...row, mom, yoy });
    }
  }
  return points.sort((a, b) => a.period.localeCompare(b.period) || a.hsCode.localeCompare(b.hsCode));
}

const STAGE_HINTS: [RegExp, string][] = [
  [/feed/, "feed_design"],
  [/epc/, "epc_award"],
  [/commission/, "commissioning"],
  [/construct/, "construction"],
  [/approv|clearance/, "approvals"],
  [/tender/, "tender_open"],
  [/announc/, "announced"],
];

export function mapProjectStage(text: string | null | undefined): string | null {
  if (!text) return null;
  const normalized = text.toLowerCase();
  for (const [pattern, stage] of STAGE_HINTS) {
    if (pattern.test(normalized)) return stage;
  }
  return null;
}

export type ProjectRow = {
  name: string;
  promoter: string;
  sector: string;
  state: string;
  capexCrore: number | null;
  sourceValue: string | null;
  stage: string | null;
  completion: string | null;
};

export function importProjectCsv(text: string, mapping: ColumnMapping): ProjectRow[] {
  const table = parseCsv(text);
  const header = table[0] ?? [];
  const index = (field: string) => header.indexOf(mapping[field] ?? field);
  return table.slice(1).map((cells) => {
    const capex = cells[index("capex")];
    const value = capex ? Number(capex) : null;
    return {
      name: cells[index("name")] ?? "",
      promoter: cells[index("promoter")] ?? "",
      sector: cells[index("sector")] ?? "",
      state: cells[index("state")] ?? "",
      capexCrore: value != null && Number.isFinite(value) ? value : null,
      sourceValue: capex ? `INR ${capex} crore` : null,
      stage: mapProjectStage(cells[index("stage")]),
      completion: cells[index("completion")] || null,
    };
  }).filter((row) => row.name);
}
