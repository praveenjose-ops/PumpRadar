export type SourcePoint = { text: string; source: string; href: string };

export type MarketBrief = {
  id: string;
  name: string;
  summary: string;
  highlights: string[];
  macro: SourcePoint[];
  quarter: SourcePoint[];
  forecast: SourcePoint[];
  trends: SourcePoint[];
  news: SourcePoint[];
  policies: SourcePoint[];
  projects: SourcePoint[];
  takeaways: string[];
  references: { title: string; href: string }[];
};

const chemicals = "https://www.ibef.org/industry/chemical-industry-india";
const chemicalsDeck = "https://www.ibef.org/industry/chemicals-presentation";
const pcp = "https://www.ibef.org/news/india-witnesses-significant-growth-in-the-chemicals-petrochemicals-sector-over-the-last-12-years";
const paints = "https://www.ibef.org/blogs/india-paints-industry-market-structure-and-growth-drivers";
const oil = "https://www.ibef.org/industry/oil-gas-india";
const pharma = "https://www.ibef.org/industry/pharmaceutical-india";
const pli = "https://www.ibef.org/news/production-linked-incentive-schemes-have-strengthened-india-s-pharmaceutical-bulk-drugs-and-medical-devices-manufacturing-ecosystem";
const budget = "https://www.ibef.org/economy/union-budget-2026-27";
const roads = "https://www.ibef.org/industry/roads-india";
const biobitumen = "https://www.ibef.org/news/india-becomes-first-country-to-commercially-produce-bio-bitumen";
const gadkari = "https://www.ibef.org/news/plan-to-double-projects-to-rs-5-00-000-crore-us-58-16-billion-this-year-says-union-minister-for-road-transport-and-highways-mr-nitin-gadkari";
const waterBlog = "https://www.ibef.org/blogs/how-are-indian-companies-making-the-move-to-control-pollution";
const aarti = "https://www.ibef.org/industry/chemical-industry-india/showcase/aarti-industries";
const chips = "https://www.ibef.org/news/india-s-semiconductor-market-projected-to-cross-us-200-billion-by-2035-ey-iesa-report";
const ism = "https://www.ibef.org/news/india-s-chip-dreams-get-a-us-13-21-billion-push-with-semiconductor-mission-2-0";
const fiveUnits = "https://www.ibef.org/news/india-has-five-semiconductor-units-in-production-ism-2-0-to-build-wider-ecosystem-meity-secretary-mr-s-krishnan";
const semiBlog = "https://www.ibef.org/blogs/semiconductor-equipment-and-materials-strengthening-india-s-position-in-the-global-chip-supply-chain";
const gobar = "https://www.ibef.org/news/cabinet-approves-gobardhan-india-s-national-unified-scheme-for-compressed-biogas-with-an-outlay-of-rs-23-731-crore-us-2-49-billion";
const rilCbg = "https://www.ibef.org/news/reliance-industries-plans-us-1-6-billion-investment-to-set-up-100-compressed-biogas-plants-by-2030";
const igl = "https://www.ibef.org/news/compressed-biogas-cbg-liquefied-natural-gas-lng-to-drive-india-s-gas-sector-growth-in-the-next-five-years-says-igl-s-sanjeev-bhatia";

export const industryBriefs: MarketBrief[] = [
  {
    id: "chemical",
    name: "Chemical",
    summary: "Bulk chemicals, petrochemicals, polymers, fertilisers and downstream specialties. IBEF’s August 2026 industry page.",
    highlights: [
      "US$ 250 billion in 2024, about 7% of GDP, and more than 2 million jobs.",
      "Sixth-largest chemical producer globally. Alkali chemicals were 71.07% of production in FY25.",
      "Exports of chemicals and allied products were Rs 1.81 lakh crore in FY26.",
    ],
    macro: [
      { text: "Market value Rs 21,50,750 crore (US$ 250 billion) in 2024. India makes more than 80,000 commercial products.", source: "IBEF chemicals industry", href: chemicals },
      { text: "Alkali chemicals were 71.07% of production in FY25. Total production was 13,983 MMT, with 18,109 MMT anticipated in FY28.", source: "IBEF chemicals industry", href: chemicals },
      { text: "FDI into chemicals excluding fertiliser was Rs 1,57,144.24 crore (US$ 24.83 billion) from April 2000 to June 2026.", source: "IBEF chemicals industry", href: chemicals },
    ],
    quarter: [
      { text: "FY27 (April–June) exports of chemicals and allied products were about Rs 54,764.75 crore (US$ 5.77 billion). IBEF does not print a full industry production figure for the quarter.", source: "IBEF chemicals presentation", href: chemicalsDeck },
    ],
    forecast: [
      { text: "IBEF projects US$ 300 billion by 2028 and Rs 86,03,000 crore (US$ 1 trillion) by 2040. Chemicals and petrochemicals demand is expected to nearly triple by 2040.", source: "IBEF chemicals industry", href: chemicals },
    ],
    trends: [
      { text: "End-use demand is rising from autos, construction, water purification and textiles, alongside a shift toward specialty and greener products.", source: "IBEF chemicals industry", href: chemicals },
      { text: "De-licensing, except for a few hazardous chemicals, remains the operating setting.", source: "IBEF chemicals industry", href: chemicals },
    ],
    news: [
      { text: "May 2026: Dorf-Ketal Chemicals India bought the water-treatment division of Vasu Chemicals.", source: "IBEF chemicals industry", href: chemicals },
      { text: "August 2026: three PCPIRs had drawn Rs 3.4 lakh crore and more than 2,200 chemical units.", source: "IBEF, citing PIB", href: pcp },
    ],
    policies: [
      { text: "37 quality control orders are in force, and 10 plastic parks have been approved.", source: "IBEF, citing PIB", href: pcp },
      { text: "Petroleum, Chemicals and Petrochemicals Investment Regions remain the main cluster policy. The stated ambition is Rs 20 lakh crore of investment by 2035.", source: "IBEF chemicals industry", href: chemicals },
    ],
    projects: [
      { text: "Paradip PCPIR, Odisha: about Rs 1.44 lakh crore invested, 13 chemical industries, about 40,000 jobs.", source: "IBEF chemicals industry", href: chemicals },
      { text: "Dahej PCPIR, Gujarat: about Rs 1.29 lakh crore, 2,079 chemical plants.", source: "IBEF chemicals industry", href: chemicals },
      { text: "Visakhapatnam–Kakinada PCPIR: about Rs 68,148 crore (US$ 8.20 billion) and 154 chemical companies.", source: "IBEF chemicals industry", href: chemicals },
    ],
    takeaways: [
      "Cluster spend is concentrated in Gujarat, Odisha and Andhra Pradesh. Those plants are the dosing, transfer and process-package openings.",
      "The published path is volume growth through FY28, not a one-year spike. Prioritise alkali, organic and water-treatment chemical lines.",
    ],
    references: [
      { title: "IBEF chemical industry", href: chemicals },
      { title: "IBEF chemicals presentation", href: chemicalsDeck },
      { title: "IBEF on 12-year chemicals and petrochemicals growth", href: pcp },
    ],
  },
  {
    id: "speciality-chemical",
    name: "Speciality Chemical",
    summary: "IBEF treats specialty chemicals inside the chemicals report. There is no separate industry page.",
    highlights: [
      "US$ 67 billion in 2025.",
      "Path to US$ 93.4 billion by 2034, CAGR 3.65%.",
      "Green chemicals called out above a 10% CAGR, past US$ 15 billion by 2027.",
    ],
    macro: [
      { text: "Specialty chemicals reached Rs 5,83,972 crore (US$ 67 billion) in 2025.", source: "IBEF chemicals industry", href: chemicals },
      { text: "Demand is tied to agriculture, construction, automotive, electronics and pharmaceuticals.", source: "IBEF chemicals presentation", href: chemicalsDeck },
    ],
    quarter: [
      { text: "IBEF does not print an industry-wide specialty quarter. One producer, Aarti Industries, reported gross revenue of Rs 2,481 crore (US$ 261.48 million) in Q1 FY27 and Rs 2,656 crore in Q4 FY26.", source: "IBEF company note", href: aarti },
    ],
    forecast: [
      { text: "Rs 8,65,444 crore (US$ 93.40 billion) by 2034.", source: "IBEF chemicals industry", href: chemicals },
      { text: "Green solvents, biodegradable surfactants and bio-based polymers: green chemicals expected to exceed US$ 15 billion by 2027.", source: "IBEF chemicals presentation", href: chemicalsDeck },
    ],
    trends: [
      { text: "Capacity is being added for domestic and export demand, with buyers looking to diversify supply away from China.", source: "IBEF chemicals presentation", href: chemicalsDeck },
      { text: "Food processing, personal care and home care are named as the demand pull.", source: "IBEF chemicals presentation", href: chemicalsDeck },
    ],
    news: [
      { text: "Aarti’s FY26 revenue was Rs 9,155 crore (US$ 1,035.98 million), across specialty chemicals and pharma intermediates.", source: "IBEF company note", href: aarti },
    ],
    policies: [
      { text: "The same PCPIR and quality-control framework covers specialty producers. IBEF does not list a specialty-only incentive.", source: "IBEF chemicals industry", href: chemicals },
    ],
    projects: [
      { text: "Tata Chemicals, capacities as of Q1 FY27 on the IBEF showcase: soda ash 1,091 KT, sodium bicarbonate 290 KT, plus planned IVSD lines at Mithapur and Valinokkam and a 50 KT precipitated silica plant at Cuddalore.", source: "IBEF chemicals showcase", href: "https://www.ibef.org/industry/chemical-industry-india/showcase" },
    ],
    takeaways: [
      "Use the 2025–2034 path for account planning. The only fresh quarter on IBEF is a single company’s print, not the segment.",
      "Green solvents and water-treatment specialties are the nearer package opportunities.",
    ],
    references: [
      { title: "IBEF chemical industry", href: chemicals },
      { title: "IBEF chemicals presentation", href: chemicalsDeck },
      { title: "IBEF on Aarti Industries", href: aarti },
    ],
  },
  {
    id: "industrial-water",
    name: "Industrial Water",
    summary: "IBEF has no current industrial-water market page. The points below are the water items on its chemicals and older environment notes.",
    highlights: [
      "No current market size on IBEF.",
      "Water purification is named as a chemical end-use.",
      "A May 2026 specialty-chemical acquisition is the newest water-treatment item.",
    ],
    macro: [
      { text: "IBEF’s chemicals page lists water purification among the end-uses pulling chemical demand. It does not give a rupee size for industrial water.", source: "IBEF chemicals industry", href: chemicals },
      { text: "A January 2021 IBEF blog put the wastewater-management market near US$ 200 billion on 2018 estimates, with established players covering about 21%. That figure is old and is not a 2026 market print.", source: "IBEF blog, 29 Jan 2021", href: waterBlog },
    ],
    quarter: [
      { text: "IBEF does not publish a quarterly industrial-water series.", source: "IBEF chemicals industry", href: chemicals },
    ],
    forecast: [
      { text: "No year-ahead industrial-water forecast is published. The related chemical forecast is the specialty-chemical path to US$ 93.4 billion by 2034, which includes water-treatment chemicals only as an end-use.", source: "IBEF chemicals industry", href: chemicals },
    ],
    trends: [
      { text: "Decentralised effluent and sewage plants are the model described for industrial and domestic buyers.", source: "IBEF blog, 29 Jan 2021", href: waterBlog },
    ],
    news: [
      { text: "May 2026: Dorf-Ketal bought Vasu Chemicals’ water-treatment division.", source: "IBEF chemicals industry", href: chemicals },
    ],
    policies: [
      { text: "IBEF’s current chemicals update does not name a new industrial-water statute. Older coverage points at Namami Gange sewerage projects, which is municipal rather than a 2026 industrial programme.", source: "IBEF news archive", href: "https://www.ibef.org/news/gis-technology-on-ganga-cleaning-projects" },
    ],
    projects: [
      { text: "Vasu Chemicals water-treatment business, now with Dorf-Ketal. IBEF does not list plant locations or capacity.", source: "IBEF chemicals industry", href: chemicals },
      { text: "IOCL Mathura refinery was named in 2018 for reuse of treated wastewater. Treat that as historical, not a live tender.", source: "IBEF news, 7 Aug 2018", href: "https://www.ibef.org/news/gis-technology-on-ganga-cleaning-projects" },
    ],
    takeaways: [
      "Do not quote a current industrial-water market size from IBEF. It is not there.",
      "The live lead is chemical companies buying water-treatment lines, which is a dosing and transfer package, not a civil works bid.",
    ],
    references: [
      { title: "IBEF chemical industry", href: chemicals },
      { title: "IBEF pollution-control blog (2018 estimate)", href: waterBlog },
    ],
  },
  {
    id: "paints",
    name: "Paints",
    summary: "Decorative and industrial coatings. IBEF blog dated 1 April 2026.",
    highlights: [
      "Rs 93,094 crore (US$ 10.46 billion) in 2025.",
      "Rs 1,45,782 crore (US$ 16.38 billion) by 2030.",
      "Decorative paints are more than 70% of demand. Organised players are more than about 65%.",
    ],
    macro: [
      { text: "Decorative paints cover walls, primers, enamels and wood finishes. Industrial paints cover autos, railways, marine, power equipment and consumer durables.", source: "IBEF paints blog", href: paints },
      { text: "Named organised producers include Asian Paints, Berger, Kansai Nerolac, Indigo, Birla Opus and Akzo Nobel India.", source: "IBEF paints blog", href: paints },
    ],
    quarter: [
      { text: "The April 2026 note does not publish a quarterly sales print.", source: "IBEF paints blog", href: paints },
    ],
    forecast: [
      { text: "From Rs 93,094 crore in 2025 to Rs 1,45,782 crore by 2030.", source: "IBEF paints blog", href: paints },
    ],
    trends: [
      { text: "Water-based and functional coatings (anti-bacterial, heat-reflective, waterproofing) are the product shift. Repainting in cities sits beside new construction.", source: "IBEF paints blog", href: paints },
      { text: "Housing schemes named as demand: Pradhan Mantri Awas Yojana and Smart Cities.", source: "IBEF paints blog", href: paints },
    ],
    news: [
      { text: "The 1 April 2026 blog is IBEF’s current structure note. Older Akzo Nobel and Berger items on IBEF are from 2023 and 2017 and are not used as the market size.", source: "IBEF paints blog", href: paints },
    ],
    policies: [
      { text: "Demand policy cited is housing and city programmes, plus a shift to coatings that meet environmental norms. No paints PLI is stated.", source: "IBEF paints blog", href: paints },
    ],
    projects: [
      { text: "No named paint-plant capex list. The opportunity IBEF describes is housing, infrastructure repaint, and industrial coatings for autos and railways.", source: "IBEF paints blog", href: paints },
    ],
    takeaways: [
      "Resin, solvent and additive dosing at paint plants is the PD opening. IBEF does not publish a plant-by-plant tracker.",
      "Plan off the 2025–2030 band. There is no quarter to trade on.",
    ],
    references: [{ title: "IBEF paints industry blog", href: paints }],
  },
  {
    id: "petrochemicals",
    name: "Petrochemicals",
    summary: "Drawn from the IBEF oil and gas page and the August 2026 chemicals-and-petrochemicals note.",
    highlights: [
      "India uses 25–30 MMT of petrochemicals a year.",
      "Rs 3,28,227 crore (US$ 37 billion) capex aimed at 2030.",
      "Three PCPIRs have taken Rs 3.4 lakh crore.",
    ],
    macro: [
      { text: "Annual petrochemical consumption is 25–30 MMT. IBEF says India could supply as much as one-third of global capacity additions by 2030.", source: "IBEF oil and gas", href: oil },
      { text: "Operational PCPIRs at Dahej, Visakhapatnam–Kakinada and Paradeep: Rs 3.4 lakh crore (US$ 40.54 billion), about 3.7 lakh jobs, more than 2,200 units.", source: "IBEF, citing PIB", href: pcp },
    ],
    quarter: [
      { text: "IBEF does not print a standalone petrochemical production quarter. The nearest quarterly energy print is petroleum-product consumption of 58.52 MMT in Q1 FY27, which is fuels, not petrochemical resins.", source: "IBEF oil and gas", href: oil },
    ],
    forecast: [
      { text: "Capex of Rs 3,28,227 crore (US$ 37 billion) by 2030. Chemicals and petrochemicals demand is expected to approach US$ 1 trillion by 2040.", source: "IBEF oil and gas", href: oil },
    ],
    trends: [
      { text: "Integration of refineries into petrochemicals is the stated strategy, alongside packaging, construction, auto and textile demand.", source: "IBEF oil and gas", href: oil },
    ],
    news: [
      { text: "6 August 2026: Department of Chemicals and Petrochemicals review of the 12-year build-out, including 37 quality control orders and 10 plastic parks.", source: "IBEF, citing PIB", href: pcp },
    ],
    policies: [
      { text: "PCPIR policy, quality control orders, and plastic parks. FDI comparison on the same note: Rs 1,04,895 crore during 2014–2026 versus Rs 45,240 crore during 2004–2014.", source: "IBEF, citing PIB", href: pcp },
    ],
    projects: [
      { text: "Paradeep, Dahej and Visakhapatnam–Kakinada PCPIRs are the named investment regions.", source: "IBEF, citing PIB", href: pcp },
      { text: "The US$ 37 billion petrochemical capex programme to 2030 is the national project envelope. IBEF does not split it plant by plant on the oil and gas page.", source: "IBEF oil and gas", href: oil },
    ],
    takeaways: [
      "Track PCPIR units for process pumps and chemical injection. The fuel-consumption quarter is not a petrochemical operating print.",
    ],
    references: [
      { title: "IBEF oil and gas", href: oil },
      { title: "IBEF chemicals and petrochemicals growth note", href: pcp },
    ],
  },
  {
    id: "pharma-biopharma",
    name: "Pharmaceutical (Biopharma)",
    summary: "IBEF pharmaceutical report, August 2026, plus the biopharma schemes on that page and the Union Budget note.",
    highlights: [
      "US$ 57.60 billion in 2025, US$ 60.30 billion expected in 2026, US$ 130 billion by 2030.",
      "Exports passed US$ 31 billion in FY26.",
      "Biopharma SHAKTI: Rs 10,000 crore over five years.",
    ],
    macro: [
      { text: "Third-largest producer by volume and the largest generic supplier. Formulations and biologicals were Rs 1,96,401 crore, about 75% of pharma exports.", source: "IBEF pharmaceuticals", href: pharma },
      { text: "Bioeconomy was US$ 140 billion in February 2025, from US$ 10 billion in 2014, with a further path toward US$ 250 billion.", source: "IBEF pharmaceuticals", href: pharma },
      { text: "FY25 turnover, led by cardiac, gastrointestinal and anti-diabetic drugs, was Rs 2,25,000 crore (US$ 26.26 billion).", source: "IBEF pharmaceuticals", href: pharma },
    ],
    quarter: [
      { text: "Industry growth was 8.70% in August 2025, with volumes up 1.20%. Q1 2025 deal flow was 71 pharma and healthcare transactions worth Rs 22,279 crore (US$ 2.60 billion). A full production quarter is not published.", source: "IBEF pharmaceuticals", href: pharma },
    ],
    forecast: [
      { text: "US$ 60.30 billion in 2026 and US$ 130 billion by 2030. The page also says expansion of 7–9% in 2026.", source: "IBEF pharmaceuticals", href: pharma },
      { text: "CRDMO activity is set to double to Rs 1,21,282 crore (US$ 14 billion) by 2028.", source: "IBEF pharmaceuticals", href: pharma },
    ],
    trends: [
      { text: "Shift from generics toward biosimilars and GLP-1 therapies. Sun Pharma is described as focusing on specialty and chronic therapies.", source: "IBEF pharmaceuticals", href: pharma },
      { text: "June 2026: Sun Pharma moved to commercialise Utreglutide, a once-weekly GLP-1 candidate.", source: "IBEF pharmaceuticals", href: pharma },
    ],
    news: [
      { text: "August 2026: Cipla announced a Rs 200 crore expansion in Bengaluru.", source: "IBEF pharmaceuticals", href: pharma },
      { text: "As of June 2026, the pharmaceuticals PLI (biopharmaceuticals, complex generics and other high-value drugs) had Rs 46,744 crore of actual investment and Rs 4.03 lakh crore of cumulative sales.", source: "IBEF, citing PIB", href: pli },
    ],
    policies: [
      { text: "Biopharma SHAKTI, announced 2 February 2026, outlay Rs 10,000 crore: three new NIPERs, upgrades to seven institutes, and over 1,000 clinical-trial sites.", source: "IBEF Union Budget 2026-27", href: budget },
      { text: "API push of Rs 60,000 crore announced 5 December 2025. Bulk-drug PLI outlay Rs 6,940 crore. PRIP funding Rs 720.97 crore for NIPER centres of excellence.", source: "IBEF pharmaceuticals", href: pharma },
      { text: "National Biopharma Mission: Rs 2,142 crore, co-funded by the World Bank, over 101 projects.", source: "IBEF pharmaceuticals", href: pharma },
    ],
    projects: [
      { text: "Biopharma SHAKTI institute and trial-site build, FY26 onward.", source: "IBEF Union Budget 2026-27", href: budget },
      { text: "PLI bulk-drug plants: 39 projects covering 28 APIs and KSMs commissioned as of June 2026.", source: "IBEF, citing PIB", href: pli },
      { text: "Haryana Pharmaceutical and Medical Devices Manufacturing Policy 2026 targets over Rs 10,000 crore of investment.", source: "IBEF pharmaceuticals", href: pharma },
    ],
    takeaways: [
      "Biopharma and API plants are the process-fluid openings: solvent, buffer and WFI-side dosing, not generic-formulation packaging.",
      "Use the 7–9% 2026 growth band for the year, and the US$ 130 billion figure only as the 2030 mark.",
    ],
    references: [
      { title: "IBEF pharmaceuticals", href: pharma },
      { title: "IBEF on pharma PLI schemes", href: pli },
      { title: "IBEF Union Budget 2026-27", href: budget },
    ],
  },
  {
    id: "bitumen-asphalt",
    name: "Bitumen and Asphalt",
    summary: "IBEF does not publish a bitumen market size. The record is bio-bitumen news plus the road-building demand that uses asphalt.",
    highlights: [
      "Commercial bio-bitumen production reported in January 2026.",
      "Import substitution of bitumen is an explicit highways talking point.",
      "NHAI built 5,313 km of national highways in FY26.",
    ],
    macro: [
      { text: "IBEF has no tonne or rupee market size for bitumen or asphalt.", source: "IBEF bio-bitumen news", href: biobitumen },
      { text: "The national highway network was 1,46,572 km in March 2026. NHAI capital expenditure was Rs 2,44,362 crore (US$ 27.65 billion) in FY26.", source: "IBEF roads", href: roads },
    ],
    quarter: [
      { text: "No quarterly bitumen offtake is published. FY26 is the latest full highways construction year: 5,313 km, 15% above a 4,640 km target, and slightly below FY25.", source: "IBEF roads", href: roads },
    ],
    forecast: [
      { text: "MoRTH allocation for 2026–27 is Rs 3,09,875 crore (US$ 32.83 billion), 8% above the FY26 revised estimate. A 13,400 km PPP pipeline is valued at Rs 8.30 lakh crore over three years.", source: "IBEF roads", href: roads },
      { text: "Private highway investment is expected to approach Rs 1 lakh crore in FY27.", source: "IBEF roads", href: roads },
    ],
    trends: [
      { text: "Bio-bitumen from agricultural and organic waste is being positioned as a commercial substitute for fossil bitumen.", source: "IBEF bio-bitumen news", href: biobitumen },
      { text: "June 2025: the road-transport minister tied bio-bitumen to cutting bitumen imports.", source: "IBEF news", href: gadkari },
    ],
    news: [
      { text: "8 January 2026: IBEF reported commercial production of bio-bitumen for road construction after performance checks.", source: "IBEF bio-bitumen news", href: biobitumen },
    ],
    policies: [
      { text: "Bio-bitumen is linked on IBEF to green infrastructure and waste-to-wealth programmes. Highways funding is the Union Budget allocation to MoRTH.", source: "IBEF roads", href: roads },
    ],
    projects: [
      { text: "NHAI FY26 build and the Rs 8.30 lakh crore, 13,400 km PPP pipeline are the demand projects. No bitumen terminal or refinery-asphalt unit is named.", source: "IBEF roads", href: roads },
    ],
    takeaways: [
      "Do not invent a bitumen market number. The sales case is binder handling at terminals and the bio-bitumen process, set against a still-large highway programme.",
    ],
    references: [
      { title: "IBEF on commercial bio-bitumen", href: biobitumen },
      { title: "IBEF roads", href: roads },
      { title: "IBEF on the highways project push", href: gadkari },
    ],
  },
  {
    id: "oil-gas",
    name: "Oil and gas",
    summary: "Upstream, midstream and downstream. IBEF oil and gas report, August 2026. Refining is the next segment.",
    highlights: [
      "Petroleum product use was 241.61 MMT in FY26.",
      "Third-largest oil consumer. Crude imports were 245.77 MMT in FY26.",
      "Q1 FY27 product use was 58.52 MMT.",
    ],
    macro: [
      { text: "One of eight core industries. ONGC is about 70% of oil and gas output. Assam, Gujarat and Rajasthan are more than 96% of oil production.", source: "IBEF oil and gas", href: oil },
      { text: "Product consumption rose from 239.22 MMT in FY25 to 241.61 MMT in FY26. POL consumption CAGR over the decade is 3.82%.", source: "IBEF oil and gas", href: oil },
      { text: "Crude imports rose 1.05% to 245.77 MMT in FY26. Domestic crude production was 27.95 MMT in FY26.", source: "IBEF oil and gas", href: oil },
    ],
    quarter: [
      { text: "Q1 FY27: petroleum products 58.52 MMT, crude imports 60.48 MMT, crude production 6.85 MMT. June 2026 crude production was 2.25 MMT, 75% from PSUs.", source: "IBEF oil and gas", href: oil },
      { text: "LNG imports were 8,335 MMSCM in Q1 FY27 and 34,427 MMSCM in FY26.", source: "IBEF oil and gas", href: oil },
    ],
    forecast: [
      { text: "Natural gas is targeted to rise from 6% to 15% of the energy mix by 2030. Gas use is projected at 143.08 BCM by 2040.", source: "IBEF oil and gas", href: oil },
      { text: "The government is seeking US$ 100 billion for exploration by 2030, and the industry is expected to attract US$ 25 billion in exploration and production. Planned sector investment by 2035 is Rs 30–35 lakh crore.", source: "IBEF oil and gas", href: oil },
    ],
    trends: [
      { text: "Ethanol blending averaged 19.05% in 2024–25 as of 31 July 2025, and 19.93% in July 2025, against a 20% target.", source: "IBEF oil and gas", href: oil },
      { text: "OPEC supplied 78% of crude, 59% of LPG and 38% of LNG. More than 33% of fuel outlets offered an alternate fuel as of 1 July 2026.", source: "IBEF oil and gas", href: oil },
    ],
    news: [
      { text: "July 2026: ONGC spudded its first deepwater well in the Mahanadi basin under Samudra Manthan.", source: "IBEF oil and gas", href: oil },
      { text: "As of 1 July 2026: 10,443 km of crude pipelines (153.10 MMTPA) and 24,861 km of product pipelines (155.80 MMTPA).", source: "IBEF oil and gas", href: oil },
    ],
    policies: [
      { text: "Oilfield (Regulation and Development) Amendment Act, 2025. OALP round 10 in February 2025 offered 25 blocks over 1,91,986 sq km.", source: "IBEF oil and gas", href: oil },
      { text: "FDI is 100% in upstream and private refining. Public-sector refining is 49% without dilution of domestic equity. SATAT had more than 130 CBG plants commissioned by 1 November 2025.", source: "IBEF oil and gas", href: oil },
    ],
    projects: [
      { text: "OALP round 10 blocks. Gas pipeline expansion planned at Rs 70,000 crore.", source: "IBEF oil and gas", href: oil },
      { text: "Green hydrogen: OMCs targeting 900 KTPA by 2030, with plants at BPCL Bina, HPCL Vizag and GAIL Vijaipur.", source: "IBEF oil and gas", href: oil },
      { text: "ONGC Rs 2,00,000 crore for new energy and decarbonisation. BPCL US$ 18.16 billion over five years across oil and renewables.", source: "IBEF oil and gas", href: oil },
    ],
    takeaways: [
      "Q1 FY27 is a real operating quarter: products, imports and crude production all moved.",
      "Chemical injection, produced-water and pipeline additive packages sit on the upstream and pipeline spend, separate from the refinery list.",
    ],
    references: [{ title: "IBEF oil and gas", href: oil }],
  },
  {
    id: "refining",
    name: "Refining",
    summary: "Downstream capacity from the same IBEF oil and gas report, kept apart from upstream oil and gas.",
    highlights: [
      "Refining capacity 258.12 MMTPA in FY25, second-largest refiner in Asia.",
      "Path to about 310 MMTPA by 2030, and 400–450 MMTPA later.",
      "Product exports 61.43 MMT in FY26.",
    ],
    macro: [
      { text: "Capacity rose from 251 MMTPA in FY24 to 258.12 MMTPA in FY25. Jamnagar is described as the world’s largest refinery. IOCL is called Asia’s second-largest refiner at 76.10 MMT, and is also listed as operating 11 of 23 refineries with 70.30 MTPA combined.", source: "IBEF oil and gas", href: oil },
    ],
    quarter: [
      { text: "Product exports were 11.09 MMT in Q1 FY27, after 61.43 MMT in FY26 (up 3.97%), led by diesel, motor spirit and ATF. A quarterly capacity figure is not published.", source: "IBEF oil and gas", href: oil },
    ],
    forecast: [
      { text: "About 310 MMTPA by 2030, with a longer path to 400–450 MMTPA. Diesel demand is expected to double to 163 MT by 2029–30.", source: "IBEF oil and gas", href: oil },
    ],
    trends: [
      { text: "Refiners are adding petrochemicals and alternate fuels at retail outlets. Green-hydrogen plants are already named at Bina, Vizag and Vijaipur.", source: "IBEF oil and gas", href: oil },
    ],
    news: [
      { text: "April 2025: Saudi Aramco was reported in talks with BPCL and ONGC on two 9 MTPA refineries valued at Rs 18,000 crore (US$ 2.09 billion).", source: "IBEF oil and gas", href: oil },
    ],
    policies: [
      { text: "49% FDI cap for public-sector refining projects without equity dilution. 100% FDI in private-sector refining.", source: "IBEF oil and gas", href: oil },
    ],
    projects: [
      { text: "Capacity climb from 258.12 MMTPA toward 310 MMTPA by 2030.", source: "IBEF oil and gas", href: oil },
      { text: "Two proposed 9 MTPA refineries in the Aramco–BPCL–ONGC discussions.", source: "IBEF oil and gas", href: oil },
      { text: "The Rs 3,28,227 crore petrochemical capex sits on the refinery system.", source: "IBEF oil and gas", href: oil },
    ],
    takeaways: [
      "Refinery chemical injection, cooling-water dosing and process transfer are the PD packages. Use the 310 MMTPA path as the year-to-2030 plan, and Q1 export volume as the latest operating print.",
    ],
    references: [{ title: "IBEF oil and gas", href: oil }],
  },
];

export const upcomingBriefs: MarketBrief[] = [
  {
    id: "semiconductor",
    name: "Semiconductor",
    summary: "IBEF news and the November 2026 equipment blog. Two IBEF pages give slightly different dollar conversions for the same rupee outlays. The rupee figures are the ones to use.",
    highlights: [
      "About US$ 64 billion in 2026, on the EY–IESA note carried by IBEF.",
      "Five units in production by 18 September 2026.",
      "Twelve approved projects, about Rs 1.64 lakh crore.",
    ],
    macro: [
      { text: "EY–IESA, via IBEF on 21 September 2026: nearly Rs 5.94 lakh crore (US$ 64 billion) in 2026. Consumer electronics about 30%, automotive 16%, industrial 15%.", source: "IBEF, EY–IESA", href: chips },
      { text: "Imports rose from Rs 0.38 lakh crore (US$ 5.70 billion) in FY17 to Rs 2.62 lakh crore (US$ 30.30 billion) in FY25.", source: "IBEF, EY–IESA", href: chips },
      { text: "India has about 20% of the world’s chip-design engineers, on the same note.", source: "IBEF, EY–IESA", href: chips },
    ],
    quarter: [
      { text: "IBEF does not publish a quarterly semiconductor sales series. FY25 imports are the latest full-year trade print.", source: "IBEF, EY–IESA", href: chips },
    ],
    forecast: [
      { text: "EY–IESA path: Rs 18.57 lakh crore (US$ 200 billion) by 2035, more than threefold from 2026.", source: "IBEF, EY–IESA", href: chips },
      { text: "A separate IBEF blog, citing IESA, puts the 2030 market at Rs 8.95 lakh crore (US$ 103.40 billion). That is a different forecast from the 2035 EY figure.", source: "IBEF semiconductor blog", href: semiBlog },
    ],
    trends: [
      { text: "The build is moving from fabs alone to equipment, materials, advanced packaging and chip-to-system work.", source: "IBEF semiconductor blog", href: semiBlog },
      { text: "Design Linked Incentive: 24 design projects. The blog also reports one lakh engineers from over 500 companies under ChipIN, and more than 300 chip designs.", source: "IBEF semiconductor blog", href: semiBlog },
    ],
    news: [
      { text: "18 September 2026: MeitY secretary said five semiconductor units are built and in production.", source: "IBEF news", href: fiveUnits },
      { text: "1 July 2026: 12 projects approved, one silicon fab, two compound fabs and nine packaging units, investment about Rs 1.64 lakh crore. Two projects had been inaugurated, with CG Semi expected on 4 July 2026.", source: "IBEF news", href: ism },
      { text: "Lam Research: about Rs 10,000 crore for a silicon-components plant. Tata assembly and test at Jagiroad: Rs 27,000 crore.", source: "IBEF semiconductor blog", href: semiBlog },
    ],
    policies: [
      { text: "Semicon India, December 2021: Rs 76,000 crore. About Rs 65,000 crore committed to approved projects, on the November blog.", source: "IBEF semiconductor blog", href: semiBlog },
      { text: "1 July 2026: Expenditure Finance Committee cleared ISM 2.0 at Rs 1.25 lakh crore (US$ 13.21 billion), then still awaiting Cabinet. The 23 November 2026 blog says Programme 2.0 was approved in July at Rs 1.28 lakh crore (US$ 13.56 billion) across design, equipment, fabrication, packaging, R&D and talent.", source: "IBEF news and blog", href: semiBlog },
    ],
    projects: [
      { text: "Twelve semiconductor and display projects in six states, Rs 1.64 lakh crore. The blog’s dollar line is US$ 17.45 billion. The July news used US$ 17.33 billion for the same rupee amount.", source: "IBEF semiconductor blog", href: semiBlog },
      { text: "SiCSem commercial silicon-carbide fab, supported by Odisha’s extra capital subsidy.", source: "IBEF semiconductor blog", href: semiBlog },
      { text: "Tata Jagiroad ATMP, Rs 27,000 crore, with water at Rs 5 per cubic metre and a 50% power subsidy for 10 years.", source: "IBEF semiconductor blog", href: semiBlog },
    ],
    takeaways: [
      "There is no quarterly sales print. Use FY25 imports and the September 2026 production count as the operating update.",
      "Pump openings are ultrapure chemicals, slurries and process fluids at the fabs and ATMP plants, not the chip itself. Keep the rupee outlays when two IBEF pages disagree on the dollar conversion.",
    ],
    references: [
      { title: "IBEF on the EY–IESA 2035 outlook", href: chips },
      { title: "IBEF on ISM 2.0", href: ism },
      { title: "IBEF on five units in production", href: fiveUnits },
      { title: "IBEF semiconductor equipment blog", href: semiBlog },
    ],
  },
  {
    id: "biogas",
    name: "Biogas",
    summary: "Compressed biogas under SATAT and the August 2026 GOBARdhan scheme. IBEF does not publish a national CBG output series.",
    highlights: [
      "More than 130 CBG plants commissioned by 1 November 2025.",
      "Mandatory CBG blending in CNG and PNG from FY26.",
      "GOBARdhan outlay Rs 23,731 crore from FY27 to FY36.",
    ],
    macro: [
      { text: "SATAT had more than 130 commissioned CBG plants by 1 November 2025, with others under construction.", source: "IBEF oil and gas", href: oil },
      { text: "City-gas distributors are being asked to invest in CBG because domestic gas is short of the 15% energy-mix target. IGL was tasked with at least 10 units.", source: "IBEF news, 25 Aug 2025", href: igl },
      { text: "Natural gas was about 6% of the energy mix on the oil and gas page, and about 6.2% in the November 2026 Reliance note. Both cite a 15% target by 2030.", source: "IBEF oil and gas", href: oil },
    ],
    quarter: [
      { text: "IBEF does not publish quarterly national CBG production. Do not use the Q1 FY27 gas figure of 16,600 MMSCM as a biogas number. That is natural gas.", source: "IBEF oil and gas presentation", href: "https://www.ibef.org/industry/indian-oil-and-gas-industry-analysis-presentation" },
    ],
    forecast: [
      { text: "GOBARdhan aims to lift domestic CBG production nearly ten-fold over FY27–FY36.", source: "IBEF, citing Cabinet", href: gobar },
      { text: "Reliance plans about 100 CBG plants by 2030, around 5 million cubic metres a day, after 45 plants in 10 states. Ten more plants are planned by March 2027, toward 1.5–2 million cubic metres a day.", source: "IBEF news, 18 Nov 2026", href: rilCbg },
    ],
    trends: [
      { text: "Feedstock named in the scheme: agricultural residue, cattle dung, municipal organic waste and press mud. Output is CBG plus organic manure.", source: "IBEF, citing Cabinet", href: gobar },
      { text: "CBG injection into gas pipelines and city-gas networks has PNGRB guidelines, on the oil and gas presentation.", source: "IBEF oil and gas presentation", href: "https://www.ibef.org/industry/indian-oil-and-gas-industry-analysis-presentation" },
    ],
    news: [
      { text: "7 August 2026: Cabinet approved GOBARdhan at Rs 23,731 crore (US$ 2.49 billion).", source: "IBEF, citing Cabinet", href: gobar },
      { text: "18 November 2026: Reliance investment of about Rs 15,000 crore (US$ 1.6 billion) for the 100-plant plan.", source: "IBEF news", href: rilCbg },
      { text: "IGL’s Narela plant was expected in October 2025 at four tonnes a day from municipal waste. That date has passed. IBEF has not posted a commissioning update.", source: "IBEF news, 25 Aug 2025", href: igl },
    ],
    policies: [
      { text: "Assured offtake, an administered price of Rs 2,110 per MMBTU, capital assistance up to Rs 2 crore per tonne per day, pipeline support, an MSME credit guarantee, and a CBG challenge fund.", source: "IBEF, citing Cabinet", href: gobar },
      { text: "The scheme sits on SATAT, market development assistance, biomass machinery support and the national bioenergy programme.", source: "IBEF, citing Cabinet", href: gobar },
    ],
    projects: [
      { text: "GOBARdhan national rollout, FY27 to FY36, Rs 23,731 crore.", source: "IBEF, citing Cabinet", href: gobar },
      { text: "Reliance: 45 operating plants, 10 more by March 2027, about 100 by 2030.", source: "IBEF news", href: rilCbg },
      { text: "IGL minimum of 10 CBG units, including Narela.", source: "IBEF news", href: igl },
    ],
    takeaways: [
      "This is the closest upcoming market to positive-displacement equipment: press-mud, slurry and digestate transfer at CBG plants.",
      "There is still no national output quarter. Track plant counts and the FY27 start of GOBARdhan, not a gas-consumption statistic.",
    ],
    references: [
      { title: "IBEF oil and gas (SATAT count)", href: oil },
      { title: "IBEF on GOBARdhan", href: gobar },
      { title: "IBEF on Reliance CBG plants", href: rilCbg },
      { title: "IBEF on IGL and CBG", href: igl },
    ],
  },
];

export function briefById(briefs: MarketBrief[], id: string | undefined): MarketBrief {
  return briefs.find((brief) => brief.id === id) ?? briefs[0];
}
