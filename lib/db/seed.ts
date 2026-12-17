import { readFileSync } from "node:fs";
import path from "node:path";
import { and, eq } from "drizzle-orm";
import { contentHash } from "../hash";
import { SOURCES, type SourceKey } from "../sources";
import { loadTaxonomy } from "../taxonomy";
import { openDatabase } from "./client";
import {
  entities,
  itemEntities,
  items,
  rawItems,
  sources,
  watchlistEntries,
  watchlists,
} from "./schema";

type FixtureItem = {
  source_key: SourceKey;
  external_id: string;
  kind: "tender" | "project" | "news" | "trade";
  title: string;
  body: string;
  state: string | null;
  closing_at: string | null;
  published_at: string;
  value_inr_crore: string | null;
  source_value: string | null;
  stage: string | null;
  payload: Record<string, unknown>;
};

const WATCHLIST_NAMES: Record<string, string> = {
  competitors: "Competitors",
  epc_and_licensors: "EPC and licensors",
  psu_buyers: "PSU buyers",
};

function mentioned(haystack: string, name: string): boolean {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`\\b${escaped}\\b`, "i").test(haystack);
}

async function main() {
  const { db, client } = openDatabase();
  try {
    const taxonomy = loadTaxonomy();
    const fixturePath = path.join(process.cwd(), "fixtures", "items.json");
    const fixtures = JSON.parse(readFileSync(fixturePath, "utf8")) as FixtureItem[];

    for (const [key, source] of Object.entries(SOURCES)) {
      await db
        .insert(sources)
        .values({ key, name: source.name, kind: source.kind })
        .onConflictDoNothing({ target: sources.key });
    }

    const sourceRows = await db.select().from(sources);
    const sourceIdByKey = new Map(sourceRows.map((row) => [row.key, row.id]));

    for (const [key, names] of Object.entries(taxonomy.watchlists)) {
      await db
        .insert(watchlists)
        .values({ key, name: WATCHLIST_NAMES[key] ?? key })
        .onConflictDoNothing({ target: watchlists.key });
      const [list] = await db.select().from(watchlists).where(eq(watchlists.key, key));
      if (!list) continue;
      for (const name of names) {
        await db
          .insert(watchlistEntries)
          .values({ watchlistId: list.id, name })
          .onConflictDoNothing({ target: [watchlistEntries.watchlistId, watchlistEntries.name] });
      }
    }

    for (const [kind, names] of Object.entries(taxonomy.watchlists)) {
      for (const name of names) {
        await db
          .insert(entities)
          .values({ name, kind })
          .onConflictDoNothing({ target: [entities.kind, entities.name] });
      }
    }
    const entityRows = await db.select().from(entities);

    for (const fixture of fixtures) {
      const sourceId = sourceIdByKey.get(fixture.source_key);
      if (!sourceId) {
        throw new Error(`Unknown source ${fixture.source_key}`);
      }
      const hash = contentHash(fixture.payload);
      const publishedAt = new Date(fixture.published_at);
      await db
        .insert(rawItems)
        .values({
          sourceId,
          hash,
          externalId: fixture.external_id,
          payload: fixture.payload,
          fetchedAt: publishedAt,
        })
        .onConflictDoNothing({ target: [rawItems.sourceId, rawItems.hash] });

      await db
        .insert(items)
        .values({
          sourceId,
          externalId: fixture.external_id,
          kind: fixture.kind,
          title: fixture.title,
          body: fixture.body,
          state: fixture.state,
          closingAt: fixture.closing_at ? new Date(fixture.closing_at) : null,
          publishedAt,
          valueInrCrore: fixture.value_inr_crore,
          sourceValue: fixture.source_value,
          stage: fixture.stage,
          rawJson: fixture.payload,
          contentHash: hash,
          embedding: null,
        })
        .onConflictDoNothing({ target: [items.sourceId, items.externalId] });

      const [item] = await db
        .select()
        .from(items)
        .where(and(eq(items.sourceId, sourceId), eq(items.externalId, fixture.external_id)));
      if (!item) continue;
      const haystack = `${fixture.title}\n${fixture.body}`;
      for (const entity of entityRows) {
        if (!mentioned(haystack, entity.name)) continue;
        await db
          .insert(itemEntities)
          .values({ itemId: item.id, entityId: entity.id, relation: "mentioned" })
          .onConflictDoNothing();
      }
    }

    console.log(`seeded ${fixtures.length} fixture items`);
  } finally {
    await client.end();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
