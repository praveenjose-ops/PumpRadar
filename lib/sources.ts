export const SOURCES = {
  cppp: { name: "Central Public Procurement Portal", kind: "tender" },
  gem: { name: "Government e-Marketplace", kind: "tender" },
  project_csv: { name: "Project CSV import", kind: "project" },
  news_rss: { name: "News and RSS", kind: "news" },
  dgcis: { name: "DGCI&S monthly trade", kind: "trade" },
} as const;

export type SourceKey = keyof typeof SOURCES;
