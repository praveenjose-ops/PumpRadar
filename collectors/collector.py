from dataclasses import dataclass
from datetime import datetime
from typing import Any


USER_AGENT = "PumpRadar/0.1 (market intelligence; +https://github.com/praveenjose-ops/PumpRadar)"
REQUEST_INTERVAL_SECONDS = 2


@dataclass(frozen=True)
class RawItem:
    source: str
    external_id: str
    payload: dict[str, Any]
    content_hash: str
    fetched_at: datetime


class Collector:
    """Portal collectors implement fetch. They store the raw payload and a content hash.

    Respect robots.txt and portal terms. Skip CAPTCHA-gated hosts. Wait at least
    one request per two seconds per host. Send USER_AGENT. Playwright only on
    hosts that do not show a CAPTCHA.
    """

    def fetch(self, since: datetime) -> list[RawItem]:
        raise NotImplementedError
