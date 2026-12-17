import hashlib
import json
from typing import Any


def canonical_json(value: Any) -> str:
    """Sorted keys and no extra whitespace. Matches lib/hash.ts."""
    return json.dumps(value, sort_keys=True, separators=(",", ":"), ensure_ascii=False)


def content_hash(payload: Any) -> str:
    return hashlib.sha256(canonical_json(payload).encode("utf-8")).hexdigest()
