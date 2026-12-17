export type SourcePoint = { text: string; source: string; href: string; impact?: string };

export type BriefComment = {
  question: string;
  answer: string;
  comment: string;
  impact: string;
  source: string;
  href: string;
};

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
  comments?: BriefComment[];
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
const cboOm = "https://gobardhan.sbm.gov.in/whats-new/1712231151_926a9b385d755250110e.pdf";
const pngrbFy26 = "http://pngrb.gov.in/pdf/CBG/20260806_CBG_pipeline.pdf";
const pngrbPlants = "https://www.pngrb.gov.in/pdf/CBG/20250826_CBG.pdf";
const pibPrice = "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=2304467";
const pibGobar = "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2317937";

export const industryBriefs: MarketBrief[] = [
  {
    id: "chemical",
    name: "Chemical",
    summary: "Bulk chemicals were Rs 21,50,750 crore in 2024, and output is set to move from 13,983 MMT in FY25 to 18,109 MMT in FY28. Impact: that extra tonnage is acid, alkali and polymer transfer at the clusters already built, concentrated in Gujarat, Odisha and Andhra Pradesh. Use FY28 as the volume path and the three PCPIRs as the call list.",
    highlights: [
      "US$ 250 billion in 2024, about 7% of GDP, and more than 2 million jobs. Impact: this is a large installed base of transfer and dosing duty, not a new sector to wait for.",
      "Sixth-largest chemical producer globally. Alkali chemicals were 71.07% of production in FY25. Impact: alkali lines are the bulk of the pumping duty. Put them first.",
      "Exports of chemicals and allied products were Rs 1.81 lakh crore in FY26. Impact: export plants keep running, so the duty is repeat transfer, not a one-off project.",
    ],
    macro: [
      { text: "Market value Rs 21,50,750 crore (US$ 250 billion) in 2024. India makes more than 80,000 commercial products.", source: "IBEF chemicals industry", href: chemicals, impact: "Eighty thousand products means many small transfer duties inside a few large clusters. Call the cluster, not each product." },
      { text: "Alkali chemicals were 71.07% of production in FY25. Total production was 13,983 MMT, with 18,109 MMT anticipated in FY28.", source: "IBEF chemicals industry", href: chemicals, impact: "About 4,100 MMT more output by FY28 is more pump runtime and new lines on alkali and organic plants. That is the demand impact to plan against." },
      { text: "FDI into chemicals excluding fertiliser was Rs 1,57,144.24 crore (US$ 24.83 billion) from April 2000 to June 2026.", source: "IBEF chemicals industry", href: chemicals, impact: "The capital is already in the ground. The demand is replacement and expansion on plants that exist, plus the units still being added inside PCPIRs." },
    ],
    quarter: [
      { text: "FY27 (April–June) exports of chemicals and allied products were about Rs 54,764.75 crore (US$ 5.77 billion). IBEF does not print a full industry production figure for the quarter.", source: "IBEF chemicals presentation", href: chemicalsDeck, impact: "Exports are still printing, so plants are loading out. There is no production quarter to resize the year on. Keep the FY28 output path as the volume case." },
      { text: "April 2026: major chemical production was 979.2 thousand metric tonnes, and petrochemical production was 1,565.6 thousand metric tonnes.", source: "IBEF chemicals presentation", href: chemicalsDeck, impact: "This is one month of output, not a resized year. Keep the FY28 path as the volume case." },
    ],
    forecast: [
      { text: "IBEF projects US$ 300 billion by 2028 and Rs 86,03,000 crore (US$ 1 trillion) by 2040. Chemicals and petrochemicals demand is expected to nearly triple by 2040.", source: "IBEF chemicals industry", href: chemicals, impact: "The usable forecast is US$ 300 billion and 18,109 MMT by FY28. The 2040 tripling is too far to book as this year’s demand. Package calls off the FY28 step." },
    ],
    trends: [
      { text: "End-use demand is rising from autos, construction, water purification and textiles, alongside a shift toward specialty and greener products.", source: "IBEF chemicals industry", href: chemicals, impact: "More end-use volume raises bulk transfer now. The shift to specialty and greener products adds a second duty: smaller, tighter chemical feeds beside the alkali lines." },
      { text: "De-licensing, except for a few hazardous chemicals, remains the operating setting.", source: "IBEF chemicals industry", href: chemicals, impact: "New lines can be added without a fresh licence in most cases, so expansion packages move faster than a licensed-sector project." },
    ],
    news: [
      { text: "May 2026: Dorf-Ketal Chemicals India bought the water-treatment division of Vasu Chemicals.", source: "IBEF chemicals industry", href: chemicals, impact: "A chemical company buying a water-treatment line is a dosing and transfer package at an existing owner. It is a live account, not a civil tender." },
      { text: "August 2026: three PCPIRs had drawn Rs 3.4 lakh crore and more than 2,200 chemical units.", source: "IBEF, citing PIB", href: pcp, impact: "More than 2,200 units already exist in three regions. That is the account density. New spend inside those regions adds packages on top of a base that is already pumping." },
    ],
    policies: [
      { text: "37 quality control orders are in force, and 10 plastic parks have been approved.", source: "IBEF, citing PIB", href: pcp, impact: "Quality orders push plants to specified inputs and more controlled dosing. Plastic parks add resin-handling sites, which is a separate transfer duty from bulk alkali." },
      { text: "Petroleum, Chemicals and Petrochemicals Investment Regions remain the main cluster policy. The stated ambition is Rs 20 lakh crore of investment by 2035.", source: "IBEF chemicals industry", href: chemicals, impact: "The 2035 ambition is not this year’s order. The demand now is the units already inside Dahej, Paradip and Visakhapatnam–Kakinada." },
    ],
    projects: [
      { text: "Paradip PCPIR, Odisha: about Rs 1.44 lakh crore invested, 13 chemical industries, about 40,000 jobs.", source: "IBEF chemicals industry", href: chemicals, impact: "Paradip is a named cluster with capital already spent. Pair it with the Paradip polypropylene project in the feed. The impact is process transfer on a complex that is being added to." },
      { text: "Dahej PCPIR, Gujarat: about Rs 1.29 lakh crore, 2,079 chemical plants.", source: "IBEF chemicals industry", href: chemicals, impact: "Dahej has the plant count. Two thousand plants is a replacement and expansion book, not a single capex headline." },
      { text: "Visakhapatnam–Kakinada PCPIR: about Rs 68,148 crore (US$ 8.20 billion) and 154 chemical companies.", source: "IBEF chemicals industry", href: chemicals, impact: "A smaller cluster than Dahej, still large enough for a territory call. 154 companies is the list to work, not the rupee total alone." },
    ],
    takeaways: [
      "Impact: output moving toward 18,109 MMT by FY28, with 71% of today’s production in alkali, is more transfer and dosing in Gujarat, Odisha and Andhra Pradesh.",
      "What to do with it: work Dahej, Paradip and Visakhapatnam–Kakinada first. Leave the 2040 trillion-dollar line out of this year’s plan.",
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
    summary: "Specialty chemicals were US$ 67 billion in 2025. The near step is green chemicals above US$ 15 billion by 2027. Impact: that is smaller, tighter feeds — solvents, surfactants and treatment chemicals — on top of the bulk chemical clusters. The 2034 figure is the long path, not this year’s order.",
    highlights: [
      "US$ 67 billion in 2025. Impact: specialty is already a large book of metering and transfer, separate from bulk alkali.",
      "Path to US$ 93.4 billion by 2034, CAGR 3.65%. Impact: the CAGR is slow. Do not staff a surge off 2034. Use it only as the long ceiling.",
      "Green chemicals called out above a 10% CAGR, past US$ 15 billion by 2027. Impact: 2027 is the demand step to work. Green solvents and bio-based feeds are the packages.",
    ],
    macro: [
      { text: "Specialty chemicals reached Rs 5,83,972 crore (US$ 67 billion) in 2025.", source: "IBEF chemicals industry", href: chemicals, impact: "This is a live metering book beside bulk chemicals. Work it as solvent and additive feeds, not as another alkali line." },
      { text: "Demand is tied to agriculture, construction, automotive, electronics and pharmaceuticals.", source: "IBEF chemicals presentation", href: chemicalsDeck, impact: "Those five end-uses are the account groups. A specialty plant serving pharma or electronics is a tighter dosing duty than a bulk tank farm." },
    ],
    quarter: [
      { text: "IBEF does not print an industry-wide specialty quarter. One producer, Aarti Industries, reported gross revenue of Rs 2,481 crore (US$ 261.48 million) in Q1 FY27 and Rs 2,656 crore in Q4 FY26.", source: "IBEF company note", href: aarti, impact: "There is no segment quarter to resize the year. Aarti’s print only shows one producer is still shipping. Do not treat it as the industry." },
    ],
    forecast: [
      { text: "Rs 8,65,444 crore (US$ 93.40 billion) by 2034.", source: "IBEF chemicals industry", href: chemicals, impact: "2034 is the ceiling. It does not change this year’s call list." },
      { text: "Green solvents, biodegradable surfactants and bio-based polymers: green chemicals expected to exceed US$ 15 billion by 2027.", source: "IBEF chemicals presentation", href: chemicalsDeck, impact: "2027 is the step that adds packages. Green solvents and surfactants are the feeds to quote." },
    ],
    trends: [
      { text: "Capacity is being added for domestic and export demand, with buyers looking to diversify supply away from China.", source: "IBEF chemicals presentation", href: chemicalsDeck, impact: "New capacity is new transfer and dosing skids. The China shift is why those lines are being built now, not later." },
      { text: "Food processing, personal care and home care are named as the demand pull.", source: "IBEF chemicals presentation", href: chemicalsDeck, impact: "Those three pull hygienic and low-shear feeds as well as chemical dosing. They sit next to the biopharma lobe duty." },
    ],
    news: [
      { text: "Aarti’s FY26 revenue was Rs 9,155 crore (US$ 1,035.98 million), across specialty chemicals and pharma intermediates.", source: "IBEF company note", href: aarti, impact: "One named producer at that scale is a direct account, across specialty and pharma-intermediate plants." },
    ],
    policies: [
      { text: "The same PCPIR and quality-control framework covers specialty producers. IBEF does not list a specialty-only incentive.", source: "IBEF chemicals industry", href: chemicals, impact: "There is no separate subsidy to wait for. The plants are already inside the chemical clusters." },
    ],
    projects: [
      { text: "Tata Chemicals, capacities as of Q1 FY27 on the IBEF showcase: soda ash 1,091 KT, sodium bicarbonate 290 KT, plus planned IVSD lines at Mithapur and Valinokkam and a 50 KT precipitated silica plant at Cuddalore.", source: "IBEF chemicals showcase", href: "https://www.ibef.org/industry/chemical-industry-india/showcase", impact: "Mithapur, Valinokkam and Cuddalore are named sites with capacity still being added. Those three are the project calls." },
    ],
    takeaways: [
      "Impact: the 2027 green-chemicals step, above US$ 15 billion, is the near demand. The 2034 path is only the long ceiling.",
      "What to do with it: quote green solvents, surfactants and water-treatment specialties, and call Aarti plus the Tata Chemicals sites.",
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
    summary: "Invest India hosts a 2019 estimate that industrial water spending approaches US$ 2 billion. NITI Aayog projects industrial wastewater of 68,685 MLD by 2070, more than 3.7 times the 2020 level. Impact: use those as the scale, and keep the live call on treatment-chemical packages. A current ministry rupee market size is not published, and the old US$ 200 billion note is not a 2026 print.",
    highlights: [
      "No current rupee market size on a ministry page or on IBEF. Impact: the usable scale is the 2019 US$ 2 billion spend estimate and the NITI volume path, not a new number.",
      "Water purification is named as a chemical end-use. Impact: it rides on the chemical volume path, as dosing packages inside chemical plants.",
      "A May 2026 specialty-chemical acquisition is the newest water-treatment item. Impact: Dorf-Ketal buying Vasu’s line is the account to call.",
      "Invest India carries an EY–ASSOCHAM estimate that annual industrial water and wastewater spending approaches US$ 2 billion. NITI Aayog, February 2026, projects industrial wastewater generation of 68,685 MLD by 2070, more than 3.7 times the 2020 level. Impact: the spend figure is from a 2019 report, so it is a scale marker, not a 2026 print. The NITI path is the volume case for more effluent dosing and transfer.",
    ],
    macro: [
      { text: "IBEF’s chemicals page lists water purification among the end-uses pulling chemical demand. It does not give a rupee size for industrial water.", source: "IBEF chemicals industry", href: chemicals, impact: "The demand sits inside chemical plants as dosing, not as a separate water-market forecast." },
      { text: "An EY–ASSOCHAM note hosted by Invest India says annual spending in the industrial water sector is estimated to approach US$ 2 billion. The same note gives the wider wastewater treatment sector a CAGR of 15.3%, from US$ 3.3 billion in 2015 to US$ 6.78 billion in 2020. That CAGR is not an industrial-only rate.", source: "Invest India, EY–ASSOCHAM, June 2019", href: "https://static.investindia.gov.in/s3fs-public/2019-09/EY-ASSOCHAM-report-june-2019.pdf", impact: "US$ 2 billion is the government-portal scale for industrial water spend. It is a 2019 estimate. Use it to size the sector, and keep the live call on treatment-chemical packages." },
      { text: "NITI Aayog projects industrial wastewater generation of 68,685 MLD by 2070, more than 3.7 times the 2020 level.", source: "NITI Aayog, February 2026", href: "https://www.niti.gov.in/sites/default/files/2026-02/Scenarios-Towards-Viksit-Bharat-and-Net-Zero-Sectoral-Insights-Waste.pdf", impact: "More than 3.7 times the 2020 wastewater volume is the long treatment load. It raises effluent dosing and transfer well beyond the plants running today." },
      { text: "A January 2021 IBEF blog put the wastewater-management market near US$ 200 billion on 2018 estimates, with established players covering about 21%. That figure is old and is not a 2026 market print.", source: "IBEF blog, 29 Jan 2021", href: waterBlog, impact: "Do not use the 2018 figure as this year’s demand. It would overstate the book." },
    ],
    quarter: [
      { text: "IBEF does not publish a quarterly industrial-water series.", source: "IBEF chemicals industry", href: chemicals, impact: "There is no quarter to trade. Follow the chemical-company acquisitions instead." },
    ],
    forecast: [
      { text: "No year-ahead industrial-water forecast is published. The related chemical forecast is the specialty-chemical path to US$ 93.4 billion by 2034, which includes water-treatment chemicals only as an end-use.", source: "IBEF chemicals industry", href: chemicals, impact: "No year forecast means no volume target. The usable demand is the treatment-chemical end-use inside the specialty path." },
    ],
    trends: [
      { text: "Decentralised effluent and sewage plants are the model described for industrial and domestic buyers.", source: "IBEF blog, 29 Jan 2021", href: waterBlog, impact: "Decentralised plants are package dosing and transfer at the factory, not one large municipal contract." },
    ],
    news: [
      { text: "May 2026: Dorf-Ketal bought Vasu Chemicals’ water-treatment division.", source: "IBEF chemicals industry", href: chemicals, impact: "That purchase is the live lead. Call Dorf-Ketal for the dosing and transfer package on the line they bought." },
    ],
    policies: [
      { text: "IBEF’s current chemicals update does not name a new industrial-water statute. Older coverage points at Namami Gange sewerage projects, which is municipal rather than a 2026 industrial programme.", source: "IBEF news archive", href: "https://www.ibef.org/news/gis-technology-on-ganga-cleaning-projects", impact: "Municipal sewerage is not this book. Stay with industrial treatment chemicals." },
    ],
    projects: [
      { text: "Vasu Chemicals water-treatment business, now with Dorf-Ketal. IBEF does not list plant locations or capacity.", source: "IBEF chemicals industry", href: chemicals, impact: "The buyer is known and the sites are not. Ask Dorf-Ketal where the line runs before sizing a package." },
      { text: "IOCL Mathura refinery was named in 2018 for reuse of treated wastewater. Treat that as historical, not a live tender.", source: "IBEF news, 7 Aug 2018", href: "https://www.ibef.org/news/gis-technology-on-ganga-cleaning-projects", impact: "Leave Mathura off the live list. A 2018 mention is not current demand." },
    ],
    takeaways: [
      "Impact: there is no market size to quote. The demand is dosing and transfer where a chemical company has bought a water-treatment line.",
      "What to do with it: call Dorf-Ketal on the Vasu line. Do not bid this as civil works.",
    ],
    references: [
      { title: "IBEF chemical industry", href: chemicals },
      { title: "IBEF pollution-control blog (2018 estimate)", href: waterBlog },
    ],
  },
  {
    id: "paints",
    name: "Paints",
    summary: "Paints were Rs 93,094 crore in 2025, with a published path to Rs 1,45,782 crore by 2030. Impact: the pump duty is resin, solvent and additive dosing at paint plants. There is no quarterly sales print and no plant-by-plant list, so the call is the named organised producers.",
    highlights: [
      "Rs 93,094 crore (US$ 10.46 billion) in 2025. Impact: that is the current size of the resin and solvent book.",
      "Rs 1,45,782 crore (US$ 16.38 billion) by 2030. Impact: the growth to 2030 is more of the same dosing duty, not a new product.",
      "Decorative paints are more than 70% of demand. Organised players are more than about 65%. Impact: most of the volume sits with a short list of organised plants. Start there.",
    ],
    macro: [
      { text: "Decorative paints cover walls, primers, enamels and wood finishes. Industrial paints cover autos, railways, marine, power equipment and consumer durables.", source: "IBEF paints blog", href: paints, impact: "Decorative volume is wall coatings. Industrial volume is the resin duty at auto, rail and marine plants. Both need solvent and additive dosing." },
      { text: "Named organised producers include Asian Paints, Berger, Kansai Nerolac, Indigo, Birla Opus and Akzo Nobel India.", source: "IBEF paints blog", href: paints, impact: "These six are the call list. The organised share is where the resin packages sit." },
    ],
    quarter: [
      { text: "The April 2026 note does not publish a quarterly sales print.", source: "IBEF paints blog", href: paints, impact: "There is no quarter to resize the year. Hold the plan to the 2025 size and the 2030 path." },
    ],
    forecast: [
      { text: "From Rs 93,094 crore in 2025 to Rs 1,45,782 crore by 2030.", source: "IBEF paints blog", href: paints, impact: "That rise is more resin, solvent and additive dosing at the same producers. It is a larger book, spread across the decade." },
    ],
    trends: [
      { text: "Water-based and functional coatings (anti-bacterial, heat-reflective, waterproofing) are the product shift. Repainting in cities sits beside new construction.", source: "IBEF paints blog", href: paints, impact: "Water-based lines change the fluid. Functional coatings add more additive feeds on the same plants. City repaint keeps those plants running between new-build cycles." },
      { text: "Housing schemes named as demand: Pradhan Mantri Awas Yojana and Smart Cities.", source: "IBEF paints blog", href: paints, impact: "Housing programmes keep decorative volume up. The pump call is still the paint plant, where the coating is made." },
    ],
    news: [
      { text: "The 1 April 2026 blog is IBEF’s current structure note. Older Akzo Nobel and Berger items on IBEF are from 2023 and 2017 and are not used as the market size.", source: "IBEF paints blog", href: paints, impact: "Use the April 2026 size only. Older company items would misstate today’s demand." },
    ],
    policies: [
      { text: "Demand policy cited is housing and city programmes, plus a shift to coatings that meet environmental norms. No paints PLI is stated.", source: "IBEF paints blog", href: paints, impact: "There is no paints incentive to wait for. Demand follows housing and the shift to compliant coatings." },
    ],
    projects: [
      { text: "No named paint-plant capex list. The opportunity IBEF describes is housing, infrastructure repaint, and industrial coatings for autos and railways.", source: "IBEF paints blog", href: paints, impact: "With no plant list, work the six named producers. The Mysuru resin package in the feed is the live project beside this market." },
    ],
    takeaways: [
      "Impact: growth from Rs 93,094 crore to Rs 1,45,782 crore by 2030 is more resin, solvent and additive dosing at organised paint plants.",
      "What to do with it: call Asian Paints, Berger, Kansai Nerolac, Indigo, Birla Opus and Akzo Nobel. There is no quarter and no plant-by-plant list.",
    ],
    references: [{ title: "IBEF paints industry blog", href: paints }],
  },
  {
    id: "petrochemicals",
    name: "Petrochemicals",
    summary: "India uses 25–30 MMT of petrochemicals a year, and Rs 3,28,227 crore of capex is aimed at 2030. Impact: that capex is process pumps and chemical injection inside the three PCPIRs, which already hold Rs 3.4 lakh crore and more than 2,200 units. A fuel-consumption quarter is not this volume.",
    highlights: [
      "India uses 25–30 MMT of petrochemicals a year. Impact: that annual use is continuous transfer and injection duty, already in place.",
      "Rs 3,28,227 crore (US$ 37 billion) capex aimed at 2030. Impact: the new units in that envelope are the project book through 2030.",
      "Three PCPIRs have taken Rs 3.4 lakh crore. Impact: Dahej, Visakhapatnam–Kakinada and Paradeep are the places to call.",
    ],
    macro: [
      { text: "Annual petrochemical consumption is 25–30 MMT. IBEF says India could supply as much as one-third of global capacity additions by 2030.", source: "IBEF oil and gas", href: oil, impact: "A share of global additions means new plants, and each new plant is a process-pump package. The 25–30 MMT is the base already running." },
      { text: "Operational PCPIRs at Dahej, Visakhapatnam–Kakinada and Paradeep: Rs 3.4 lakh crore (US$ 40.54 billion), about 3.7 lakh jobs, more than 2,200 units.", source: "IBEF, citing PIB", href: pcp, impact: "More than 2,200 units are the installed account base. New capex adds packages on top of plants that already pump." },
    ],
    quarter: [
      { text: "IBEF does not print a standalone petrochemical production quarter. The nearest quarterly energy print is petroleum-product consumption of 58.52 MMT in Q1 FY27, which is fuels, not petrochemical resins.", source: "IBEF oil and gas", href: oil, impact: "Leave 58.52 MMT on the oil page. It does not change petrochemical pump demand." },
    ],
    forecast: [
      { text: "Capex of Rs 3,28,227 crore (US$ 37 billion) by 2030. Chemicals and petrochemicals demand is expected to approach US$ 1 trillion by 2040.", source: "IBEF oil and gas", href: oil, impact: "Book the Rs 3,28,227 crore through 2030. The 2040 trillion-dollar line is too far for this year’s list." },
    ],
    trends: [
      { text: "Integration of refineries into petrochemicals is the stated strategy, alongside packaging, construction, auto and textile demand.", source: "IBEF oil and gas", href: oil, impact: "Refinery-to-petchem integration puts the new pumps on existing refinery sites. Packaging, construction, auto and textiles are why those units get built." },
    ],
    news: [
      { text: "6 August 2026: Department of Chemicals and Petrochemicals review of the 12-year build-out, including 37 quality control orders and 10 plastic parks.", source: "IBEF, citing PIB", href: pcp, impact: "Quality orders tighten dosing. Ten plastic parks are resin-handling sites on top of the PCPIR units." },
    ],
    policies: [
      { text: "PCPIR policy, quality control orders, and plastic parks. FDI comparison on the same note: Rs 1,04,895 crore during 2014–2026 versus Rs 45,240 crore during 2004–2014.", source: "IBEF, citing PIB", href: pcp, impact: "The larger recent FDI is capacity already committed. The demand is equipment on those investments, which the policy is still pulling in." },
    ],
    projects: [
      { text: "Paradeep, Dahej and Visakhapatnam–Kakinada PCPIRs are the named investment regions.", source: "IBEF, citing PIB", href: pcp, impact: "Those three regions are the territory. Paradeep lines up with the Paradip polypropylene project in the feed." },
      { text: "The US$ 37 billion petrochemical capex programme to 2030 is the national project envelope. IBEF does not split it plant by plant on the oil and gas page.", source: "IBEF oil and gas", href: oil, impact: "The envelope is real and the plant split is missing. Work the named PCPIR units and the feed projects until a plant list is published." },
    ],
    takeaways: [
      "Impact: Rs 3,28,227 crore of capex by 2030, on top of 2,200 units already in three PCPIRs, is the process-pump and chemical-injection book.",
      "What to do with it: call Dahej, Visakhapatnam–Kakinada and Paradeep. Keep the fuel quarter off this page.",
    ],
    references: [
      { title: "IBEF oil and gas", href: oil },
      { title: "IBEF chemicals and petrochemicals growth note", href: pcp },
    ],
  },
  {
    id: "pharma-biopharma",
    name: "Pharmaceutical (Biopharma)",
    summary: "The market steps from US$ 57.60 billion in 2025 to US$ 60.30 billion in 2026, with growth of 7–9% that year. Impact: that step is more solvent, buffer and hygienic transfer at API and biopharma plants. The US$ 130 billion mark is 2030, so it stays off this year’s list. The Hyderabad API block in the feed is the live account.",
    highlights: [
      "US$ 57.60 billion in 2025, US$ 60.30 billion expected in 2026, US$ 130 billion by 2030. Impact: use the 2026 step for this year. Keep US$ 130 billion as the 2030 mark.",
      "Exports passed US$ 31 billion in FY26. Impact: export plants are running, so the duty is repeat process transfer.",
      "Biopharma SHAKTI: Rs 10,000 crore over five years. Impact: the outlay builds institutes and trial sites. The pump opening is the API and biopharma plants those programmes pull in.",
    ],
    macro: [
      { text: "Third-largest producer by volume and the largest generic supplier. Formulations and biologicals were Rs 1,96,401 crore, about 75% of pharma exports.", source: "IBEF pharmaceuticals", href: pharma, impact: "Volume leadership means a large installed base of process fluids. Formulations are a smaller pump duty than the API and biological plants behind them." },
      { text: "Bioeconomy was US$ 140 billion in February 2025, from US$ 10 billion in 2014, with a further path toward US$ 250 billion.", source: "IBEF pharmaceuticals", href: pharma, impact: "The bioeconomy path is the long case for hygienic lobe pumps. It is wider than the 2026 pharma step." },
      { text: "FY25 turnover, led by cardiac, gastrointestinal and anti-diabetic drugs, was Rs 2,25,000 crore (US$ 26.26 billion).", source: "IBEF pharmaceuticals", href: pharma, impact: "Those therapy areas keep formulation plants busy. The pump call remains the process-fluid side of the plants that supply them." },
    ],
    quarter: [
      { text: "Industry growth was 8.70% in August 2025, with volumes up 1.20%. Q1 2025 deal flow was 71 pharma and healthcare transactions worth Rs 22,279 crore (US$ 2.60 billion). A full production quarter is not published.", source: "IBEF pharmaceuticals", href: pharma, impact: "Growth is published and a production quarter is not. Use the 7–9% 2026 band, and treat the deal flow as plants changing hands, which is when packages get respecified." },
    ],
    forecast: [
      { text: "US$ 60.30 billion in 2026 and US$ 130 billion by 2030. The page also says expansion of 7–9% in 2026.", source: "IBEF pharmaceuticals", href: pharma, impact: "7–9% in 2026 is the demand to plan. US$ 130 billion is the 2030 ceiling." },
      { text: "CRDMO activity is set to double to Rs 1,21,282 crore (US$ 14 billion) by 2028.", source: "IBEF pharmaceuticals", href: pharma, impact: "A doubled contract-manufacturing book by 2028 is more solvent and buffer transfer at CRDMO sites." },
    ],
    trends: [
      { text: "Shift from generics toward biosimilars and GLP-1 therapies. Sun Pharma is described as focusing on specialty and chronic therapies.", source: "IBEF pharmaceuticals", href: pharma, impact: "Biosimilars and GLP-1 add hygienic, low-shear duty on top of the generic base. Sun Pharma’s specialty focus is a named account for that shift." },
      { text: "June 2026: Sun Pharma moved to commercialise Utreglutide, a once-weekly GLP-1 candidate.", source: "IBEF pharmaceuticals", href: pharma, impact: "A candidate moving to commercial scale is a process-fluid package at that company, timed to this year." },
    ],
    news: [
      { text: "August 2026: Cipla announced a Rs 200 crore expansion in Bengaluru.", source: "IBEF pharmaceuticals", href: pharma, impact: "Rs 200 crore in Bengaluru is a named expansion. That is a direct call for process pumps on the new capacity." },
      { text: "As of June 2026, the pharmaceuticals PLI (biopharmaceuticals, complex generics and other high-value drugs) had Rs 46,744 crore of actual investment and Rs 4.03 lakh crore of cumulative sales.", source: "IBEF, citing PIB", href: pli, impact: "Rs 46,744 crore already invested means plants are up. The sales figure shows they are producing, so the duty is operating transfer plus whatever is still being commissioned." },
    ],
    policies: [
      { text: "Biopharma SHAKTI, announced 2 February 2026, outlay Rs 10,000 crore: three new NIPERs, upgrades to seven institutes, and over 1,000 clinical-trial sites.", source: "IBEF Union Budget 2026-27", href: budget, impact: "Institutes and trial sites are the programme. The pump demand follows the manufacturing those sites are meant to feed." },
      { text: "API push of Rs 60,000 crore announced 5 December 2025. Bulk-drug PLI outlay Rs 6,940 crore. PRIP funding Rs 720.97 crore for NIPER centres of excellence.", source: "IBEF pharmaceuticals", href: pharma, impact: "The API push is the solvent and buffer book. Rs 60,000 crore is the envelope for those plants." },
      { text: "National Biopharma Mission: Rs 2,142 crore, co-funded by the World Bank, over 101 projects.", source: "IBEF pharmaceuticals", href: pharma, impact: "101 projects are early-stage. They become pump demand when they reach a plant, which is later than the PLI units already commissioned." },
    ],
    projects: [
      { text: "Biopharma SHAKTI institute and trial-site build, FY26 onward.", source: "IBEF Union Budget 2026-27", href: budget, impact: "The build started in FY26. Track which of those sites become manufacturing, and keep the Hyderabad API enquiry on the list now." },
      { text: "PLI bulk-drug plants: 39 projects covering 28 APIs and KSMs commissioned as of June 2026.", source: "IBEF, citing PIB", href: pli, impact: "39 commissioned projects are operating plants. That is solvent, buffer and transfer duty already in the field." },
      { text: "Haryana Pharmaceutical and Medical Devices Manufacturing Policy 2026 targets over Rs 10,000 crore of investment.", source: "IBEF pharmaceuticals", href: pharma, impact: "Haryana is a new cluster target above Rs 10,000 crore. Add it beside Bengaluru and Hyderabad." },
    ],
    takeaways: [
      "Impact: 7–9% growth in 2026, on a market moving to US$ 60.30 billion, is more solvent, buffer and hygienic transfer at API and biopharma plants.",
      "What to do with it: call the 39 commissioned PLI plants, Cipla’s Bengaluru expansion, Sun Pharma’s GLP-1 scale-up, and the Hyderabad API block in the feed.",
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
    summary: "No bitumen market size is published. NHAI built 5,313 km in FY26, and the 2026–27 highways allocation is Rs 3,09,875 crore. Impact: the binder still has to move, so the duty is jacketed transfer at terminals and the new bio-bitumen process. The Paradip bitumen enquiry in the feed is the live account. A tonne-market number would be invented, so it stays off the page.",
    highlights: [
      "Commercial bio-bitumen production reported in January 2026. Impact: a new process fluid is in commercial production, which is a handling package beside fossil bitumen.",
      "Import substitution of bitumen is an explicit highways talking point. Impact: more binder is meant to be made and stored in India, which is more terminal transfer.",
      "NHAI built 5,313 km of national highways in FY26. Impact: that build is the demand behind hot-bitumen pumping. It came in above the 4,640 km target.",
    ],
    macro: [
      { text: "IBEF has no tonne or rupee market size for bitumen or asphalt.", source: "IBEF bio-bitumen news", href: biobitumen, impact: "Size the opportunity from highway kilometres and the named enquiry. A market-size quote would be made up." },
      { text: "The national highway network was 1,46,572 km in March 2026. NHAI capital expenditure was Rs 2,44,362 crore (US$ 27.65 billion) in FY26.", source: "IBEF roads", href: roads, impact: "Rs 2,44,362 crore of highway spend is the binder demand already spent. The network length is the stock of road that also gets resurfaced." },
    ],
    quarter: [
      { text: "No quarterly bitumen offtake is published. FY26 is the latest full highways construction year: 5,313 km, 15% above a 4,640 km target, and slightly below FY25.", source: "IBEF roads", href: roads, impact: "The year still beat its target, so binder demand held. There is no quarter of offtake to trade inside the year." },
    ],
    forecast: [
      { text: "MoRTH allocation for 2026–27 is Rs 3,09,875 crore (US$ 32.83 billion), 8% above the FY26 revised estimate. A 13,400 km PPP pipeline is valued at Rs 8.30 lakh crore over three years.", source: "IBEF roads", href: roads, impact: "The FY27 budget is 8% higher, so this year’s binder movement stays large. The 13,400 km pipeline is three years of road, which is three years of asphalt transfer." },
      { text: "Private highway investment is expected to approach Rs 1 lakh crore in FY27.", source: "IBEF roads", href: roads, impact: "Private money beside the budget is more road in the same year, and more binder to move." },
    ],
    trends: [
      { text: "Bio-bitumen from agricultural and organic waste is being positioned as a commercial substitute for fossil bitumen.", source: "IBEF bio-bitumen news", href: biobitumen, impact: "A second binder enters the terminal. It needs its own feed and storage handling next to the fossil grade." },
      { text: "June 2025: the road-transport minister tied bio-bitumen to cutting bitumen imports.", source: "IBEF news", href: gadkari, impact: "Import substitution means more domestic handling. The volume shifts toward Indian terminals and bio-bitumen plants." },
    ],
    news: [
      { text: "8 January 2026: IBEF reported commercial production of bio-bitumen for road construction after performance checks.", source: "IBEF bio-bitumen news", href: biobitumen, impact: "Commercial production means the process is past a trial. The handling package can be quoted against a real output." },
    ],
    policies: [
      { text: "Bio-bitumen is linked on IBEF to green infrastructure and waste-to-wealth programmes. Highways funding is the Union Budget allocation to MoRTH.", source: "IBEF roads", href: roads, impact: "Two programmes pull the same duty: highway funds keep fossil binder moving, and the waste programme adds the bio-bitumen line." },
    ],
    projects: [
      { text: "NHAI FY26 build and the Rs 8.30 lakh crore, 13,400 km PPP pipeline are the demand projects. No bitumen terminal or refinery-asphalt unit is named.", source: "IBEF roads", href: roads, impact: "The road programme is the demand and the terminal is unnamed. Use the Paradip bitumen transfer enquiry as the named account until a terminal list exists." },
    ],
    takeaways: [
      "Impact: 5,313 km built, an 8% higher FY27 highways budget, and commercial bio-bitumen are more jacketed binder transfer. There is still no bitumen market size to quote.",
      "What to do with it: take Viking CI to the Paradip bitumen enquiry, and treat bio-bitumen as a second fluid at the same terminals.",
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
    summary: "Product use rose from 239.22 MMT in FY25 to 241.61 MMT in FY26, and Q1 FY27 already printed 58.52 MMT. Impact: consumption is still rising, so chemical injection, produced-water and pipeline additives stay in demand on upstream and pipeline assets. Refinery process pumps are on the next page. The gas-mix target of 15% by 2030 is the longer path, not this quarter.",
    highlights: [
      "Petroleum product use was 241.61 MMT in FY26. Impact: the system is moving more product than in FY25, so injection and transfer packages stay loaded.",
      "Third-largest oil consumer. Crude imports were 245.77 MMT in FY26. Impact: import terminals and the pipelines behind them are a standing duty, larger than domestic production of 27.95 MMT.",
      "Q1 FY27 product use was 58.52 MMT. Impact: the latest quarter confirms the year is still running. Use it as the operating print.",
    ],
    macro: [
      { text: "One of eight core industries. ONGC is about 70% of oil and gas output. Assam, Gujarat and Rajasthan are more than 96% of oil production.", source: "IBEF oil and gas", href: oil, impact: "ONGC is the primary upstream account. Assam, Gujarat and Rajasthan are where almost all domestic oil production, and its chemical injection, sits." },
      { text: "Product consumption rose from 239.22 MMT in FY25 to 241.61 MMT in FY26. POL consumption CAGR over the decade is 3.82%.", source: "IBEF oil and gas", href: oil, impact: "A rising year on a long 3.82% path means the duty grows slowly and does not spike. Plan replacement and add-on injection, not a one-year surge." },
      { text: "Crude imports rose 1.05% to 245.77 MMT in FY26. Domestic crude production was 27.95 MMT in FY26.", source: "IBEF oil and gas", href: oil, impact: "Import growth keeps marine terminals and cross-country lines busy. Domestic production is the smaller stream and the one with produced-water and wellsite injection." },
    ],
    quarter: [
      { text: "Q1 FY27: petroleum products 58.52 MMT, crude imports 60.48 MMT, crude production 6.85 MMT. June 2026 crude production was 2.25 MMT, 75% from PSUs.", source: "IBEF oil and gas", href: oil, impact: "All three prints moved in the quarter, so the operating book is current. PSU fields are three quarters of the June crude, which concentrates the injection call." },
      { text: "LNG imports were 8,335 MMSCM in Q1 FY27 and 34,427 MMSCM in FY26.", source: "IBEF oil and gas", href: oil, impact: "LNG volume is a terminal and send-out duty. It is separate from the CBG plants on the biogas page." },
    ],
    forecast: [
      { text: "Natural gas is targeted to rise from 6% to 15% of the energy mix by 2030. Gas use is projected at 143.08 BCM by 2040.", source: "IBEF oil and gas", href: oil, impact: "The 15% target is more gas pipelines and city-gas injection by 2030. The 2040 volume is the far mark. This year’s gas-side duty is the Rs 70,000 crore pipeline plan." },
      { text: "The government is seeking US$ 100 billion for exploration by 2030, and the industry is expected to attract US$ 25 billion in exploration and production. Planned sector investment by 2035 is Rs 30–35 lakh crore.", source: "IBEF oil and gas", href: oil, impact: "Exploration money through 2030 is new wells and more chemical injection. The 2035 investment range is the long envelope, not a project you can name today." },
    ],
    trends: [
      { text: "Ethanol blending averaged 19.05% in 2024–25 as of 31 July 2025, and 19.93% in July 2025, against a 20% target.", source: "IBEF oil and gas", href: oil, impact: "Blending is already at the target, so ethanol is a mature dosing duty at the depots. It is not a new build-out." },
      { text: "OPEC supplied 78% of crude, 59% of LPG and 38% of LNG. More than 33% of fuel outlets offered an alternate fuel as of 1 July 2026.", source: "IBEF oil and gas", href: oil, impact: "Import dependence keeps terminals loaded. Alternate fuel at a third of outlets adds a second fluid at the retail end of the same supply chain." },
    ],
    news: [
      { text: "July 2026: ONGC spudded its first deepwater well in the Mahanadi basin under Samudra Manthan.", source: "IBEF oil and gas", href: oil, impact: "A new deepwater well is a chemical-injection and produced-water prospect on ONGC’s book, beyond the onshore states." },
      { text: "As of 1 July 2026: 10,443 km of crude pipelines (153.10 MMTPA) and 24,861 km of product pipelines (155.80 MMTPA).", source: "IBEF oil and gas", href: oil, impact: "That pipeline stock is additive injection and booster duty already installed. The Rs 70,000 crore expansion adds length to it." },
    ],
    policies: [
      { text: "Oilfield (Regulation and Development) Amendment Act, 2025. OALP round 10 in February 2025 offered 25 blocks over 1,91,986 sq km.", source: "IBEF oil and gas", href: oil, impact: "Twenty-five blocks are the exploration list. Injection packages follow once a block is drilled, as the Mahanadi well shows." },
      { text: "FDI is 100% in upstream and private refining. Public-sector refining is 49% without dilution of domestic equity. SATAT had more than 130 CBG plants commissioned by 1 November 2025.", source: "IBEF oil and gas", href: oil, impact: "Open upstream FDI can bring new operators onto the injection list. The CBG count belongs on the biogas page, where the 3% mandate sets the volume." },
    ],
    projects: [
      { text: "OALP round 10 blocks. Gas pipeline expansion planned at Rs 70,000 crore.", source: "IBEF oil and gas", href: oil, impact: "The pipeline expansion is the midstream project you can name. The blocks are earlier, and they become injection demand after drilling." },
      { text: "Green hydrogen: OMCs targeting 900 KTPA by 2030, with plants at BPCL Bina, HPCL Vizag and GAIL Vijaipur.", source: "IBEF oil and gas", href: oil, impact: "Bina, Vizag and Vijaipur are named sites. Those three are the hydrogen-side calls through 2030." },
      { text: "ONGC Rs 2,00,000 crore for new energy and decarbonisation. BPCL US$ 18.16 billion over five years across oil and renewables.", source: "IBEF oil and gas", href: oil, impact: "Two named capital programmes. ONGC’s is the larger new-energy book. BPCL’s five-year spend covers both oil operations and renewables." },
    ],
    takeaways: [
      "Impact: product use is still rising, Q1 FY27 printed 58.52 MMT, and imports are larger than domestic crude. That keeps chemical injection, produced-water and pipeline additives in demand.",
      "What to do with it: call ONGC in Assam, Gujarat and Rajasthan, the pipeline expansion of Rs 70,000 crore, and the hydrogen plants at Bina, Vizag and Vijaipur. Keep refinery process pumps on the refining page.",
    ],
    references: [{ title: "IBEF oil and gas", href: oil }],
  },
  {
    id: "refining",
    name: "Refining",
    summary: "Capacity was 258.12 MMTPA in FY25, on a path to about 310 MMTPA by 2030. Exports were 61.43 MMT in FY26 and 11.09 MMT in Q1 FY27. Impact: refineries are running and still adding capacity, so chemical injection, cooling-water dosing and process transfer grow with that path. The Paradip polypropylene unit in the feed is the petchem add-on on a refinery site.",
    highlights: [
      "Refining capacity 258.12 MMTPA in FY25, second-largest refiner in Asia. Impact: the base is already large. Most of the duty is on refineries that are operating today.",
      "Path to about 310 MMTPA by 2030, and 400–450 MMTPA later. Impact: the step to about 310 MMTPA by 2030 is the capacity to plan. The later band is beyond this book.",
      "Product exports 61.43 MMT in FY26. Impact: exports rose 3.97%, so the units are loading out, not idle.",
    ],
    macro: [
      { text: "Capacity rose from 251 MMTPA in FY24 to 258.12 MMTPA in FY25. Jamnagar is described as the world’s largest refinery. IOCL is called Asia’s second-largest refiner at 76.10 MMT, and is also listed as operating 11 of 23 refineries with 70.30 MTPA combined.", source: "IBEF oil and gas", href: oil, impact: "Jamnagar and IOCL’s 11 refineries are the core account list. The year added capacity, so new units are already inside that list." },
    ],
    quarter: [
      { text: "Product exports were 11.09 MMT in Q1 FY27, after 61.43 MMT in FY26 (up 3.97%), led by diesel, motor spirit and ATF. A quarterly capacity figure is not published.", source: "IBEF oil and gas", href: oil, impact: "The quarter shows the refineries are exporting. There is no new capacity figure inside the quarter, so keep 258.12 MMTPA as the base and 310 MMTPA as the path." },
    ],
    forecast: [
      { text: "About 310 MMTPA by 2030, with a longer path to 400–450 MMTPA. Diesel demand is expected to double to 163 MT by 2029–30.", source: "IBEF oil and gas", href: oil, impact: "Diesel doubling by 2029–30, with capacity toward 310 MMTPA, is more rundown, injection and cooling-water duty on the diesel units." },
    ],
    trends: [
      { text: "Refiners are adding petrochemicals and alternate fuels at retail outlets. Green-hydrogen plants are already named at Bina, Vizag and Vijaipur.", source: "IBEF oil and gas", href: oil, impact: "Petchem units on the refinery fence add process pumps. Bina, Vizag and Vijaipur add a hydrogen-side package at named sites." },
    ],
    news: [
      { text: "April 2025: Saudi Aramco was reported in talks with BPCL and ONGC on two 9 MTPA refineries valued at Rs 18,000 crore (US$ 2.09 billion).", source: "IBEF oil and gas", href: oil, impact: "Two proposed refineries are a future package only if the talks become a project. Keep them behind the refineries already running." },
    ],
    policies: [
      { text: "49% FDI cap for public-sector refining projects without equity dilution. 100% FDI in private-sector refining.", source: "IBEF oil and gas", href: oil, impact: "Private refining can take a full foreign partner, which is how a new private unit gets financed. Public-sector units stay under the 49% cap, so their expansions are the domestic refiners’ own projects." },
    ],
    projects: [
      { text: "Capacity climb from 258.12 MMTPA toward 310 MMTPA by 2030.", source: "IBEF oil and gas", href: oil, impact: "That climb is the volume of new and debottlenecked units to equip with injection and transfer by 2030." },
      { text: "Two proposed 9 MTPA refineries in the Aramco–BPCL–ONGC discussions.", source: "IBEF oil and gas", href: oil, impact: "Each 9 MTPA unit would be a full process-pump set if it is approved. Until then it is a watch item." },
      { text: "The Rs 3,28,227 crore petrochemical capex sits on the refinery system.", source: "IBEF oil and gas", href: oil, impact: "That capex lands on refinery sites as petchem units. It is the same Rs 3,28,227 crore as the petrochemicals page, seen from the refinery gate." },
    ],
    takeaways: [
      "Impact: a base of 258.12 MMTPA, exports still rising, and a path to about 310 MMTPA by 2030 is more chemical injection, cooling-water dosing and process transfer.",
      "What to do with it: work IOCL’s refineries and Jamnagar first, and the Paradip polypropylene add-on. Hold the two proposed 9 MTPA units until they leave the talking stage.",
    ],
    references: [{ title: "IBEF oil and gas", href: oil }],
  },
];

export const upcomingBriefs: MarketBrief[] = [
  {
    id: "semiconductor",
    name: "Semiconductor",
    summary: "The 2026 market on the EY–IESA note is nearly Rs 5.94 lakh crore. Five units were in production by 18 September 2026, inside 12 approved projects of about Rs 1.64 lakh crore. Impact: the pump duty is ultrapure chemicals, slurries and process water at those fabs and packaging plants. Use the rupee figures where two pages disagree on the dollar conversion. The Dholera project in the feed sits in this build.",
    highlights: [
      "About US$ 64 billion in 2026, on the EY–IESA note carried by IBEF. Impact: keep the rupee twin, nearly Rs 5.94 lakh crore. The dollar line is the conversion, not a second market.",
      "Five units in production by 18 September 2026. Impact: five plants are already taking process chemicals and slurries. That duty is live.",
      "Twelve approved projects, about Rs 1.64 lakh crore. Impact: the other units in that twelve are the build still to equip. Six states is the territory.",
    ],
    macro: [
      { text: "EY–IESA, via IBEF on 21 September 2026: nearly Rs 5.94 lakh crore (US$ 64 billion) in 2026. Consumer electronics about 30%, automotive 16%, industrial 15%.", source: "IBEF, EY–IESA", href: chips, impact: "Those end-use shares say where the chips go. The pump call is the plant that makes them, and the shares do not add to 100, so they are not a full split of demand." },
      { text: "Imports rose from Rs 0.38 lakh crore (US$ 5.70 billion) in FY17 to Rs 2.62 lakh crore (US$ 30.30 billion) in FY25.", source: "IBEF, EY–IESA", href: chips, impact: "Import growth is why the fabs are being built. Each fab that replaces an import is a process-chemical account." },
      { text: "India has about 20% of the world’s chip-design engineers, on the same note.", source: "IBEF, EY–IESA", href: chips, impact: "Design engineers do not buy pumps. The demand starts when a design reaches a fab or a packaging plant." },
    ],
    quarter: [
      { text: "IBEF does not publish a quarterly semiconductor sales series. FY25 imports are the latest full-year trade print.", source: "IBEF, EY–IESA", href: chips, impact: "There is no sales quarter. Use the September 2026 count of five units in production as the operating update." },
    ],
    forecast: [
      { text: "EY–IESA path: Rs 18.57 lakh crore (US$ 200 billion) by 2035, more than threefold from 2026.", source: "IBEF, EY–IESA", href: chips, impact: "2035 is the long ceiling. It says the build continues. It does not name this year’s package." },
      { text: "A separate IBEF blog, citing IESA, puts the 2030 market at Rs 8.95 lakh crore (US$ 103.40 billion). That is a different forecast from the 2035 EY figure.", source: "IBEF semiconductor blog", href: semiBlog, impact: "Keep the two forecasts apart. Rs 8.95 lakh crore is the 2030 mark. Rs 18.57 lakh crore is 2035. Using one dollar line for both would mix them." },
    ],
    trends: [
      { text: "The build is moving from fabs alone to equipment, materials, advanced packaging and chip-to-system work.", source: "IBEF semiconductor blog", href: semiBlog, impact: "Materials and packaging are where slurries and ultrapure chemicals are used. The pump book widens as the build leaves the fab shell." },
      { text: "Design Linked Incentive: 24 design projects. The blog also reports one lakh engineers from over 500 companies under ChipIN, and more than 300 chip designs.", source: "IBEF semiconductor blog", href: semiBlog, impact: "Design projects become pump demand only after they are taped out into a plant. They are the pipeline behind the fabs, not a current fluid order." },
    ],
    news: [
      { text: "18 September 2026: MeitY secretary said five semiconductor units are built and in production.", source: "IBEF news", href: fiveUnits, impact: "Five producing units need process chemicals now. That is the operating call." },
      { text: "1 July 2026: 12 projects approved, one silicon fab, two compound fabs and nine packaging units, investment about Rs 1.64 lakh crore. Two projects had been inaugurated, with CG Semi expected on 4 July 2026.", source: "IBEF news", href: ism, impact: "Nine of the twelve are packaging units, which is slurry and chemical duty in more places than the single silicon fab. CG Semi was the next start after the two already inaugurated." },
      { text: "Lam Research: about Rs 10,000 crore for a silicon-components plant. Tata assembly and test at Jagiroad: Rs 27,000 crore.", source: "IBEF semiconductor blog", href: semiBlog, impact: "Jagiroad at Rs 27,000 crore and the Lam components plant are two named sites. Jagiroad is assembly and test, so the fluid duty is packaging chemicals, and the state has priced water at Rs 5 per cubic metre." },
    ],
    policies: [
      { text: "Semicon India, December 2021: Rs 76,000 crore. About Rs 65,000 crore committed to approved projects, on the November blog.", source: "IBEF semiconductor blog", href: semiBlog, impact: "Most of the first programme is already committed. The remaining headroom is small beside the Rs 1.64 lakh crore of projects." },
      { text: "1 July 2026: Expenditure Finance Committee cleared ISM 2.0 at Rs 1.25 lakh crore (US$ 13.21 billion), then still awaiting Cabinet. The 23 November 2026 blog says Programme 2.0 was approved in July at Rs 1.28 lakh crore (US$ 13.56 billion) across design, equipment, fabrication, packaging, R&D and talent.", source: "IBEF news and blog", href: semiBlog, impact: "Use the rupee. The two pages print Rs 1.25 lakh crore and Rs 1.28 lakh crore for the same programme. Either way, the second programme extends equipment, fabs and packaging, which extends the chemical and slurry book past the first twelve projects." },
    ],
    projects: [
      { text: "Twelve semiconductor and display projects in six states, Rs 1.64 lakh crore. The blog’s dollar line is US$ 17.45 billion. The July news used US$ 17.33 billion for the same rupee amount.", source: "IBEF semiconductor blog", href: semiBlog, impact: "Quote Rs 1.64 lakh crore. The two dollar lines are conversions of that same rupee sum. Six states is the map." },
      { text: "SiCSem commercial silicon-carbide fab, supported by Odisha’s extra capital subsidy.", source: "IBEF semiconductor blog", href: semiBlog, impact: "Odisha has put extra capital behind a silicon-carbide fab. That is a compound-fab process-chemical call, separate from the silicon fab." },
      { text: "Tata Jagiroad ATMP, Rs 27,000 crore, with water at Rs 5 per cubic metre and a 50% power subsidy for 10 years.", source: "IBEF semiconductor blog", href: semiBlog, impact: "Cheap water and a power subsidy make Jagiroad a plant that will run wet processes. The pump duty is the assembly-and-test chemical loop on a Rs 27,000 crore site." },
    ],
    takeaways: [
      "Impact: five units are already in production and twelve projects worth about Rs 1.64 lakh crore are approved. The demand is ultrapure chemicals, slurries and process water at the fabs and the packaging plants.",
      "What to do with it: call the five producing units first, then Jagiroad, the Lam components plant and SiCSem. Keep the rupee when the dollar lines disagree, and leave design-only projects off the pump list until they reach a plant.",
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
    summary: "City-gas companies must blend CBG into transport CNG and domestic PNG. In FY 2025-26 they sold 12,033 MMSCM of that gas and 111.48 MMSCM of CBG, a 0.92% blend against a 1% rule. The rule moves to 3% in FY 2026-27. PNGRB projects that step at 1.03 MMSCMD, about 376 MMSCM a year and about 3.4 times the CBG just sold. Impact: treat that gap as this year’s demand. Many plants are at 20–60% of rated capacity, so the volume comes from those plants running harder and from new plants. That is slurry, press-mud and digestate pumping.",
    highlights: [
      "FY 2025-26 CBG sales were 111.48 MMSCM, a 0.92% blend against a 1% rule, from 207 functional plants. Impact: the first year of the mandate was missed, so a rule on paper did not fill the order book.",
      "FY 2026-27 blending is 3% of transport CNG and domestic PNG, projected at 1.03 MMSCMD. Impact: about 3.4 times FY26 CBG sales. Use the gap for plant and city-gas calls this year.",
      "The producer price is Rs 2,110 per MMBtu, against about Rs 1,478 earlier. Impact: the premium makes plants financeable, while pooling keeps the retail jump small enough for distributors to take the gas under the mandate.",
    ],
    macro: [
      {
        text: "In FY 2025-26, transport CNG plus domestic PNG sales were 12,033 MMSCM. CBG sales were 111.48 MMSCM. Blending achieved was 0.92%. Functional plants were 207.",
        source: "PNGRB CBG cell, FY 2025-26",
        href: pngrbFy26,
        impact: "The addressable gas base for the mandate is 12,033 MMSCM, not all natural gas. CBG covered less than 1% of it. The demand impact of the next step is measured off 111.48 MMSCM, not off the whole gas market.",
      },
      {
        text: "An August 2025 PNGRB note counted about 160 operative plants with 1.36 MMSCMD of rated capacity, and said many plants were producing at 20% to 60% of installed capacity because feedstock, seasonality, technical issues and offtake logistics were uneven.",
        source: "PNGRB, 26 Aug 2025",
        href: pngrbPlants,
        impact: "Do not multiply 207 plants by nameplate. The near-term volume is the unused 40–80% inside plants that already exist, plus plants still being built. That unused share is slurry and feedstock pumping, if the yard has material.",
      },
      {
        text: "The producer price linked to 85% of the CNG retail price was about Rs 1,478 per MMBtu. GOBARdhan fixes it at Rs 2,110 per MMBtu. Government support of Rs 10 per kg, about Rs 215 per MMBtu, leaves about Rs 1,895 per MMBtu to be recovered across a domestic gas pool PIB describes as 2.5 to 3 times the earlier base.",
        source: "PIB, 29 Aug 2026",
        href: pibPrice,
        impact: "CBG is at a premium to the old producer price, about 43% before support and about 28% after it. Distributors are not choosing it on price. The mandate makes them buy, and the pool keeps the retail effect small. The demand impact is bankable new plants, not a voluntary CGD buying spree.",
      },
    ],
    quarter: [
      {
        text: "No national CBG production quarter is published. The latest full year is the PNGRB FY 2025-26 sales print of 111.48 MMSCM. The Q1 FY27 figure of 16,600 MMSCM is natural gas, not biogas.",
        source: "PNGRB CBG cell, FY 2025-26",
        href: pngrbFy26,
        impact: "There is no next-quarter CBG forecast to book. The demand number to use until a quarter is published is the FY27 step to 1.03 MMSCMD, set against 111.48 MMSCM already sold.",
      },
    ],
    forecast: [
      {
        text: "The blending obligation is 1% in FY 2025-26, 3% in FY 2026-27, 4% in FY 2027-28 and 5% from FY 2028-29, on transport CNG and domestic PNG. PNGRB projects 1.03 MMSCMD at 3%, 1.54 MMSCMD at 4% and 2.07 MMSCMD at 5%.",
        source: "MoPNG office memorandum, 27 Feb 2024; PNGRB",
        href: cboOm,
        impact: "1.03 MMSCMD is about 376 MMSCM a year, about 3.4 times the 111.48 MMSCM sold in FY 2025-26. What to do with the 3% rule: put that multiple on this year’s account plan. The 4% and 5% steps are later years, not the order in front of you.",
      },
      {
        text: "GOBARdhan aims to lift domestic CBG production nearly ten-fold over FY27–FY36, toward around 5 MMSCMD. Reliance plans about 100 plants by 2030 after 45 already operating, with 10 more by March 2027.",
        source: "PIB, 1 Oct 2026; IBEF on Reliance",
        href: pibGobar,
        impact: "The ten-fold path is the long book. It does not replace the FY27 gap. Reliance’s next 10 plants by March 2027 are a named slice of that gap and a direct plant list.",
      },
    ],
    trends: [
      {
        text: "Named feedstocks are crop residue, cattle dung, municipal organic waste and press mud. MoPNG has listed feedstock assurance as one of the constraints the scheme is there to close, with capital support for aggregation and a fund for district feedstock mapping.",
        source: "PIB, 1 Oct 2026",
        href: pibGobar,
        impact: "Biogas grows on raw material. If the yard is empty, the 3% rule does not become gas. Demand shows up at plants that have secured dung, press mud or municipal waste, and it stays weak where feedstock is only a harvest window.",
      },
      {
        text: "Ethanol blending was 19.93% in July 2025 against a 20% target. CBG blending was 0.92% in FY 2025-26 against a path that reaches 5% only in FY 2028-29.",
        source: "IBEF oil and gas; PNGRB",
        href: oil,
        impact: "The policy tool matches ethanol. The stage does not. Ethanol is at its target. CBG has not held its first 1% year. Plan for a build-out of plants and feedstock handling, not for a mature blend market.",
      },
    ],
    news: [
      {
        text: "6 August 2026: Cabinet approved GOBARdhan at Rs 23,731 crore for FY 2026-27 to FY 2035-36. The launch on 1 October 2026 restated the 3%, 4% and 5% procurement obligation on city-gas entities.",
        source: "PIB, 1 Oct 2026",
        href: pibGobar,
        impact: "The offtake obligation sits on the distributor. Willingness is a compliance duty. FY26 still closed at 0.92% against 1%, so compliance is incomplete and the FY27 tripling is not automatic.",
      },
      {
        text: "18 November 2026: Reliance investment of about Rs 15,000 crore for the 100-plant plan.",
        source: "IBEF news",
        href: rilCbg,
        impact: "One existing player has already published a plant count. Those sites are the calls. The national 3% gap is larger than any one developer.",
      },
      {
        text: "IGL was asked for at least 10 CBG units. Narela was expected in October 2025 at four tonnes a day. That date has passed, and no commissioning update is posted.",
        source: "IBEF news, 25 Aug 2025",
        href: igl,
        impact: "A named distributor can miss a date. Track commissioning before counting the plant as running demand.",
      },
    ],
    policies: [
      {
        text: "City-gas entities must procure CBG equal to the blending schedule. Until networks are fully in place, CBG sold without mixing into natural gas still counts toward the obligation.",
        source: "MoPNG office memorandum, 27 Feb 2024",
        href: cboOm,
        impact: "Cascade sales count, not only pipeline injection. A plant that cannot connect can still create offtake, and it still needs transfer pumps. Do not wait for a grid connection before calling.",
      },
      {
        text: "Capital assistance is up to Rs 2 crore per tonne per day, including feedstock aggregation and manure equipment. Pipeline support is up to 80% for cluster links and up to 50% for a standalone link into a city-gas network.",
        source: "PIB, 1 Oct 2026",
        href: pibGobar,
        impact: "The subsidy is aimed at the two constraints that held FY26 to 0.92%: feedstock and evacuation. Where those grants are drawn, plant runtime and new connections are the demand.",
      },
    ],
    projects: [
      {
        text: "GOBARdhan, FY27 to FY36, Rs 23,731 crore, with plants mapped to city-gas areas.",
        source: "PIB, 1 Oct 2026",
        href: pibGobar,
        impact: "The map from plant to a city-gas area is the account list. A plant without a mapped buyer is a weaker call than one already tied to a distributor’s 3% book.",
      },
      {
        text: "Reliance: 45 operating plants, 10 more by March 2027, about 100 by 2030.",
        source: "IBEF news",
        href: rilCbg,
        impact: "Forty-five plants already running, many of them likely inside the 20–60% band, are a runtime opportunity. The next 10 are a construction opportunity before March 2027.",
      },
      {
        text: "IGL minimum of 10 CBG units, including Narela.",
        source: "IBEF news",
        href: igl,
        impact: "Ten units at one distributor is a concentrated call. Confirm which of the ten have feedstock and a start date before treating all ten as live demand.",
      },
    ],
    comments: [
      {
        question: "Will biogas grow on raw material?",
        answer: "Yes. CBG is crop residue, cattle dung, municipal organic waste and press mud, compressed. There is no volume without that material at the plant.",
        comment: "MoPNG lists feedstock assurance as a constraint the scheme is built to close. The money for aggregation and district mapping is there because the material is not already secured.",
        impact: "The 3% rule does not create gas. Pump demand follows plants that have a feedstock yard and are lifting throughput. An empty yard is not an order.",
        source: "PIB, 1 Oct 2026",
        href: pibGobar,
      },
      {
        question: "Who is already in, and do they run full or seasonal?",
        answer: "PNGRB counts 207 functional plants in FY 2025-26. Reliance has 45 operating. IGL was asked for at least 10. In August 2025 PNGRB said many plants were at 20% to 60% of rated capacity. That note is not a census of the later 207.",
        comment: "Press mud follows the sugar crush. Crop residue arrives in a short harvest. Dung and municipal waste are steadier. No government note publishes one utilization figure for every plant.",
        impact: "Size the near term off unused capacity, not off nameplate. Seasonal feed means storage and a second feedstock, which is more handling equipment, not a national six-month shutdown.",
        source: "PNGRB, 26 Aug 2025 and FY 2025-26 report",
        href: pngrbPlants,
      },
      {
        question: "Is CBG at a premium, and will distributors buy it?",
        answer: "Yes, it is at a premium to the old producer price: Rs 2,110 per MMBtu against about Rs 1,478. After Rs 215 per MMBtu of government support, about Rs 1,895 goes into a wider gas pool. Distributors buy because the obligation is on them, not because the molecule is cheaper.",
        comment: "PIB says the retail effect is negligible because the cost is spread across a pool 2.5 to 3 times larger. FY 2025-26 still finished at 0.92% against a 1% rule.",
        impact: "The premium is what gets plants financed. The mandate is what gets the gas bought. The miss against 1% means a distributor will not automatically lift 3% on day one. Call the plants whose gas cannot yet move.",
        source: "PIB, 29 Aug 2026",
        href: pibPrice,
      },
      {
        question: "What is the 3% mix with PNG, and what do you do with it?",
        answer: "In FY 2026-27 the obligation is 3% of transport CNG plus domestic PNG. It is not 3% of all natural gas, and it is not domestic PNG alone. PNGRB projects that year at 1.03 MMSCMD. The schedule then goes to 4% and, from FY 2028-29, 5%.",
        comment: "The FY 2025-26 base under that rule was 12,033 MMSCM. Putting 3% on total gas consumption overstates the market.",
        impact: "1.03 MMSCMD is about 376 MMSCM a year, about 3.4 times the 111.48 MMSCM of CBG sold last year. Use that multiple as the FY27 demand gap and as the reason to add plant calls now. Leave 4% and 5% as the later path.",
        source: "MoPNG, 27 Feb 2024; PNGRB FY 2025-26",
        href: pngrbFy26,
      },
      {
        question: "Is feedstock available?",
        answer: "It is available unevenly. The named streams are agricultural residue, cattle dung, municipal organic waste and press mud. The scheme pays for aggregation because assurance is the open issue. These notes do not print a national surplus tonnage.",
        comment: "PNGRB ties the 20–60% utilization band to inconsistent and seasonal biomass. A district can be long on press mud and short on straw in the same year.",
        impact: "Short feedstock caps how much of the 3% the existing plants can deliver. Orders concentrate where supply is contracted. They do not spread evenly across all 207 plants.",
        source: "PNGRB, 26 Aug 2025",
        href: pngrbPlants,
      },
      {
        question: "Will the CBG journey look like ethanol?",
        answer: "The tool is the same: a rising blend rule, an administered price and a designated buyer. The position is not. Ethanol was already at 19.93% in July 2025 against a 20% target. CBG was at 0.92% against a ceiling of 5% in FY 2028-29.",
        comment: "Ethanol is a liquid in petrol. CBG is a gas in transport CNG and domestic PNG. One market is at its target. The other has not cleared its first mandatory year.",
        impact: "Do not forecast CBG off today’s ethanol market. The comparable moment is the early mandate, when capacity had to be built. Pump demand follows that build and the lift off 20–60% utilization.",
        source: "IBEF oil and gas; PNGRB",
        href: oil,
      },
    ],
    takeaways: [
      "Impact of the FY26 mandate: it created a buyer and still missed, 0.92% against 1%. The FY27 move to 3% is about 3.4 times the CBG volume just sold. That multiple is the demand to work.",
      "What to do with it: call plants that have feedstock and a city-gas buyer, including Reliance’s 45 operating sites and the 10 due by March 2027. The duty is press-mud, slurry and digestate transfer while utilization climbs off 20–60%, plus new plants. It is not a claim on the whole gas market, and it is not an ethanol-style mature blend.",
    ],
    references: [
      { title: "MoPNG CBG blending obligation, 27 Feb 2024", href: cboOm },
      { title: "PNGRB CBG connectivity and FY 2025-26 sales", href: pngrbFy26 },
      { title: "PNGRB on plant utilization, 26 Aug 2025", href: pngrbPlants },
      { title: "PIB on the CBG producer price, 29 Aug 2026", href: pibPrice },
      { title: "PIB on the GOBARdhan launch, 1 Oct 2026", href: pibGobar },
      { title: "IBEF oil and gas (ethanol blend and SATAT count)", href: oil },
      { title: "IBEF on Reliance CBG plants", href: rilCbg },
      { title: "IBEF on IGL and CBG", href: igl },
    ],
  },
];

export function briefById(briefs: MarketBrief[], id: string | undefined): MarketBrief {
  return briefs.find((brief) => brief.id === id) ?? briefs[0];
}
