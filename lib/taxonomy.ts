import { readFileSync } from "node:fs";
import path from "node:path";
import { parse } from "yaml";

export type KeywordBag = {
  strong?: string[];
  medium?: string[];
  weak?: string[];
  negative?: string[];
};

export type ApplicationGroup = {
  id: string;
  label: string;
  sector_weight: number;
  pump_types: string[];
  typical_value_band: string;
  keywords: KeywordBag;
};

export type Taxonomy = {
  taxonomy_version: string;
  scoring: {
    keyword_weights: { strong: number; medium: number; weak: number };
    max_score: number;
    min_alert_score: number;
    min_feed_score: number;
    stage_bonus: Record<string, number>;
    value_bonus_inr_crore: { min: number; max: number; bonus: number }[];
    final_blend: { rule: number; llm: number };
  };
  pump_types: Record<string, { label?: string }>;
  application_groups: ApplicationGroup[];
  hard_exclude: string[];
  global_boost: KeywordBag;
  watchlists: Record<string, string[]>;
  competition: {
    focus: { id: string; label: string; phrases: string[] }[];
  };
  trade_hs_codes: { code: string; label: string }[];
};

export function loadTaxonomy(root = process.cwd()): Taxonomy {
  const file = path.join(root, "config", "pd_taxonomy.yaml");
  const text = readFileSync(file, "utf8").replace(/:\{/g, ": {");
  const parsed = parse(text) as Taxonomy;
  return parsed;
}
