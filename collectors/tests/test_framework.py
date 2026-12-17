import sys
import unittest
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))

from collectors.apify import ApifyCollector
from collectors.cppp import CpppCollector, parse_listing
from collectors.http import Clock, HostLimiter
from collectors.runner import run_collectors

PAGE = """
<table class="list_table">
<tr><td>S.No</td><td>Published</td><td>Closing Date</td><td>Opening</td><td>Title and Ref.No./Tender ID</td><td>Organisation Chain</td></tr>
<tr><td>1</td><td>02-Dec-2026 10:00 AM</td><td>20-Jan-2027 06:00 PM</td><td>20-Jan-2027 06:30 PM</td>
<td><a href="/eprocure/app?id=1">Chemical injection skid for Panipat DHDS</a> [CPPP/2026/IOCL/PNPT/45621]</td>
<td>Indian Oil Corporation||Haryana</td></tr>
</table>
<a href="/epublish/app?component=$TablePages.linkPage&page=2">2</a>
"""
PAGE_2 = """
<table class="list_table">
<tr><td>2</td><td>03-Dec-2026</td><td>21-Jan-2027 03:00 PM</td><td>21-Jan-2027 03:30 PM</td>
<td><a href="/eprocure/app?id=2">Hypo dosing pumps for Ahmedabad WTP</a> [CPPP/2026/GWSSB/AMD/8821]</td>
<td>GWSSB||Gujarat</td></tr>
</table>
"""
CAPTCHA = "<form>Provide Captcha and click on Search</form>"


class FrameworkTest(unittest.TestCase):
    def test_listing_normalizes_and_paginates_from_fixtures(self) -> None:
        first = "https://eprocure.gov.in/epublish/app?page=FrontEndLatestActiveTenders&service=page"
        rows, nxt = parse_listing(PAGE, first)
        self.assertEqual(rows[0]["reference_no"], "CPPP/2026/IOCL/PNPT/45621")
        self.assertEqual(rows[0]["title"], "Chemical injection skid for Panipat DHDS")
        self.assertEqual(rows[0]["state"], "Haryana")
        self.assertIn("TablePages.linkPage", nxt or "")
        collector = CpppCollector({first: PAGE, nxt or "": PAGE_2})
        items = collector.fetch(datetime(2020, 1, 1, tzinfo=timezone.utc))
        self.assertEqual(len(items), 2)
        self.assertEqual(items[0].payload["emd"], None)
        self.assertTrue(items[0].content_hash)

    def test_captcha_is_unsupported_and_rate_limit_waits(self) -> None:
        first = "https://eprocure.gov.in/epublish/app?page=FrontEndLatestActiveTenders&service=page"
        report = run_collectors({first: CAPTCHA}, gem_rows=[{"title": "GeM dosing", "reference_no": "GEM/1", "org": "NTPC", "state": "Maharashtra", "est_value": "INR 62,00,000", "emd": "INR 1,24,000", "closing_date": "2027-01-19", "url": "https://gem.example/1"}])
        cppp = next(row for row in report.sources if row.source == "cppp")
        self.assertEqual(cppp.status, "unsupported")
        self.assertTrue(any(row.source == "ongc_portal" and row.status == "unsupported" for row in report.sources))
        gem = ApifyCollector([{"title": "x", "reference_no": "1"}], actor_id="actor")
        self.assertEqual(len(gem.fetch(datetime(2020, 1, 1, tzinfo=timezone.utc))), 1)
        clock = Clock(sleeper=lambda _seconds: None)
        limiter = HostLimiter(clock)
        limiter.before("eprocure.gov.in")
        limiter.before("eprocure.gov.in")
        self.assertEqual(clock.waits, [2])


if __name__ == "__main__":
    unittest.main()
