# Week 4 — rule score, LLM score, feedback

Paste `prompts/00-context.md` first.

## Goal

Every item gets an enrichment from the taxonomy, then a feedback button can change the next LLM call.

## Build

- Rule matcher using the taxonomy: case-insensitive, word-boundary, singular/plural tolerant. Each keyword once. Strong 25, medium 12, weak 5.
- Apply one application group: the group with the highest keyword sum. `sector_weight` multiplies that sum only. Add stage bonus and value bonus from the taxonomy. Cap `rule_score` at 100.
- Global boost keywords apply once.
- If a negative keyword matches, still record it, and do not subtract a number. The penalty is an open gap.
- If a hard exclude matches, record it and do not choose a cap target. The blueprint has not said whether the cap of 10 applies to `rule_score` or `final_score`.
- Cheap-model call with structured JSON only: `llm_relevance` from 0 to 100, a one-sentence reason, and a pump type id from the matched group or `not_pd`. Validate with Zod. On failure, retry once, then mark `needs_review`. Temperature 0. Pass the last 20 feedback labels as examples. Do not use the brief-writing model here. Store `model_version` and `taxonomy_version`. No hard-coded keywords.
- Nightly Inngest function runs rule score then this call for items that have no enrichment on the current `taxonomy_version`.
- When an embedding is missing, fill the pgvector column from the title and body and skip insert when a near-duplicate is already stored. Exact duplicates still collide on source plus external id.
- `final_score = 0.4 * rule_score + 0.6 * llm_relevance` only when no hard exclude fired. When a hard exclude fired, store the rule score and leave `final_score` null until the cap gap is closed.
- Persist `taxonomy_version`.
- Feedback API or form: `relevant`, `not_relevant`, `won`, `lost`.

## Checks

- A fixture title `chemical injection skid` in a refinery item scores with `refinery_chemical_injection` and weight 1.5 times the keyword sum.
- `borewell` is recorded as a hard exclude and does not receive a guessed final score.
- Re-scoring writes a new enrichment row and keeps the old one.
- Weights in code match the YAML. A fixture test reads `config/pd_taxonomy.yaml` and compares. Keywords are not copied into the test as a second source.

## Do not build

A training cluster, CRM writeback, or a change to the taxonomy numbers.
