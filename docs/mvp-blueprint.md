# PumpRadar MVP blueprint

Working name: PumpRadar. Each week it collects tenders, trade flows, competitor news, and new capex projects. A scorer marks each item for positive-displacement (PD) pump relevance. Sales teams get a short brief. Build target: about six weeks, then a pilot with 3–5 sales managers.

The edge is not raw data. Government portals and project databases already exist. The edge is PD relevance scoring, application mapping, and a brief a salesperson can act on Monday morning.

## Scoring

Source of truth: [config/pd_taxonomy.yaml](../config/pd_taxonomy.yaml), `taxonomy_version: 1.0.0` (updated 2026-12-17). Every enrichment stores that version so a later taxonomy edit can be re-scored. The same formula is in [.cursor/rules/scoring.mdc](../.cursor/rules/scoring.mdc). Do not change weights in code.

```
rule_score = min(100, sector_weight * (sum of matched keyword weights) + stage_bonus + value_bonus)
final_score = 0.4 * rule_score + 0.6 * llm_relevance
```

- Keyword weights: strong 25, medium 12, weak 5. Each keyword counts once.
- Matching is case-insensitive, word-boundary, and singular/plural tolerant. Hindi or regional terms can be added later as plain strings under `keywords`.
- `sector_weight` multiplies only the keyword sum. Stage and value bonuses are added after that.
- Negative keywords subtract. The file does not give the penalty. Leave it unset.
- Any `hard_exclude` match caps the score at 10. The file does not say whether the cap hits `rule_score` or `final_score`. Leave that unset.
- Alert threshold: 80. Feed threshold: 40. Items under 40 stay in the database and stay off the default feed.

Stage bonus (earlier stages leave more time to get specified):

- announced 5
- approvals 10 (EC / CTE granted)
- feed_design 15 (FEED, consultant appointed)
- epc_award 20
- tender_open 20
- construction 8
- commissioning 0

Value bonus on project or tender value, INR crore:

- 0 to 5: 0
- 5 to 50: 3
- 50 to 500: 6
- 500 and above: 10

Global boosters apply once, on top of any group: strong terms `positive displacement pump`, `PD pump`, `reciprocating pump`, `rotary pump` (25); medium terms `pump package`, `skid mounted`, `process package`, `packager` (12).

## Pump types

Ids are the only names the scorer may emit.

- `metering_diaphragm` — Metering pump, hydraulic/mechanical diaphragm (API 675)
- `metering_plunger` — Metering pump, plunger/packed (API 675)
- `solenoid_dosing` — Solenoid/electronic dosing pump
- `aodd` — Air-operated double diaphragm
- `aodd_ptfe` — AODD, PTFE/PFA high purity
- `progressive_cavity` — Progressive cavity
- `lobe` — Rotary lobe
- `gear_internal` — Internal gear
- `gear_external` — External gear
- `screw` — Screw, twin/triple (API 676)
- `vane` — Sliding vane
- `peristaltic` — Peristaltic/hose
- `bellows` — Bellows pump, high purity
- `piston_reciprocating` — Reciprocating piston/plunger, high pressure (API 674)

If no group matches, the likely type is `not_pd`. Do not collapse these into a shorter list.

## Application groups

Each group has a sector weight from 0.5 to 1.5, allowed pump types, a typical package value band, buyer roles, and strong/medium/weak/negative keywords. Use the keywords in the YAML. Do not paraphrase them into a second list.

- `water_effluent_dosing` (1.2) — Water and effluent treatment, chemical dosing. Band: INR 2–50 lakh per package.
- `refinery_chemical_injection` (1.5) — Refinery, petrochemical, and pipeline chemical injection. Band: INR 10 lakh–5 crore per package (API).
- `biogas_slurry_sludge` (1.3) — Biogas/CBG, sludge, and slurry transfer. Band: INR 5–80 lakh per plant.
- `pharma_food_hygienic` (1.1) — Pharma, food, dairy, and beverage hygienic transfer. Band: INR 1–30 lakh per line.
- `chemicals_paints_specialty` (1.2) — Chemicals, paints, resins, and specialty chemicals. Band: INR 2–60 lakh per plant.
- `semiconductor_electronics` (1.4) — Semiconductor, display, battery, and electronics. Band: INR 20 lakh–10 crore per fab.
- `mining_minerals` (0.9) — Mining, minerals, metals, and cement. Band: INR 2–40 lakh per site.
- `oil_gas_fuel_lube` (1.0) — Oil and gas, terminals, fuel, and lube transfer. Band: INR 5 lakh–2 crore per terminal.

Hard excludes, which cap the score at 10: agricultural pump, solar water pump, borewell, handpump, fire fighting pump, booster pump domestic, repair of submersible, annual maintenance contract civil, housekeeping.

## Watchlists

Seeds in the YAML are illustrative. Edit them per user. v1 ships these three lists and a keyword list the user can extend:

- Competitors: Milton Roy, ProMinent, Grundfos dosing, LEWA, Netzsch, Seepex, Alfa Laval, SPX Flow, Wilden, Graco, Verder, Viking Pump, Roper, Tushaco, Sandur, Ashoka Pumps
- EPC and licensors: Engineers India, L&T Energy Hydrocarbon, Tata Projects, Thermax, VA Tech Wabag, Ion Exchange, Toyo Engineering, Technip Energies, Jacobs, Worley
- PSU buyers: IOCL, BPCL, HPCL, ONGC, GAIL, NTPC, Coal India, NMDC, SAIL, NALCO

There is no key-account list and no territory list in the taxonomy. See Open gaps.

## Trade

India does not publish customs declarations. v1 uses monthly aggregate CSV only.

- `841350` — Other reciprocating positive displacement pumps
- `841360` — Other rotary positive displacement pumps
- `841320` — Hand pumps. Monitor only. Exclude from the PD trend.
- `841391` — Parts of pumps for liquids

Sources: DGCI&S and UN Comtrade monthly files. Shipment-level detail needs a paid provider and is out of v1. Do not treat a generic HS 8413 total as the PD series. 8413 includes centrifugal pumps.

## Other inputs

Do not compete on collection. License what is already packaged.

- Tenders: CPPP and GeM through a bought JSON feed, or a reader only where the portal has no CAPTCHA. GeM, CPPP, and the GAIL, Coal India, NTPC, and BHEL portals can be read without a CAPTCHA. ONGC, HPCL, SAIL, IOCL, and most state NIC portals are CAPTCHA-gated. Most of those PSU tenders also appear on CPPP. Use CPPP and the licensed feed. Do not build a CAPTCHA bypass.
- Useful tender fields when the feed has them: estimated value, EMD, closing date, inviting officer.
- News: Google News and RSS, driven by the watchlists, for competitors and capex.
- Projects: manual entry or CSV import in v1. New Projects Tracker, CMIE CapEx, and Blackridge already cover tens of thousands of projects. Licensing one of them is a later decision, not a scraper.

## What v1 includes

- Ingest from CPPP and GeM (feed or non-CAPTCHA reader), news/RSS, monthly trade CSVs, and project CSV.
- Enrichment for each item: application group, likely pump type from the fourteen ids, `rule_score`, `llm_relevance`, `final_score`, value band from the matched group, and stage from the taxonomy stage list.
- Searchable list filtered by application group, state, pump type, score, and closing date.
- Watchlists as above, plus user keywords.
- Feedback on each item: relevant, not relevant, won, lost. Store the label with the item and the taxonomy version. The next score includes recent labels as examples in the LLM call. A small weight update may use those labels. Do not stand up a separate training platform.
- Weekly brief by email and PDF, Monday 08:00 IST, one section per sales territory, items at or above `min_alert_score` unless a territory owner asks for the feed threshold (40).

## Out of v1

CRM two-way sync, shipment-level trade, contact enrichment, a mobile app, CAPTCHA bypass, and scraping commercial project databases.

## Architecture

This is the stack v1 must use. Do not swap a layer for a lookalike.

- App: Next.js App Router, TypeScript strict, Tailwind, shadcn/ui.
- Database: Postgres with Drizzle and pgvector. Use vectors to dedupe near-duplicate items and to search by similarity. A unique key on source plus external id still blocks exact repeats. Also store the raw payload and a content hash, and never drop the raw payload.
- Jobs: Inngest. Daily ingestion, nightly enrichment, and the weekly brief.
- Collectors: Python in `/collectors`. Each one implements `fetch(since) -> RawItem[]`. HTTPX, Playwright, or an Apify actor may sit behind that interface. Respect robots.txt and portal terms. Rate-limit to 1 request per 2 seconds per host. Set a clear User-Agent. Playwright only where no CAPTCHA is required. Do not solve or skip a CAPTCHA. Prefer a licensed JSON feed for CPPP and GeM.
- LLM: structured JSON validated with Zod. A cheap model does the bulk scoring. A stronger model writes the weekly brief. On schema failure, retry once, then mark `needs_review`. Enrichment stores `model_version` and `taxonomy_version` and is re-runnable.
- Email and PDF: Resend sends the email. React-PDF renders the PDF from the same brief payload.
- Money is stored as INR crore and the original source value is kept. Dates are stored in UTC and shown in IST.
- Tests use fixtures for every collector and for the scorer.

Load `config/pd_taxonomy.yaml` at startup. No hard-coded keywords. Do not copy weights into a second config.

Suggested week cuts, matching the prompt pack:

1. Schema for items, sources, watchlists, feedback, and enrichments. Load the taxonomy.
2. Idempotent ingest for a tender JSON feed, trade CSV, and project CSV.
3. News/RSS and watchlist matching.
4. Rule score, then LLM relevance, then `final_score`. Feedback writes labels.
5. Dashboard filters.
6. Monday brief, email, PDF, pilot checklist.

## Pilot

Three to five sales managers for two Monday cycles. A useful pilot shows the brief opened, at least a few feedback clicks, and a short list of tenders or projects a manager would actually call. It does not need CRM sync.

## Open gaps

The taxonomy does not decide these. Do not fill them with a guess.

- Negative-keyword penalty amount.
- Whether a hard exclude caps `rule_score`, `final_score`, or both.
- Sales territories and which states or accounts sit in each. The Monday brief needs this before week 6.
- Key accounts beyond the PSU buyer seed.
- Tender feed vendor, URL, and field map.
- News query strings beyond the watchlist names.
- Who receives the Monday email.
