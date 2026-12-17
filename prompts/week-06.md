# Week 6 — Monday brief and pilot

Paste `prompts/00-context.md` first.

## Goal

A Monday 08:00 IST email and a PDF, then a checklist for a pilot with 3–5 sales managers.

## Blocker

`docs/mvp-blueprint.md` lists sales territories as an open gap. Stop and ask for the territory list before sending any email. Do not invent territories.

## Build, after territories exist

- A territory is a name plus the states and watchlist entries that belong in its section.
- Inngest function at Monday 08:00 Asia/Kolkata. Select items with `final_score >= 80`, closing within 21 days or stage in `feed_design`, `epc_award`, or `tender_open`.
- One section per territory. Rank by final score, then closing date.
- A stronger model writes the short section prose. Classification stays on the cheap model.
- One brief payload. Resend sends the email. React-PDF writes the PDF from that same payload.
- Recipients come from environment variables, not from the taxonomy.
- `docs/pilot.md`: who the 3–5 managers are (left blank), what to do for two Mondays, and what to count (brief opened, feedback clicks, calls the manager would make).

## Checks

- A dry run writes the React-PDF file and does not call Resend.
- The clock assertion uses Asia/Kolkata, not the server local zone.
- 841320 rows never appear in the brief.

## Do not build

CRM sync, contact phones, or a second scoring formula.
