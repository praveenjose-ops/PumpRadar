# Week 1 — schema and taxonomy load

Paste `prompts/00-context.md` first.

## Goal

A Next.js App Router app (TypeScript strict, Tailwind, shadcn/ui, Drizzle) that boots against Postgres and loads `config/pd_taxonomy.yaml` without changing it.

## Build

- Next.js app, dependency file, `.env.example` with `DATABASE_URL` only.
- Enable pgvector. `items` has an embedding column for later dedupe and similarity search. Leave it null in week 1.
- Tables: `items`, `sources`, `watchlists`, `watchlist_entries`, `enrichments`, `feedback`.
- `items` holds source, external id, title, body, state, closing date, value in INR crore, the original source value, stage, raw JSON, content hash, and the embedding. Dates are `timestamptz` (UTC).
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
