# PumpRadar context

Paste this at the start of every Cursor chat that builds PumpRadar.

You are building PumpRadar, a weekly market brief for positive-displacement pump sales in India. Read `docs/mvp-blueprint.md` and `taxonomy/pd-taxonomy.yaml` before writing code. Scoring weights live only in the YAML. `.cursor/rules/scoring.mdc` restates the formula. Do not copy weights into a second config.

```
rule_score = min(100, sector_weight * (sum of matched keyword weights) + stage_bonus + value_bonus)
final_score = 0.4 * rule_score + 0.6 * llm_relevance
```

Keyword weights are strong 25, medium 12, weak 5, each keyword once. `min_alert_score` is 80. `min_feed_score` is 40. Store `taxonomy_version` on every enrichment.

Do not invent a negative-keyword penalty. Do not decide whether a hard exclude caps `rule_score` or `final_score` until the blueprint gap is closed. HS 841320 is monitor-only.

Do not bypass CAPTCHAs. Do not add shipment-level trade data, CRM two-way sync, contact enrichment, or a mobile app.

Stack for v1: Python, Postgres, one web app, one scheduled job. PDF comes from the same HTML as the Monday email. Monday brief is 08:00 IST.

When a week prompt ends, show the commands you ran and the checks that passed. Do not start the next week in the same chat.
