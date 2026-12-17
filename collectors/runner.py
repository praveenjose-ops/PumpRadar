import time
from dataclasses import dataclass, field
from datetime import datetime, timezone

from collectors.apify import ApifyCollector
from collectors.collector import Collector
from collectors.compliance import CAPTCHA_GATED
from collectors.cppp import CpppCollector
from collectors.http import Clock, HostLimiter


@dataclass
class SourceReport:
    source: str
    status: str
    count: int = 0
    error: str | None = None
    seconds: float = 0
    attempts: int = 0


@dataclass
class RunReport:
    sources: list[SourceReport] = field(default_factory=list)
    dead_letters: list[SourceReport] = field(default_factory=list)


def run_collectors(pages: dict[str, str] | None = None, gem_rows: list[dict] | None = None, attempts: int = 3, clock: Clock | None = None) -> RunReport:
    limiter = HostLimiter(clock or Clock(sleeper=lambda _seconds: None))
    report = RunReport()
    jobs: list[tuple[str, Collector | None]] = [("cppp", CpppCollector(pages)), ("gem", ApifyCollector(gem_rows, actor_id="configured" if gem_rows is not None else None))]
    for source in CAPTCHA_GATED:
        report.sources.append(SourceReport(source=source, status="unsupported", error="CAPTCHA-gated source is not requested"))
    for name, collector in jobs:
        started = time.perf_counter()
        last_error = None
        tries = 0
        for tries in range(1, attempts + 1):
            try:
                limiter.before(name)
                assert collector is not None
                items = collector.fetch(datetime(2020, 1, 1, tzinfo=timezone.utc))
                report.sources.append(SourceReport(name, "ok", len(items), None, time.perf_counter() - started, tries))
                last_error = None
                break
            except Exception as exc:  # noqa: BLE001 — recorded, then retried
                last_error = str(exc)
                if "unsupported" in last_error:
                    report.sources.append(SourceReport(name, "unsupported", 0, last_error, time.perf_counter() - started, tries))
                    last_error = None
                    break
        if last_error:
            failed = SourceReport(name, "dead_letter", 0, last_error, time.perf_counter() - started, tries)
            report.sources.append(failed)
            report.dead_letters.append(failed)
    return report
