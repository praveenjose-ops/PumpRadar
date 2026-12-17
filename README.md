# PumpRadar

Weekly market brief for positive-displacement pump sales. This repo holds the Next.js scaffold, the Postgres schema, the MVP blueprint, and the Cursor prompts for a six-week build.

v1 stack: Next.js App Router, TypeScript strict, Tailwind, shadcn/ui, Drizzle, Postgres, pgvector, Inngest, Zod, Python collectors in `/collectors`, a cheap model for scoring and a stronger model for the brief, Resend, and React-PDF.

- Schema: [lib/db/schema.ts](lib/db/schema.ts) and [drizzle/0000_init.sql](drizzle/0000_init.sql)
- Fixture items: [fixtures/items.json](fixtures/items.json)
- Scoring taxonomy: [config/pd_taxonomy.yaml](config/pd_taxonomy.yaml)
- Cursor rules: [.cursor/rules](.cursor/rules)
- Blueprint: [docs/mvp-blueprint.md](docs/mvp-blueprint.md)
- Prompt pack: [prompts/00-context.md](prompts/00-context.md)

Start a Cursor chat with `prompts/00-context.md`, then run `prompts/week-01.md` through `prompts/week-06.md` in order.
