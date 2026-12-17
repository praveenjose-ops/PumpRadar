export type FamilyLink = { title: string; detail: string; href: string };

export type LibraryRecord = {
  slug: string;
  title: string;
  detail: string;
  href: string;
  source: string;
  pdf?: string;
  points: string[];
  links?: FamilyLink[];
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
    slug: "viking",
    title: "Viking",
    detail: "Industrial, energy, hygienic, and asphalt pages on vikingpump.com.",
    href: "/library/family/viking",
    source: "https://www.vikingpump.com/pumps",
    points: [],
    links: [
      { title: "All pumps", detail: "The full Viking pump list.", href: "https://www.vikingpump.com/pumps" },
      { title: "Industrial", detail: "Gear pumps for industrial fluids.", href: "https://www.vikingpump.com/industrial" },
      { title: "Energy", detail: "Pumps for energy service.", href: "https://www.vikingpump.com/energy" },
      { title: "Hygienic", detail: "Lobe and circumferential-piston pumps.", href: "https://www.vikingpump.com/hygienic" },
      { title: "Asphalt", detail: "Asphalt and bitumen pumping.", href: "https://www.vikingpump.com/asphalt" },
      { title: "34 Series", detail: "Jacketed asphalt pump.", href: "https://www.vikingpump.com/pumps/34-series" },
      { title: "SteriLobe", detail: "Hygienic rotary lobe series.", href: "https://www.vikingpump.com/pumps/sterilobe-series" },
      { title: "Biopharma lobe", detail: "Hygienic rotary lobe for biopharma.", href: "https://www.vikingpump.com/biopharma-hygienic-rotary-lobe-pumps" },
      { title: "Transport", detail: "Tanker pumps.", href: "https://www.vikingpump.com/transport" },
    ],
  },
  {
    slug: "pulsafeeder",
    title: "Pulsafeeder",
    detail: "Metering, rotary gear, and peristaltic pages on pulsafeeder.com.",
    href: "/library/family/pulsafeeder",
    source: "https://pulsafeeder.com/",
    points: [],
    links: [
      { title: "Pulsafeeder", detail: "The company site.", href: "https://pulsafeeder.com/" },
      { title: "Diaphragm metering", detail: "Electric diaphragm metering pumps.", href: "https://pulsafeeder.com/diaphragm-metering-pumps/" },
      { title: "Pulsatron", detail: "Solenoid diaphragm metering.", href: "https://pulsafeeder.com/diaphragm-metering-pumps/pulsatron/" },
      { title: "NextStep", detail: "Stepper-motor metering.", href: "https://pulsafeeder.com/diaphragm-metering-pumps/nextstep/" },
      { title: "GreenLine", detail: "Mechanical diaphragm pump.", href: "https://pulsafeeder.com/diaphragm-metering-pumps/greenline-pump/" },
      { title: "PulsaPro", detail: "Hydraulic diaphragm metering.", href: "https://pulsafeeder.com/diaphragm-metering-pumps/pulsapro/" },
      { title: "Rotary gear", detail: "Sealless gear pumps.", href: "https://pulsafeeder.com/rotary-gear-pumps/" },
      { title: "Eclipse", detail: "Sealless rotary gear transfer.", href: "https://pulsafeeder.com/rotary-gear-pumps/eclipse/" },
      { title: "ISOChem", detail: "Mag-drive rotary gear.", href: "https://pulsafeeder.com/rotary-gear-pumps/isochem/" },
      { title: "Peristaltic", detail: "Chem-Tech, PeriFlo, and Mec-O-Matic.", href: "https://pulsafeeder.com/peristaltic-dosing-pumps/" },
    ],
  },
  {
    slug: "warren-rupp",
    title: "Warren Rupp",
    detail: "SANDPIPER air-operated diaphragm pages.",
    href: "/library/family/warren-rupp",
    source: "https://www.sandpiperpump.com/pumps",
    points: [],
    links: [
      { title: "SANDPIPER", detail: "Warren Rupp’s SANDPIPER site.", href: "https://www.sandpiperpump.com/" },
      { title: "All pumps", detail: "The SANDPIPER pump list.", href: "https://www.sandpiperpump.com/pumps" },
      { title: "Standard duty", detail: "Metallic and non-metallic ball-valve pumps.", href: "https://www.sandpiperpump.com/pumps/standard-duty" },
      { title: "Heavy-duty flap", detail: "Flap-valve pumps for solids.", href: "https://www.sandpiperpump.com/pumps/heavy-duty-flap" },
      { title: "Containment duty", detail: "Pumps for hazardous fluids.", href: "https://www.sandpiperpump.com/pumps/containment-duty" },
      { title: "Specialty", detail: "Sanitary, high pressure, and gas-powered pumps.", href: "https://www.sandpiperpump.com/pumps/specialty" },
      { title: "EvolutionX", detail: "1 inch non-metallic AODD.", href: "https://www.sandpiperpump.com/pumps/evolutionx" },
      { title: "EvolutionX 2 inch", detail: "2 inch non-metallic AODD.", href: "https://www.sandpiperpump.com/pumps/2-inch-aodd-pumps-evolutionx" },
    ],
  },
  {
    slug: "cognito",
    title: "Cognito",
    detail: "Electric diaphragm pumps on the SANDPIPER Cognito page.",
    href: "/library/family/cognito",
    source: "https://www.sandpiperpump.com/cognito",
    points: [],
    links: [
      { title: "Cognito EODD", detail: "Electric diaphragm pumps and accessories.", href: "https://www.sandpiperpump.com/cognito" },
    ],
  },
];

export const marketSections = [
  { title: "Competition", detail: "New product introductions, releases, and wins.", href: "/competition" },
];
