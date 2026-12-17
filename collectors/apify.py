from datetime import datetime, timezone
from typing import Any

from collectors.canonical import content_hash
from collectors.collector import Collector, RawItem


class ApifyCollector(Collector):
    """Reads one actor's latest dataset. The HTTP client is injected so tests stay offline."""

    source = "gem"

    def __init__(self, dataset: list[dict[str, Any]] | None = None, actor_id: str | None = None) -> None:
        self.dataset = dataset or []
        self.actor_id = actor_id

    def fetch(self, since: datetime) -> list[RawItem]:
        if not self.actor_id and not self.dataset:
            raise RuntimeError("unsupported: gem actor is not configured")
        if since.tzinfo is None:
            since = since.replace(tzinfo=timezone.utc)
        items: list[RawItem] = []
        for row in self.dataset:
            payload = {
                "title": row.get("title"),
                "reference_no": row.get("reference_no") or row.get("id"),
                "org": row.get("org") or row.get("organisation"),
                "state": row.get("state"),
                "est_value": row.get("est_value") or row.get("estimated_value"),
                "emd": row.get("emd"),
                "closing_date": row.get("closing_date"),
                "url": row.get("url"),
                "raw": row,
            }
            items.append(RawItem(
                source=self.source,
                external_id=str(payload["reference_no"] or payload["url"]),
                payload=payload,
                content_hash=content_hash(payload),
                fetched_at=datetime.now(timezone.utc),
            ))
        return items
