export type LibraryRecord = {
  slug: string;
  title: string;
  detail: string;
  href: string;
  source: string;
  pdf?: string;
  points: string[];
};

export const presentations = [
  { title: "Industries deck", detail: "Six slides for a live pump discussion.", href: "/industries/pptx" },
];

export const specifications: LibraryRecord[] = [
  {
    slug: "viking-ci",
    title: "Viking CI",
    detail: "Jacketed internal gear for hot bitumen and asphalt.",
    href: "/library/spec/viking-ci",
    source: "https://www.vikingpump.com/asphalt",
    pdf: "/specs/viking-ci-catalog-section.pdf",
    points: [
      "Jacketed internal gear for hot bitumen and asphalt.",
      "The industries deck assigns this pump to bitumen transfer.",
      "The specification in the app is a Viking cast-iron catalog section.",
    ],
  },
  {
    slug: "sterilobe",
    title: "SteriLobe",
    detail: "Hygienic rotary lobe for biopharma process fluids.",
    href: "/library/spec/sterilobe",
    source: "https://www.vikingpump.com/biopharma-hygienic-rotary-lobe-pumps",
    pdf: "/specs/sterilobe-series-technical-section.pdf",
    points: [
      "Hygienic rotary lobe for fermentation, buffers, and biopharma process fluids.",
      "The industries deck assigns this pump to hygienic biopharma duty.",
      "The specification in the app is Viking Pump’s SteriLobe Series Technical Section.",
    ],
  },
  {
    slug: "cognito-eodd",
    title: "Cognito EODD",
    detail: "Seal-less electric diaphragm for resins, paints, and specialty chemicals.",
    href: "/library/spec/cognito-eodd",
    source: "https://www.sandpiperpump.com/cognito",
    pdf: "/specs/cognito-eodd-datasheet.pdf",
    points: [
      "Seal-less electric diaphragm for resins, paints, and specialty chemicals.",
      "The industries deck assigns this pump where seals and shear matter.",
      "The specification in the app is a Cognito data sheet.",
    ],
  },
  {
    slug: "evolutionx-pp",
    title: "EvolutionX PP",
    detail: "Polypropylene air-operated diaphragm for chemicals and specialty chemicals.",
    href: "/library/spec/evolutionx-pp",
    source: "https://www.sandpiperpump.com/pumps/evolutionx",
    pdf: "/specs/evolutionx-datasheet.pdf",
    points: [
      "Polypropylene air-operated diaphragm for chemicals and specialty chemicals.",
      "The industries deck assigns this pump to chemical and specialty-chemical duty.",
      "The specification in the app is the EvolutionX data sheet.",
    ],
  },
];

export const families: LibraryRecord[] = [
  {
    slug: "internal-gear",
    title: "Internal gear",
    detail: "Viking CI for asphalt and bitumen transfer.",
    href: "/library/family/internal-gear",
    source: "https://www.vikingpump.com/asphalt",
    pdf: "/specs/viking-ci-catalog-section.pdf",
    points: [
      "Viking CI is the internal-gear pump in this library.",
      "Duty in the deck is hot bitumen and asphalt transfer.",
    ],
  },
  {
    slug: "hygienic-lobe",
    title: "Hygienic lobe",
    detail: "SteriLobe for fermentation, buffers, and biopharma.",
    href: "/library/family/hygienic-lobe",
    source: "https://www.vikingpump.com/biopharma-hygienic-rotary-lobe-pumps",
    pdf: "/specs/sterilobe-series-technical-section.pdf",
    points: [
      "SteriLobe is the hygienic lobe pump in this library.",
      "Duty in the deck is fermentation, buffers, and biopharma.",
    ],
  },
  {
    slug: "electric-diaphragm",
    title: "Electric diaphragm",
    detail: "Cognito EODD where seals and shear matter.",
    href: "/library/family/electric-diaphragm",
    source: "https://www.sandpiperpump.com/cognito",
    pdf: "/specs/cognito-eodd-datasheet.pdf",
    points: [
      "Cognito EODD is the electric diaphragm pump in this library.",
      "Duty in the deck is resins, paints, and specialty chemicals.",
    ],
  },
  {
    slug: "air-operated-diaphragm",
    title: "Air-operated diaphragm",
    detail: "EvolutionX PP for acids, alkali, and specialty chemicals.",
    href: "/library/family/air-operated-diaphragm",
    source: "https://www.sandpiperpump.com/pumps/evolutionx",
    pdf: "/specs/evolutionx-datasheet.pdf",
    points: [
      "EvolutionX PP is the air-operated diaphragm pump in this library.",
      "Duty in the deck is chemicals and specialty chemicals.",
    ],
  },
];

export const marketSections = [
  { title: "Feed", detail: "Tenders, projects, news, and trade, scored for pump relevance.", href: "/feed?minScore=0" },
  { title: "Competition", detail: "New product introductions, releases, and wins.", href: "/competition" },
  { title: "Industries", detail: "The nine industry notes, forecast, and pump impact.", href: "/industries" },
  { title: "Growing Segments", detail: "Semiconductor and biogas.", href: "/growing-segments" },
  { title: "Projects", detail: "Named accounts and the largest infrastructure projects.", href: "/projects" },
  { title: "Alerts", detail: "Items held in the app for follow-up.", href: "/alerts" },
  { title: "Brief", detail: "The weekly brief, kept in the app.", href: "/briefs" },
];
