import { loadTaxonomy } from "../lib/taxonomy";

const taxonomy = loadTaxonomy();
const groups = taxonomy.application_groups.map((group) => group.id);
const pumpTypes = Object.keys(taxonomy.pump_types);
const hsCodes = taxonomy.trade_hs_codes.map((row) => row.code);

console.log(`taxonomy_version ${taxonomy.taxonomy_version}`);
console.log(`groups ${groups.join(" ")}`);
console.log(`pump_types ${pumpTypes.join(" ")}`);
console.log(`hs_codes ${hsCodes.join(" ")}`);
