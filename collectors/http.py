import time
from collections.abc import Callable
from typing import Protocol

from collectors.collector import USER_AGENT


class Response(Protocol):
    status_code: int
    text: str

    def json(self) -> object: ...


class Transport(Protocol):
    def get(self, url: str, headers: dict[str, str]) -> Response: ...


class Clock:
    def __init__(self, sleeper: Callable[[float], None] | None = None) -> None:
        self.sleeper = sleeper or time.sleep
        self.waits: list[float] = []

    def wait(self, seconds: float) -> None:
        self.waits.append(seconds)
        self.sleeper(seconds)


class HostLimiter:
    """One request per two seconds per host. Tests pass a clock that does not sleep."""

    def __init__(self, clock: Clock, interval: float = 2) -> None:
        self.clock = clock
        self.interval = interval
        self._last: dict[str, float] = {}
        self._now = 0.0

    def before(self, host: str) -> None:
        if host in self._last:
            self.clock.wait(self.interval)
        self._last[host] = self.interval

    def headers(self) -> dict[str, str]:
        return {"User-Agent": USER_AGENT}
