import { cpSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { competitionReport, ensureFixtureData } from "../lib/engine/memory";
import { buildIndustryDeck } from "../lib/markets/industry-deck";
import { industryBriefs, upcomingBriefs } from "../lib/markets/briefs";
import { families, presentations, specifications } from "../lib/sales/library";

const root = path.join(process.cwd(), "android", "app", "src", "main", "assets");

type Row = {
  title: string;
  detail: string;
  lines?: string[];
  links?: { title: string; detail: string; url: string }[];
  file?: string;
  mime?: string;
};

async function main() {
ensureFixtureData();
mkdirSync(path.join(root, "specs"), { recursive: true });
mkdirSync(path.join(root, "deck"), { recursive: true });

for (const spec of specifications) {
  if (!spec.pdf) continue;
  const name = path.basename(spec.pdf);
  cpSync(path.join(process.cwd(), "public", spec.pdf), path.join(root, "specs", name));
}

const deck = await buildIndustryDeck();
writeFileSync(path.join(root, "deck", "industries.pptx"), deck);

const library = {
  shelves: [
    {
      id: "presentations",
      title: "Presentations",
      items: presentations.map((item): Row => ({
        title: item.title,
        detail: item.detail,
        file: "deck/industries.pptx",
        mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      })),
    },
    {
      id: "specifications",
      title: "Tech Specs",
      items: specifications.map((item): Row => ({
        title: item.title,
        detail: item.detail,
        lines: item.points,
        file: item.pdf ? `specs/${path.basename(item.pdf)}` : undefined,
        mime: item.pdf ? "application/pdf" : undefined,
      })),
    },
    {
      id: "families",
      title: "Product Families",
      items: families.map((item): Row => ({
        title: item.title,
        detail: item.detail,
        links: (item.links ?? []).map((link) => ({ title: link.title, detail: link.detail, url: link.href })),
      })),
    },
    {
      id: "industries",
      title: "Industries",
      items: [...industryBriefs, ...upcomingBriefs].map((brief): Row => ({
        title: brief.name,
        detail: brief.summary,
        lines: [...brief.highlights, ...brief.takeaways],
      })),
    },
    {
      id: "market",
      title: "Market Intelligence",
      items: competitionReport().map((group): Row => ({
        title: group.label,
        detail: group.items.length === 0 ? "None in the current set." : `${group.items.length} items`,
        lines: group.items.map((item) => `${item.title}\n${item.competitor}`),
      })),
    },
  ],
};

writeFileSync(path.join(root, "library.json"), JSON.stringify(library));
console.log("exported", path.join(root, "library.json"));
}

main();
