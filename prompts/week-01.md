# Week 1 — schema and taxonomy load

Paste `prompts/00-context.md` first.

## Goal

A Python app that boots, connects to Postgres, and loads `taxonomy/pd-taxonomy.yaml` without changing it.

## Build

- App package, dependency file, `.env.example` with `DATABASE_URL` only.
- Tables: `items`, `sources`, `watchlists`, `watchlist_entries`, `enrichments`, `feedback`.
- `items` holds source, external id, title, body, state, closing date, value in INR, stage, and raw JSON.
- `enrichments` stores taxonomy version, application group id, pump type id, rule score, llm relevance, final score, and value band.
- `feedback` stores item id, label (`relevant`, `not_relevant`, `won`, `lost`), and time.
- Unique constraint so the same source and external id cannot insert twice.
- A command that loads the YAML and prints taxonomy version, eight group ids, fourteen pump type ids, and the four HS codes.

## Checks

- Load command exits 0.
- A second load does not duplicate watchlist seeds.
- No score constant appears outside the taxonomy file and the scoring rule.

## Do not build

Ingest, HTTP calls to portals, the dashboard, email, or a CAPTCHA client.
