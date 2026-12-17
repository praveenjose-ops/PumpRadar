import json
import unittest
from collections import Counter
from datetime import datetime
from pathlib import Path

from collectors.canonical import content_hash

ROOT = Path(__file__).resolve().parents[1]
FIXTURES = ROOT / "fixtures" / "items.json"
SCHEMA = ROOT / "drizzle" / "0000_init.sql"

SOURCE_KIND = {
    "cppp": "tender",
    "gem": "tender",
    "project_csv": "project",
    "news_rss": "news",
    "dgcis": "trade",
}

EXPECTED_KIND_COUNTS = {"tender": 16, "project": 10, "news": 8, "trade": 6}


class FixtureItemsTest(unittest.TestCase):
    def setUp(self) -> None:
        self.rows = json.loads(FIXTURES.read_text(encoding="utf-8"))

    def test_forty_items_across_four_kinds(self) -> None:
        self.assertEqual(len(self.rows), 40)
        self.assertEqual(Counter(row["kind"] for row in self.rows), EXPECTED_KIND_COUNTS)

    def test_identity_and_hashes_are_unique_per_source(self) -> None:
        identities = [(row["source_key"], row["external_id"]) for row in self.rows]
        hashes = [(row["source_key"], content_hash(row["payload"])) for row in self.rows]
        self.assertEqual(len(identities), len(set(identities)))
        self.assertEqual(len(hashes), len(set(hashes)))

    def test_money_dates_and_no_embedding(self) -> None:
        for row in self.rows:
            self.assertNotIn("embedding", row)
            self.assertEqual(row["kind"], SOURCE_KIND[row["source_key"]])
            self.assertTrue(row["published_at"].endswith("Z"))
            datetime.fromisoformat(row["published_at"].replace("Z", "+00:00"))
            if row["closing_at"] is not None:
                self.assertTrue(row["closing_at"].endswith("Z"))
            if row["value_inr_crore"] is not None:
                self.assertIsNotNone(row["source_value"])
                self.assertGreater(float(row["value_inr_crore"]), 0)
            else:
                self.assertIsNone(row["source_value"])

    def test_trade_is_monthly_aggregate(self) -> None:
        trade = [row for row in self.rows if row["kind"] == "trade"]
        codes = {row["payload"]["hs_code"] for row in trade}
        self.assertEqual(codes, {"841350", "841360", "841391", "841320"})
        for row in trade:
            self.assertTrue(row["payload"]["aggregate"])
            self.assertEqual(row["payload"]["partner"], "World")
            self.assertNotIn("shipment_id", row["payload"])
            if row["payload"]["hs_code"] == "841320":
                self.assertFalse(row["payload"]["pd_trend"])
            else:
                self.assertTrue(row["payload"]["pd_trend"])

    def test_schema_has_pgvector_and_raw_item_unique_index(self) -> None:
        sql = SCHEMA.read_text(encoding="utf-8")
        self.assertIn("CREATE EXTENSION IF NOT EXISTS vector;", sql)
        self.assertIn("embedding vector(1536)", sql)
        self.assertIn(
            "CREATE UNIQUE INDEX raw_items_source_hash ON raw_items (source_id, hash);",
            sql,
        )
        for table in (
            "sources",
            "raw_items",
            "items",
            "enrichments",
            "entities",
            "item_entities",
            "watchlists",
            "watchlist_entries",
            "territories",
            "briefs",
            "feedback",
            "users",
        ):
            self.assertIn(f"CREATE TABLE {table} (", sql)


if __name__ == "__main__":
    unittest.main()
