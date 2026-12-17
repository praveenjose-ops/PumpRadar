export type BarPoint = { label: string; value: number; display: string };

export type MarketChart =
  | {
      kind: "bars";
      title: string;
      unit: string;
      source: string;
      href: string;
      note?: string;
      points: BarPoint[];
    }
  | {
      kind: "meter";
      title: string;
      label: string;
      value: number;
      display: string;
      source: string;
      href: string;
      note?: string;
    }
  | {
      kind: "facts";
      title: string;
      source: string;
      href: string;
      note?: string;
      facts: { label: string; value: string }[];
    };

const chemicals = "https://www.ibef.org/industry/chemical-industry-india";
const chemicalsDeck = "https://www.ibef.org/industry/chemicals-presentation";
const pcp = "https://www.ibef.org/news/india-witnesses-significant-growth-in-the-chemicals-petrochemicals-sector-over-the-last-12-years";
const paints = "https://www.ibef.org/blogs/india-paints-industry-market-structure-and-growth-drivers";
const oil = "https://www.ibef.org/industry/oil-gas-india";
const pharma = "https://www.ibef.org/industry/pharmaceutical-india";
const budget = "https://www.ibef.org/economy/union-budget-2026-27";
const roads = "https://www.ibef.org/industry/roads-india";
const chips = "https://www.ibef.org/news/india-s-semiconductor-market-projected-to-cross-us-200-billion-by-2035-ey-iesa-report";
const semiBlog = "https://www.ibef.org/blogs/semiconductor-equipment-and-materials-strengthening-india-s-position-in-the-global-chip-supply-chain";
const gobar = "https://www.ibef.org/news/cabinet-approves-gobardhan-india-s-national-unified-scheme-for-compressed-biogas-with-an-outlay-of-rs-23-731-crore-us-2-49-billion";
const rilCbg = "https://www.ibef.org/news/reliance-industries-plans-us-1-6-billion-investment-to-set-up-100-compressed-biogas-plants-by-2030";

export const marketCharts: Record<string, MarketChart[]> = {
  chemical: [
    {
      kind: "bars",
      title: "Chemical market path",
      unit: "US$ billion",
      source: "IBEF chemicals industry",
      href: chemicals,
      points: [
        { label: "2024", value: 250, display: "250" },
        { label: "2028", value: 300, display: "300" },
        { label: "2040", value: 1000, display: "1,000" },
      ],
    },
    {
      kind: "bars",
      title: "Chemical production",
      unit: "MMT",
      source: "IBEF chemicals industry",
      href: chemicals,
      note: "FY28 is the figure IBEF says is anticipated.",
      points: [
        { label: "FY25", value: 13983, display: "13,983" },
        { label: "FY28", value: 18109, display: "18,109" },
      ],
    },
    {
      kind: "meter",
      title: "FY25 production mix",
      label: "Alkali chemicals",
      value: 71.07,
      display: "71.07%",
      source: "IBEF chemicals industry",
      href: chemicals,
    },
    {
      kind: "bars",
      title: "Investment already in the three PCPIRs",
      unit: "Rs lakh crore",
      source: "IBEF chemicals industry",
      href: chemicals,
      points: [
        { label: "Paradip", value: 1.44, display: "1.44" },
        { label: "Dahej", value: 1.29, display: "1.29" },
        { label: "Vizag–Kakinada", value: 0.68148, display: "0.68" },
      ],
    },
  ],
  "speciality-chemical": [
    {
      kind: "bars",
      title: "Specialty chemicals market",
      unit: "US$ billion",
      source: "IBEF chemicals industry",
      href: chemicals,
      note: "CAGR printed by IBEF is 3.65% from 2025 to 2034.",
      points: [
        { label: "2025", value: 67, display: "67" },
        { label: "2034", value: 93.4, display: "93.4" },
      ],
    },
    {
      kind: "facts",
      title: "Nearer specialty markers",
      source: "IBEF chemicals presentation",
      href: chemicalsDeck,
      facts: [
        { label: "Green chemicals by 2027", value: "Above US$ 15 bn" },
        { label: "Aarti Q1 FY27 revenue", value: "Rs 2,481 crore" },
        { label: "Aarti Q4 FY26 revenue", value: "Rs 2,656 crore" },
      ],
      note: "The Aarti prints are one company, not the industry quarter.",
    },
  ],
  "industrial-water": [
    {
      kind: "facts",
      title: "What IBEF actually prints",
      source: "IBEF chemicals industry",
      href: chemicals,
      facts: [
        { label: "2026 market size", value: "Not published" },
        { label: "Named end-use", value: "Water purification" },
        { label: "Newest deal", value: "Dorf-Ketal, May 2026" },
      ],
      note: "A January 2021 blog cited a wastewater market near US$ 200 billion on 2018 estimates. That is not drawn as a 2026 size.",
    },
  ],
  paints: [
    {
      kind: "bars",
      title: "Paints market",
      unit: "Rs crore",
      source: "IBEF paints blog",
      href: paints,
      points: [
        { label: "2025", value: 93094, display: "93,094" },
        { label: "2030", value: 145782, display: "1,45,782" },
      ],
    },
    {
      kind: "meter",
      title: "Demand split",
      label: "Decorative paints, more than",
      value: 70,
      display: "70%+",
      source: "IBEF paints blog",
      href: paints,
      note: "IBEF says decorative demand is more than 70%. Organised players are more than about 65%.",
    },
  ],
  petrochemicals: [
    {
      kind: "facts",
      title: "Scale IBEF states",
      source: "IBEF oil and gas",
      href: oil,
      facts: [
        { label: "Annual use", value: "25–30 MMT" },
        { label: "Capex aimed at 2030", value: "Rs 3.28 lakh crore" },
        { label: "Three PCPIRs", value: "Rs 3.4 lakh crore" },
      ],
    },
    {
      kind: "bars",
      title: "Chemicals FDI, two periods on the same note",
      unit: "Rs crore",
      source: "IBEF, citing PIB",
      href: pcp,
      points: [
        { label: "2004–2014", value: 45240, display: "45,240" },
        { label: "2014–2026", value: 104895, display: "1,04,895" },
      ],
    },
  ],
  "pharma-biopharma": [
    {
      kind: "bars",
      title: "Pharmaceutical market",
      unit: "US$ billion",
      source: "IBEF pharmaceuticals",
      href: pharma,
      points: [
        { label: "2025", value: 57.6, display: "57.60" },
        { label: "2026", value: 60.3, display: "60.30" },
        { label: "2030", value: 130, display: "130" },
      ],
    },
    {
      kind: "bars",
      title: "Bioeconomy",
      unit: "US$ billion",
      source: "IBEF pharmaceuticals",
      href: pharma,
      note: "The later mark is the path IBEF describes, not a dated print.",
      points: [
        { label: "2014", value: 10, display: "10" },
        { label: "Feb 2025", value: 140, display: "140" },
        { label: "Further path", value: 250, display: "250" },
      ],
    },
    {
      kind: "bars",
      title: "Named biopharma and drug outlays",
      unit: "Rs crore",
      source: "IBEF Union Budget and pharmaceuticals page",
      href: budget,
      points: [
        { label: "API push", value: 60000, display: "60,000" },
        { label: "SHAKTI", value: 10000, display: "10,000" },
        { label: "Bulk-drug PLI", value: 6940, display: "6,940" },
        { label: "Biopharma Mission", value: 2142, display: "2,142" },
        { label: "PRIP", value: 720.97, display: "720.97" },
      ],
    },
  ],
  "bitumen-asphalt": [
    {
      kind: "bars",
      title: "National highway build, FY26",
      unit: "km",
      source: "IBEF roads",
      href: roads,
      points: [
        { label: "Target", value: 4640, display: "4,640" },
        { label: "Built", value: 5313, display: "5,313" },
      ],
    },
    {
      kind: "bars",
      title: "Road budgets IBEF prints",
      unit: "Rs crore",
      source: "IBEF roads",
      href: roads,
      note: "IBEF does not publish a bitumen tonne or rupee market size, so that series is not drawn.",
      points: [
        { label: "NHAI capex FY26", value: 244362, display: "2,44,362" },
        { label: "MoRTH FY27", value: 309875, display: "3,09,875" },
      ],
    },
    {
      kind: "facts",
      title: "Bitumen markers without a market size",
      source: "IBEF bio-bitumen news",
      href: "https://www.ibef.org/news/india-becomes-first-country-to-commercially-produce-bio-bitumen",
      facts: [
        { label: "Commercial bio-bitumen", value: "8 Jan 2026" },
        { label: "Highway network", value: "1,46,572 km" },
        { label: "PPP pipeline", value: "13,400 km" },
      ],
    },
  ],
  "oil-gas": [
    {
      kind: "bars",
      title: "Petroleum product use",
      unit: "MMT",
      source: "IBEF oil and gas",
      href: oil,
      points: [
        { label: "FY25", value: 239.22, display: "239.22" },
        { label: "FY26", value: 241.61, display: "241.61" },
      ],
    },
    {
      kind: "facts",
      title: "Q1 FY27 operating print",
      source: "IBEF oil and gas",
      href: oil,
      facts: [
        { label: "Products", value: "58.52 MMT" },
        { label: "Crude imports", value: "60.48 MMT" },
        { label: "Crude production", value: "6.85 MMT" },
        { label: "LNG imports", value: "8,335 MMSCM" },
      ],
    },
    {
      kind: "bars",
      title: "Natural gas in the energy mix",
      unit: "Percent",
      source: "IBEF oil and gas",
      href: oil,
      points: [
        { label: "Now", value: 6, display: "6%" },
        { label: "2030 target", value: 15, display: "15%" },
      ],
    },
  ],
  refining: [
    {
      kind: "bars",
      title: "Refining capacity",
      unit: "MMTPA",
      source: "IBEF oil and gas",
      href: oil,
      note: "IBEF also gives a later band of 400–450 MMTPA. That range is not plotted as a single point.",
      points: [
        { label: "FY24", value: 251, display: "251" },
        { label: "FY25", value: 258.12, display: "258.12" },
        { label: "About 2030", value: 310, display: "~310" },
      ],
    },
    {
      kind: "facts",
      title: "Latest product exports",
      source: "IBEF oil and gas",
      href: oil,
      facts: [
        { label: "FY26", value: "61.43 MMT" },
        { label: "Q1 FY27", value: "11.09 MMT" },
        { label: "Proposed refineries", value: "Two × 9 MTPA" },
        { label: "Named value", value: "Rs 18,000 crore" },
      ],
    },
  ],
  semiconductor: [
    {
      kind: "bars",
      title: "Market figures IBEF carries",
      unit: "US$ billion",
      source: "IBEF, EY–IESA and IESA",
      href: chips,
      note: "2026 and 2035 are the EY–IESA path. 2030 is a separate IESA figure.",
      points: [
        { label: "2026 EY–IESA", value: 64, display: "64" },
        { label: "2030 IESA", value: 103.4, display: "103.4" },
        { label: "2035 EY–IESA", value: 200, display: "200" },
      ],
    },
    {
      kind: "bars",
      title: "Chip imports",
      unit: "Rs lakh crore",
      source: "IBEF, EY–IESA",
      href: chips,
      points: [
        { label: "FY17", value: 0.38, display: "0.38" },
        { label: "FY25", value: 2.62, display: "2.62" },
      ],
    },
    {
      kind: "bars",
      title: "Named end-use shares in 2026",
      unit: "Percent",
      source: "IBEF, EY–IESA",
      href: chips,
      note: "These three shares do not add to 100. The rest of the market is not split on the page.",
      points: [
        { label: "Consumer electronics", value: 30, display: "30%" },
        { label: "Automotive", value: 16, display: "16%" },
        { label: "Industrial", value: 15, display: "15%" },
      ],
    },
    {
      kind: "facts",
      title: "Build status",
      source: "IBEF semiconductor blog",
      href: semiBlog,
      facts: [
        { label: "Units in production", value: "5" },
        { label: "Approved projects", value: "12" },
        { label: "Project investment", value: "Rs 1.64 lakh crore" },
        { label: "ISM 2.0, July blog", value: "Rs 1.28 lakh crore" },
      ],
    },
  ],
  biogas: [
    {
      kind: "bars",
      title: "CBG blend in transport CNG and domestic PNG",
      unit: "Percent",
      source: "PNGRB CBG cell, FY 2025-26; MoPNG obligation",
      href: "http://pngrb.gov.in/pdf/CBG/20260806_CBG_pipeline.pdf",
      points: [
        { label: "FY26 actual", value: 0.92, display: "0.92%" },
        { label: "FY26 rule", value: 1, display: "1%" },
        { label: "FY27 rule", value: 3, display: "3%" },
        { label: "FY28 rule", value: 4, display: "4%" },
        { label: "FY29 rule", value: 5, display: "5%" },
      ],
      note: "FY26 sales were 111.48 MMSCM against a 12,033 MMSCM base. PNGRB projects the FY27 3% step at 1.03 MMSCMD, about 376 MMSCM a year, about 3.4 times the CBG just sold. That multiple is the demand impact.",
    },
    {
      kind: "bars",
      title: "Reliance CBG plants",
      unit: "Plants",
      source: "IBEF news, 18 Nov 2026",
      href: rilCbg,
      points: [
        { label: "Operating", value: 45, display: "45" },
        { label: "By Mar 2027", value: 55, display: "45+10" },
        { label: "By 2030", value: 100, display: "100" },
      ],
      note: "Ten more plants by March 2027 are added to the 45 already operating. The national SATAT count is separate: more than 130 plants by 1 November 2025.",
    },
    {
      kind: "bars",
      title: "Named investment",
      unit: "Rs crore",
      source: "IBEF on GOBARdhan and Reliance",
      href: gobar,
      points: [
        { label: "GOBARdhan", value: 23731, display: "23,731" },
        { label: "Reliance plan", value: 15000, display: "15,000" },
      ],
    },
    {
      kind: "facts",
      title: "Scheme settings",
      source: "IBEF, citing Cabinet",
      href: gobar,
      facts: [
        { label: "SATAT plants", value: "130+" },
        { label: "FY27 blend rule", value: "3% · 1.03 MMSCMD" },
        { label: "Administered price", value: "Rs 2,110 / MMBTU" },
        { label: "Scheme window", value: "FY27–FY36" },
      ],
      note: "The 3% rule is the FY27 demand step. Many plants were earlier described at 20–60% of rated capacity, so the volume is unused runtime plus new plants.",
    },
  ],
};
