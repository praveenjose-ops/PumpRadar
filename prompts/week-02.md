# Week 2 — tender, trade, and project ingest

Paste `prompts/00-context.md` first. Week 1 schema must already be in the repo.

## Goal

Idempotent imports for three files a person can drop in: a tender JSON feed, a monthly trade CSV, and a project CSV.

## Build

- Tender importer for a JSON list. Map title, authority, state, estimated value, EMD, closing date, and inviting officer when those keys exist. Keep the raw object. Upsert on source plus external id.
- Trade importer for monthly rows with HS code, period, reporter, partner, and value. Accept only `841350`, `841360`, `841320`, and `841391`. Tag `841320` as monitor-only.
- Project importer for CSV columns: name, promoter, state, stage, value, sector. Map stage text onto the taxonomy stages (`announced`, `approvals`, `feed_design`, `epc_award`, `tender_open`, `construction`, `commissioning`) only when the text clearly matches. Otherwise leave stage null.
- One CLI entry: `import tenders|trade|projects <path>`.

## Checks

- Importing the same file twice does not double the row count.
- A row with HS `841330` is rejected, not stored as PD.
- The importer never opens a browser and never posts to a portal.

## Do not build

A live CPPP or GeM scraper, login, CAPTCHA handling, or shipment-level fields.
