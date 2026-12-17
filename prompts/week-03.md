# Week 3 — news and watchlists

Paste `prompts/00-context.md` first.

## Goal

RSS and a Google News RSS query can add items, and each item can be tagged with watchlist hits.

## Build

- Seed watchlists from the taxonomy: `competitors`, `epc_and_licensors`, `psu_buyers`.
- A fourth watchlist, `keywords`, starts empty and can be edited in the database or a small YAML overlay. Do not put new names into `config/pd_taxonomy.yaml`.
- RSS importer behind the same collector interface, as a Python HTTPX worker. Store title, link, published time, and source name. Upsert on link. Inngest may call it. No daily cron until the function is idempotent.
- Optional Google News RSS URL built from watchlist names. Fail soft when the network is down and leave a log line.
- After insert, record which watchlist entries appear in the title or body.

## Checks

- The same RSS item imported twice stays one row.
- A title containing `Netzsch` links to the competitors watchlist.
- No portal login code.

## Do not build

The scorer, the dashboard, or email.
