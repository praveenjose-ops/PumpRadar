# Week 5 — dashboard

Paste `prompts/00-context.md` first.

## Goal

A salesperson can search items and filter them.

## Build

- One Next.js list page using shadcn/ui. Default feed is `final_score >= 40`. A control shows the alert cut at 80. Include a similarity search box that queries pgvector.
- Filters: application group, state, pump type, minimum score, closing date from/to.
- Each row shows title, group, pump type, final score, stage, closing date, and value band.
- Open a row for the raw text, the rule breakdown (matched keywords and bonuses), the LLM reason, and the four feedback actions.
- Items with a null final score (hard exclude, cap not decided) stay out of the default feed and can be shown with an explicit "unscored excludes" filter.

## Checks

- Filter by pump type `screw` returns only that id.
- Closing-date filter uses the item closing date, not the import time.
- Feedback from the row is stored and is visible after reload.

## Do not build

A mobile app, map, or CRM embed.
