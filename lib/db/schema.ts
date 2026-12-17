import {
  customType,
  index,
  jsonb,
  numeric,
  pgEnum,
  pgTable,
  primaryKey,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from "drizzle-orm/pg-core";

/** Width of the item embedding used for near-duplicate and similarity search. Week 1 leaves the column null. */
export const ITEM_EMBEDDING_DIMENSIONS = 1536;

const vector = customType<{ data: number[] | null; driverData: string | null }>({
  dataType() {
    return `vector(${ITEM_EMBEDDING_DIMENSIONS})`;
  },
});

export const itemKind = pgEnum("item_kind", ["tender", "project", "news", "trade"]);

export const feedbackLabel = pgEnum("feedback_label", [
  "relevant",
  "not_relevant",
  "won",
  "lost",
]);

export const sources = pgTable("sources", {
  id: uuid("id").primaryKey().defaultRandom(),
  key: text("key").notNull().unique(),
  name: text("name").notNull(),
  kind: itemKind("kind").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const rawItems = pgTable(
  "raw_items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    sourceId: uuid("source_id")
      .notNull()
      .references(() => sources.id),
    hash: text("hash").notNull(),
    externalId: text("external_id").notNull(),
    payload: jsonb("payload").notNull(),
    fetchedAt: timestamp("fetched_at", { withTimezone: true, mode: "date" }).notNull(),
  },
  (table) => [uniqueIndex("raw_items_source_hash").on(table.sourceId, table.hash)],
);

export const items = pgTable(
  "items",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    sourceId: uuid("source_id")
      .notNull()
      .references(() => sources.id),
    externalId: text("external_id").notNull(),
    kind: itemKind("kind").notNull(),
    title: text("title").notNull(),
    body: text("body").notNull(),
    state: text("state"),
    closingAt: timestamp("closing_at", { withTimezone: true, mode: "date" }),
    publishedAt: timestamp("published_at", { withTimezone: true, mode: "date" }).notNull(),
    valueInrCrore: numeric("value_inr_crore", { precision: 14, scale: 4 }),
    sourceValue: text("source_value"),
    stage: text("stage"),
    rawJson: jsonb("raw_json").notNull(),
    contentHash: text("content_hash").notNull(),
    embedding: vector("embedding"),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  },
  (table) => [
    uniqueIndex("items_source_external_id").on(table.sourceId, table.externalId),
    index("items_kind_idx").on(table.kind),
    index("items_closing_at_idx").on(table.closingAt),
  ],
);

export const enrichments = pgTable("enrichments", {
  id: uuid("id").primaryKey().defaultRandom(),
  itemId: uuid("item_id")
    .notNull()
    .references(() => items.id),
  taxonomyVersion: text("taxonomy_version").notNull(),
  modelVersion: text("model_version"),
  applicationGroupId: text("application_group_id"),
  pumpTypeId: text("pump_type_id"),
  ruleScore: numeric("rule_score", { precision: 6, scale: 2 }),
  llmRelevance: numeric("llm_relevance", { precision: 6, scale: 2 }),
  finalScore: numeric("final_score", { precision: 6, scale: 2 }),
  valueBand: text("value_band"),
  status: text("status").notNull(),
  detail: jsonb("detail"),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const deadLetters = pgTable("dead_letters", {
  id: uuid("id").primaryKey().defaultRandom(),
  source: text("source").notNull(),
  payload: jsonb("payload").notNull(),
  error: text("error").notNull(),
  attempts: numeric("attempts", { precision: 4, scale: 0 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const alerts = pgTable(
  "alerts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    itemId: uuid("item_id").references(() => items.id),
    kind: text("kind").notNull(),
    reason: text("reason").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("alerts_item_kind").on(table.itemId, table.kind)],
);

export const savedViews = pgTable("saved_views", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull().unique(),
  filters: jsonb("filters").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const columnMappings = pgTable("column_mappings", {
  id: uuid("id").primaryKey().defaultRandom(),
  sourceKey: text("source_key").notNull().unique(),
  mapping: jsonb("mapping").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const jobRuns = pgTable("job_runs", {
  id: uuid("id").primaryKey().defaultRandom(),
  job: text("job").notNull(),
  status: text("status").notNull(),
  startedAt: timestamp("started_at", { withTimezone: true, mode: "date" }).notNull(),
  finishedAt: timestamp("finished_at", { withTimezone: true, mode: "date" }),
  counts: jsonb("counts").notNull(),
  error: text("error"),
});

export const weightProposals = pgTable("weight_proposals", {
  id: uuid("id").primaryKey().defaultRandom(),
  taxonomyVersion: text("taxonomy_version").notNull(),
  proposal: jsonb("proposal").notNull(),
  sampleSize: numeric("sample_size", { precision: 8, scale: 0 }).notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const entities = pgTable(
  "entities",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    kind: text("kind").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("entities_kind_name").on(table.kind, table.name)],
);

export const itemEntities = pgTable(
  "item_entities",
  {
    itemId: uuid("item_id")
      .notNull()
      .references(() => items.id),
    entityId: uuid("entity_id")
      .notNull()
      .references(() => entities.id),
    relation: text("relation").notNull().default("mentioned"),
  },
  (table) => [primaryKey({ columns: [table.itemId, table.entityId, table.relation] })],
);

export const watchlists = pgTable("watchlists", {
  id: uuid("id").primaryKey().defaultRandom(),
  key: text("key").notNull().unique(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const watchlistEntries = pgTable(
  "watchlist_entries",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    watchlistId: uuid("watchlist_id")
      .notNull()
      .references(() => watchlists.id),
    name: text("name").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
  },
  (table) => [uniqueIndex("watchlist_entries_list_name").on(table.watchlistId, table.name)],
);

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

/** Territory membership is an open blueprint gap. This table is empty until that list exists. */
export const territories = pgTable("territories", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull().unique(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const briefs = pgTable("briefs", {
  id: uuid("id").primaryKey().defaultRandom(),
  territoryId: uuid("territory_id").references(() => territories.id),
  weekOf: timestamp("week_of", { withTimezone: true, mode: "date" }).notNull(),
  payload: jsonb("payload").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});

export const feedback = pgTable("feedback", {
  id: uuid("id").primaryKey().defaultRandom(),
  itemId: uuid("item_id")
    .notNull()
    .references(() => items.id),
  userId: uuid("user_id").references(() => users.id),
  label: feedbackLabel("label").notNull(),
  taxonomyVersion: text("taxonomy_version").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true, mode: "date" }).notNull().defaultNow(),
});
