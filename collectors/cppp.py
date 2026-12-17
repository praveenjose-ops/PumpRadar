import re
from datetime import datetime, timezone
from html.parser import HTMLParser
from urllib.parse import urljoin

from collectors.canonical import content_hash
from collectors.collector import USER_AGENT, Collector, RawItem
from collectors.compliance import captcha_in_html

BASE = "https://eprocure.gov.in"
LISTING = "/epublish/app?page=FrontEndLatestActiveTenders&service=page"


class _TableParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.tables: list[list[list[str]]] = []
        self.links: list[tuple[str, str]] = []
        self._table: list[list[str]] | None = None
        self._row: list[str] | None = None
        self._cell: list[str] | None = None
        self._href: str | None = None

    def handle_starttag(self, tag: str, attrs: list[tuple[str, str | None]]) -> None:
        attr = {key: value or "" for key, value in attrs}
        if tag == "table" and "list_table" in attr.get("class", ""):
            self._table = []
        elif tag == "tr" and self._table is not None:
            self._row = []
        elif tag == "td" and self._row is not None:
            self._cell = []
        elif tag == "a":
            self._href = attr.get("href", "")

    def handle_endtag(self, tag: str) -> None:
        if tag == "td" and self._cell is not None and self._row is not None:
            text = " ".join("".join(self._cell).split())
            if self._href:
                text = f"{text} ||{self._href}"
            self._row.append(text)
            self._cell = None
            self._href = None
        elif tag == "tr" and self._row is not None and self._table is not None:
            self._table.append(self._row)
            self._row = None
        elif tag == "table" and self._table is not None:
            self.tables.append(self._table)
            self._table = None
        elif tag == "a" and self._href is not None and self._cell is None:
            self.links.append((self._href, ""))
            self._href = None

    def handle_data(self, data: str) -> None:
        if self._cell is not None:
            self._cell.append(data)
        elif self._href is not None:
            self.links.append((self._href, data.strip()))


def parse_listing(html: str, page_url: str) -> tuple[list[dict[str, str | None]], str | None]:
    parser = _TableParser()
    parser.feed(html)
    items: list[dict[str, str | None]] = []
    for table in parser.tables:
        for row in table:
            if len(row) < 6 or row[0].lower().startswith("s.no"):
                continue
            title_cell = row[4]
            title, _, href = title_cell.partition(" ||")
            groups = re.findall(r"\[([^\]]+)\]", title)
            reference = groups[0].strip() if groups else ""
            clean_title = re.sub(r"\[[^\]]+\]", "", title).strip(" -")
            org = row[5]
            state = org.split("||")[-1].strip() if "||" in org else None
            items.append({
                "title": clean_title,
                "reference_no": reference,
                "org": org.replace("||", " / "),
                "state": state,
                "est_value": None,
                "emd": None,
                "closing_date": row[2],
                "url": urljoin(page_url, href) if href else page_url,
            })
    next_url = None
    for href, text in parser.links:
        if "TablePages.linkPage" in href and text.isdigit():
            next_url = urljoin(page_url, href)
    return items, next_url


class CpppCollector(Collector):
    source = "cppp"

    def __init__(self, pages: dict[str, str] | None = None) -> None:
        self.pages = pages or {}

    def fetch(self, since: datetime) -> list[RawItem]:
        if since.tzinfo is None:
            since = since.replace(tzinfo=timezone.utc)
        url: str | None = BASE + LISTING
        found: list[RawItem] = []
        seen: set[str] = set()
        while url and url not in seen:
            seen.add(url)
            html = self.pages.get(url)
            if html is None:
                break
            if captcha_in_html(html):
                raise PermissionError("unsupported: cppp returned a CAPTCHA")
            rows, nxt = parse_listing(html, url)
            for row in rows:
                reference = row["reference_no"] or row["url"] or ""
                payload = {key: row[key] for key in ("title", "reference_no", "org", "state", "est_value", "emd", "closing_date", "url")}
                payload["raw_html_fields"] = row
                found.append(RawItem(
                    source=self.source,
                    external_id=reference,
                    payload=payload,
                    content_hash=content_hash(payload),
                    fetched_at=datetime.now(timezone.utc),
                ))
            url = nxt
        return found


__all__ = ["CpppCollector", "USER_AGENT", "parse_listing"]
