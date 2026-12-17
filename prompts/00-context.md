# PumpRadar context

Paste this at the start of every Cursor chat that builds PumpRadar.

You are building PumpRadar, market intelligence for industrial PD pump sales teams in India. Read `docs/mvp-blueprint.md`, `config/pd_taxonomy.yaml`, and `.cursor/rules` before writing code. Scoring weights and keywords live only in the YAML. Do not hard-code keywords. `.cursor/rules/scoring.mdc` restates the formula.

```
rule_score = min(100, sector_weight * (sum of matched keyword weights) + stage_bonus + value_bonus)
final_score = 0.4 * rule_score + 0.6 * llm_relevance
```

Keyword weights are strong 25, medium 12, weak 5, each keyword once. `min_alert_score` is 80. `min_feed_score` is 40. Store `taxonomy_version` on every enrichment.

Do not invent a negative-keyword penalty. Do not decide whether a hard exclude caps `rule_score` or `final_score` until the blueprint gap is closed. HS 841320 is monitor-only.

Do not bypass CAPTCHAs. Do not add shipment-level trade data, CRM two-way sync, contact enrichment, or a mobile app.

Stack for v1, fixed:

- Next.js App Router, TypeScript strict, Tailwind, shadcn/ui
- Drizzle, Postgres, pgvector for near-duplicate detection and similarity search
- Inngest, Zod. Daily ingestion, nightly enrichment, weekly brief at Monday 08:00 IST
- Python collectors in `/collectors`. Each implements `fetch(since) -> RawItem[]`, stores the raw payload and a content hash, respects robots.txt, waits 1 request per 2 seconds per host, and sets a clear User-Agent. No CAPTCHA bypass. Playwright only on portals that do not show a CAPTCHA.
- Money in INR crore, with the source value kept. Dates stored UTC, shown IST.
- Fixture tests for every collector and the scorer. Small commits.
- LLM: structured JSON. A cheap model for bulk classification. A stronger model for the brief.
- Resend for email. React-PDF for the PDF. Both read the same brief payload.

When a week prompt ends, show the commands you ran and the checks that passed. Do not start the next week in the same chat.
