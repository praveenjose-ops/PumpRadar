import assert from "node:assert/strict";
import test from "node:test";
import { classifyCompetition } from "./competition";
import { loadTaxonomy } from "./taxonomy";

const taxonomy = loadTaxonomy();
const competitors = taxonomy.watchlists.competitors;

test("competition keeps introductions, releases, and wins", () => {
  const intro = classifyCompetition(
    { kind: "news", title: "Seepex introduces a progressive cavity pump", body: "Seepex introduces a new product for sludge." },
    taxonomy,
    competitors,
  );
  const release = classifyCompetition(
    { kind: "news", title: "Grundfos dosing releases a hypo metering pump", body: "Grundfos dosing releases a new model for alum dosing." },
    taxonomy,
    competitors,
  );
  const win = classifyCompetition(
    { kind: "news", title: "Milton Roy ships chemical injection skids", body: "Milton Roy has shipped metering pumps." },
    taxonomy,
    competitors,
  );
  assert.equal(intro?.focusId, "product_introduction");
  assert.equal(release?.focusId, "release");
  assert.equal(win?.focusId, "win");
  assert.equal(win?.competitor, "Milton Roy");
});

test("competition drops mentions that are not an introduction, release, or win", () => {
  const quoted = classifyCompetition(
    { kind: "news", title: "A water scheme note", body: "The note quotes Grundfos dosing pumps and gives no award." },
    taxonomy,
    competitors,
  );
  const outsider = classifyCompetition(
    { kind: "news", title: "VA Tech Wabag orders dosing skids", body: "VA Tech Wabag has placed orders for chemical dosing skids." },
    taxonomy,
    competitors,
  );
  assert.equal(quoted, null);
  assert.equal(outsider, null);
});
