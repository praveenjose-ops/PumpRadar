import assert from "node:assert/strict";
import test from "node:test";
import { precisionRecall } from "./evaluate";
import { deterministicEnrich } from "./enrich";
import { loadTaxonomy } from "../taxonomy";
import { importTradeCsv, tradeTrends } from "../trade";
import { cosine, hashEmbedding } from "../embeddings";

const taxonomy = loadTaxonomy();

test("sixty labeled items at score 60", () => {
  const rows = [];
  for (const group of taxonomy.application_groups) {
    const strong = group.keywords.strong ?? [];
    for (let i = 0; i < 4; i += 1) {
      const phrases = [0, 1, 2].map((offset) => strong[(i + offset) % strong.length]).filter((phrase): phrase is string => Boolean(phrase));
      const scored = deterministicEnrich({ title: phrases.join(". "), body: group.label, stage: "tender_open", valueInrCrore: 12 }, taxonomy);
      rows.push({ score: scored.finalScore, relevant: true });
    }
  }
  const fillers = ["District maintenance contract", "Annual work order", "Site office notice", "Ward office notice"];
  for (const phrase of taxonomy.hard_exclude) {
    for (const filler of fillers) {
      if (rows.length >= 60) break;
      const scored = deterministicEnrich({ title: `${phrase} ${filler}`, body: filler, stage: "tender_open", valueInrCrore: 1 }, taxonomy);
      rows.push({ score: scored.finalScore, relevant: false });
    }
  }
  assert.equal(rows.length, 60);
  const report = precisionRecall(rows, 60);
  assert.ok(report.precision >= 0.8, JSON.stringify(report));
  assert.ok(report.recall >= 0.8, JSON.stringify(report));
});

test("trade rejects a non-PD heading and keeps 841320 out of the trend", () => {
  const csv = "hs_code,period,country,value_usd,quantity\n841350,2026-10,World,10,1\n841350,2026-11,World,12,1\n841320,2026-11,World,4,1\n841330,2026-11,World,9,1\n";
  const imported = importTradeCsv(csv, {}, taxonomy);
  assert.deepEqual(imported.rejected, ["841330"]);
  const trend = tradeTrends(imported.rows);
  assert.ok(trend.every((point) => point.hsCode !== "841320"));
  assert.equal(trend.at(-1)?.mom, 0.2);
});

test("near duplicate cosine is high for the same story", () => {
  const left = hashEmbedding("Milton Roy ships chemical injection skids to a west-coast refinery");
  const right = hashEmbedding("Milton Roy ships chemical injection skids to a west coast refinery");
  const other = hashEmbedding("Repair of handpumps and borewells in Jaipur district");
  assert.ok(cosine(left, right) > 0.92);
  assert.ok(cosine(left, other) < 0.92);
});
