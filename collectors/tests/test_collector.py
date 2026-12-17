import sys
import unittest
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from collectors.canonical import content_hash
from collectors.collector import USER_AGENT, Collector
from collectors.fixture import FixtureCollector


class CollectorTest(unittest.TestCase):
    def test_base_collector_is_not_a_live_client(self) -> None:
        with self.assertRaises(NotImplementedError):
            Collector().fetch(datetime(2026, 1, 1, tzinfo=timezone.utc))
        self.assertIn("PumpRadar", USER_AGENT)

    def test_fixture_collector_reads_the_file_only(self) -> None:
        collector = FixtureCollector()
        everything = collector.fetch(datetime(2020, 1, 1, tzinfo=timezone.utc))
        recent = collector.fetch(datetime(2026, 12, 1, tzinfo=timezone.utc))
        self.assertEqual(len(everything), 40)
        self.assertLess(len(recent), 40)
        self.assertGreater(len(recent), 0)
        for item in everything:
            self.assertEqual(item.content_hash, content_hash(item.payload))
            self.assertTrue(item.fetched_at.tzinfo)


if __name__ == "__main__":
    unittest.main()
