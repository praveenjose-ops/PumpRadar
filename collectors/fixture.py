import json
from datetime import datetime, timezone
from pathlib import Path

from collectors.canonical import content_hash
from collectors.collector import Collector, RawItem


class FixtureCollector(Collector):
    """Reads the checked-in item fixtures. Does not open a network connection."""

    def __init__(self, path: Path | None = None) -> None:
        self.path = path or Path(__file__).resolve().parents[1] / "fixtures" / "items.json"

    def fetch(self, since: datetime) -> list[RawItem]:
        if since.tzinfo is None:
            since = since.replace(tzinfo=timezone.utc)
        rows = json.loads(self.path.read_text(encoding="utf-8"))
        items: list[RawItem] = []
        for row in rows:
            published = datetime.fromisoformat(row["published_at"].replace("Z", "+00:00"))
            if published <= since:
                continue
            items.append(
                RawItem(
                    source=row["source_key"],
                    external_id=row["external_id"],
                    payload=row["payload"],
                    content_hash=content_hash(row["payload"]),
                    fetched_at=published,
                )
            )
        return items
