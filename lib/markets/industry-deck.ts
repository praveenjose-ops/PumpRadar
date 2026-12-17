import PptxGenJS from "pptxgenjs";
import { ensureFixtureData, feed, sourcedProjects } from "../engine/memory";
import type { EngineItem } from "../engine/plan";
import { industryBriefs } from "./briefs";
import { formatIst } from "../time";

const cites = [
  "13,983 MMT",
  "18,109 MMT",
  "US$ 300 billion by 2028",
  "US$ 67 billion",
  "Rs 93,094 crore",
  "US$ 57.60 billion",
  "US$ 60.30 billion",
  "5,313 km",
  "US$ 250 billion",
  "71.07%",
  "US$ 15 billion by 2027",
  "Rs 1,45,782 crore",
  "25–30 MMT",
  "Rs 3.4 lakh crore",
  "Rs 3,28,227 crore",
  "7–9%",
  "1,46,572 km",
  "Rs 3,09,875 crore",
  "241.61 MMT",
  "15% of the energy mix by 2030",
  "258.12 MMTPA",
  "310 MMTPA",
  "61.43 MMT",
  "US$ 31 billion",
  "Rs 54,764.75 crore",
  "239.22 MMT",
  "245.77 MMT",
  "4,640 km",
  "8.70%",
  "1.20%",
  "Rs 1 lakh crore",
  "11.09 MMT",
  "3.97%",
  "19.93%",
  "13,400 km",
  "Rs 1,21,282 crore",
  "163 MT",
  "one-third",
  "3.65%",
  "3.82%",
  "US$ 2 billion",
  "CAGR of 15.3%",
  "68,685 MLD",
  "more than 3.7 times the 2020 level",
];

const products = {
  viking: { name: "Viking CI", url: "https://www.vikingpump.com/asphalt" },
  lobe: { name: "SteriLobe", url: "https://www.vikingpump.com/biopharma-hygienic-rotary-lobe-pumps" },
  eodd: { name: "Cognito EODD", url: "https://www.sandpiperpump.com/cognito" },
  evolution: { name: "EvolutionX PP", url: "https://www.sandpiperpump.com/pumps/evolutionx" },
};

function crore(value: number | null): string {
  if (value == null) return "value not stored";
  return `Rs ${value.toLocaleString("en-IN", { maximumFractionDigits: 2 })} crore`;
}

function must(title: string): EngineItem {
  ensureFixtureData();
  const hit = [...feed({ minScore: "0" }, 5000).rows, ...sourcedProjects()].find((item) => item.title.includes(title));
  if (!hit) throw new Error(`Feed item missing from the deck: ${title}`);
  return hit;
}

export async function buildIndustryDeck(): Promise<Buffer> {
  const blob = JSON.stringify(industryBriefs);
  for (const cite of cites) {
    if (!blob.includes(cite)) throw new Error(`Industry deck figure is not in the notes: ${cite}`);
  }
  const bitumen = must("Bitumen transfer pumps, Paradip");
  const hyderabad = must("Hyderabad API");
  const mysuru = must("Mysuru resin");
  const paradip = must("Paradip polypropylene");
  const dholera = must("Dholera OSAT");
  const topProjects = sourcedProjects()
    .filter((project) => !/\bby$/i.test(project.title.trim()))
    .slice(0, 3);

  const pptx = new PptxGenJS();
  pptx.defineLayout({ name: "WIDE", width: 13.333, height: 7.5 });
  pptx.layout = "WIDE";
  pptx.author = "PumpRadar";
  pptx.title = "Pumps across the industries";
  pptx.theme = { headFontFace: "Arial", bodyFontFace: "Arial" };

  const ink = "0F172A";
  const muted = "475569";
  const teal = "0F766E";
  const line = "E2E8F0";
  const paper = "F8FAFC";
  const face = "Arial";
  const link = (label: string, url: string) => ({
    text: label,
    options: { hyperlink: { url }, fontFace: face, fontSize: 14, bold: true, color: teal, underline: { color: teal } },
  });

  const header = (slide: PptxGenJS.Slide, title: string) => {
    slide.background = { color: paper };
    slide.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 13.333, h: 0.08, fill: { color: teal } });
    slide.addText("PumpRadar  ·  17 Dec 2026", {
      x: 0.35, y: 0.16, w: 8, h: 0.24, fontFace: face, fontSize: 12, color: teal,
    });
    slide.addText(title, {
      x: 0.35, y: 0.4, w: 12.6, h: 0.38, fontFace: face, fontSize: 22, bold: true, color: ink,
    });
  };

  const tiles = [
    { name: "Chemical", value: "US$ 250 bn", cagr: "4.7% a year", note: "Path from 2024 to US$ 300 bn in 2028. A printed CAGR is not published." },
    { name: "Speciality chemical", value: "US$ 67 bn", cagr: "CAGR 3.65%", note: "Printed to 2034. Green chemicals are above a 10% CAGR." },
    { name: "Industrial water", value: "US$ 2 bn", cagr: "15.3%, 2015–2020", note: "Wastewater treatment CAGR. Industrial spend, 2019. NITI: 68,685 MLD by 2070." },
    { name: "Paints", value: "Rs 93,094 cr", cagr: "9.4% a year", note: "Path from 2025 to Rs 1,45,782 cr in 2030. A printed CAGR is not published." },
    { name: "Petrochemicals", value: "25–30 MMT", cagr: "CAGR not published", note: "Used each year. Capex Rs 3,28,227 cr by 2030." },
    { name: "Pharma", value: "US$ 57.60 bn", cagr: "7–9% in 2026", note: "Printed growth from the 2025 base. A multi-year CAGR is not published." },
    { name: "Bitumen and asphalt", value: "5,313 km", cagr: "CAGR not published", note: "Highways built in FY26. The FY27 budget is 8% above FY26." },
    { name: "Oil and gas", value: "241.61 MMT", cagr: "CAGR 3.82%", note: "POL consumption over the decade. FY26 use was 1.0% above FY25." },
    { name: "Refining", value: "258.12 MMTPA", cagr: "3.7% a year", note: "Path from FY25 capacity to about 310 MMTPA in 2030." },
  ];

  const slide1 = pptx.addSlide();
  header(slide1, "Nine industries and the CAGR");
  tiles.forEach((tile, index) => {
    const col = index % 3;
    const row = Math.floor(index / 3);
    const x = 0.28 + col * 4.32;
    const y = 1.05 + row * 2.08;
    slide1.addShape(pptx.ShapeType.roundRect, {
      x, y, w: 4.16, h: 1.96, fill: { color: "FFFFFF" }, line: { color: line }, rectRadius: 0.08,
    });
    slide1.addShape(pptx.ShapeType.rect, { x, y, w: 0.1, h: 1.96, fill: { color: teal } });
    slide1.addText(tile.name.toUpperCase(), {
      x: x + 0.28, y: y + 0.16, w: 3.7, h: 0.28, fontFace: face, fontSize: 12, bold: true, color: teal,
    });
    slide1.addText(tile.value, {
      x: x + 0.28, y: y + 0.46, w: 3.7, h: 0.48, fontFace: face, fontSize: 26, bold: true, color: ink,
    });
    slide1.addText(tile.cagr, {
      x: x + 0.28, y: y + 0.96, w: 3.7, h: 0.32, fontFace: face, fontSize: 16, bold: true, color: teal,
    });
    slide1.addText(tile.note, {
      x: x + 0.28, y: y + 1.3, w: 3.7, h: 0.52, fontFace: face, fontSize: 12, color: muted,
    });
  });

  const chartBase = {
    showLegend: false,
    showValue: true,
    chartColors: [teal],
    showValueFontFace: face,
    showValueFontSize: 11,
    catAxisLabelFontFace: face,
    catAxisLabelFontSize: 11,
    valAxisLabelFontFace: face,
    valAxisLabelFontSize: 10,
    titleFontFace: face,
    titleFontSize: 13,
    titleColor: ink,
    showTitle: true,
    barGapWidthPct: 50,
  };
  const slide2 = pptx.addSlide();
  header(slide2, "Growth against last year");
  slide2.addChart(pptx.ChartType.bar, [
    { name: "MMT", labels: ["FY25", "FY28"], values: [13983, 18109] },
  ], { ...chartBase, x: 0.25, y: 0.95, w: 4.3, h: 4.35, title: "Chemical output, MMT" });
  slide2.addChart(pptx.ChartType.bar, [
    { name: "US$ billion", labels: ["2025", "2026"], values: [57.6, 60.3] },
  ], { ...chartBase, x: 4.55, y: 0.95, w: 4.3, h: 4.35, title: "Pharma market, US$ billion" });
  slide2.addChart(pptx.ChartType.bar, [
    { name: "MMT", labels: ["FY25", "FY26"], values: [239.22, 241.61] },
  ], { ...chartBase, x: 8.85, y: 0.95, w: 4.2, h: 4.35, title: "Petroleum product use, MMT" });
  const macros = [
    ["+1.0%", "Oil products, FY26 vs FY25"],
    ["+1.05%", "Crude imports, FY26 vs FY25"],
    ["+3.97%", "Refinery exports, FY26"],
    ["7–9%", "Pharma growth, 2026 vs 2025"],
    ["+8%", "Highways budget, FY27 vs FY26"],
  ];
  macros.forEach((fact, index) => {
    const x = 0.22 + index * 2.62;
    slide2.addShape(pptx.ShapeType.roundRect, {
      x, y: 5.45, w: 2.5, h: 1.7, fill: { color: "FFFFFF" }, line: { color: line }, rectRadius: 0.08,
    });
    slide2.addText(fact[0], { x: x + 0.12, y: 5.6, w: 2.26, h: 0.5, fontFace: face, fontSize: 22, bold: true, color: teal });
    slide2.addText(fact[1], { x: x + 0.12, y: 6.18, w: 2.26, h: 0.75, fontFace: face, fontSize: 12, color: muted });
  });

  const newsLink = (label: string, url: string) => ({
    text: label,
    options: { hyperlink: { url }, fontFace: face, fontSize: 13, bold: true, color: teal, underline: { color: teal } },
  });
  const releases = [
    {
      tag: "NEW RELEASE · HYGIENIC",
      name: "NETZSCH TORNADO T3",
      url: "https://pumps-systems.netzsch.com/en/news/2026/tornado-r-t3-new-rotary-lobe-pump-for-hygienic-applications",
      when: "1 December 2026",
      body: "Hygienic rotary lobe pump for food, pharmaceutical and process duties. Netzsch states full service in place, front-loading seals, and differential pressure up to 16 bar. Now available worldwide.",
    },
    {
      tag: "NEW RELEASE · HYGIENIC",
      name: "Alfa Laval MaxiLobe",
      url: "https://www.alfalaval.com/media/news/2026/alfa-laval-launches-new-maxilobe-rotary-lobe-pumps-for-higher-efficiency-and-uptime-with-lower-total-cost-of-ownership/",
      when: "13 October 2026",
      body: "MaxiLobe and MaxiLobe UltraPure rotary lobe pumps for hygienic and high-purity duty. Alfa Laval states at least 5% higher flow than the equivalent SRU model under defined conditions.",
    },
    {
      tag: "NEW RELEASE · FOOD",
      name: "LEWA hygienic portfolio",
      url: "https://engineerlive.com/lewa-launches-full-hygienic-flow-technologies-portfolio/",
      when: "17 September 2026",
      body: "LEWA launched a hygienic flow portfolio for food and beverage, including diaphragm metering pumps and lobe, progressing-cavity and twin-screw pumps.",
    },
    {
      tag: "NEW RELEASE · CHEMICAL",
      name: "SEEPEX BN Smart Joint Access",
      url: "https://www.seepex.com/en/always-inspection-ready-seepex-launches-smart-joint-access/",
      when: "29 January 2026",
      body: "Progressive cavity pump for viscous, abrasive and chemical media. A large opening reaches both joints. They state stable flow for shear-sensitive product.",
    },
  ];
  const duties = [
    {
      tag: "BIOGAS WIN THEY STATE",
      name: "NETZSCH NEMO B.Max",
      url: "https://pumps-systems.netzsch.com/en-IN/blog/2024/maximize-biogas-yield-with-netzsch-pumps-reliable-and-efficient-solutions-for-biogas-industry",
      body: "Press mud, Napier grass and paddy straw, solids up to 15%, low pulsation. A NETZSCH India post says one Indian biogas plant cut power by up to Rs 5 lakh a year on digester-to-hydrolyser feed. The plant is not named.",
      url2: "https://www.linkedin.com/posts/netzsch-pumps-systems-india_energyefficiency-netzsch-biogas-activity-7376496504854949888-s6ee",
      source2: "NETZSCH plant claim",
    },
    {
      tag: "BITUMEN, CRUDE, FUEL OIL",
      name: "Tushaco IG and Roper 3600",
      url: "https://circorindia.com/wp-content/uploads/2021/08/internal-gear-pump.pdf",
      body: "Tushaco lists bitumen, crude and fuel oil, and states smooth flow, self-priming, and duty to 200°C and 100,000 cSt. Roper’s 2019 brochure names asphalt and equal efficiency in either direction, to 468 gpm and 125 psi.",
      url2: "https://roperpumps.com/wp-content/uploads/2021/06/3600_Brochure_Sept2019_web.pdf",
      source2: "Roper 3600 brochure",
    },
    {
      tag: "PAINTS, RESINS, CHEMICALS",
      name: "Wilden and Graco QUANTM",
      url: "https://www.psgdover.com/wilden/markets/paints-coatings",
      body: "Wilden states seal-less, shear-sensitive transfer of resin and solvent, and up to 60% less air on Pro-Flo SHIFT. Graco states QUANTM is seal-less, can run dry, and can cut energy by up to 80% versus a rotary lobe.",
      url2: "https://www.graco.com/us/en/in-plant-manufacturing/solutions/articles/rotary-lobe-vs-electric-diaphragm-pump-which-is-better-and-why.html",
      source2: "Graco QUANTM article",
    },
    {
      tag: "PHARMA AND BIOPHARMA",
      name: "Alfa Laval MaxiLobe UltraPure",
      url: "https://www.alfalaval.us/products/fluid-handling/pumps/rotary-lobe-pumps/maxilobe-ultrapure/",
      body: "They state low shear, no metal-to-metal contact in the pump head, CIP, and ASME BPE, GMP, FDA and USP documentation for biotech and pharmaceutical process.",
    },
  ];
  const slide3 = pptx.addSlide();
  header(slide3, "Competition on these duties");
  releases.forEach((item, index) => {
    const x = 0.22 + index * 3.28;
    slide3.addShape(pptx.ShapeType.roundRect, {
      x, y: 0.95, w: 3.16, h: 2.55, fill: { color: "FFFFFF" }, line: { color: line }, rectRadius: 0.08,
    });
    slide3.addText(item.tag, {
      x: x + 0.14, y: 1.04, w: 2.88, h: 0.36, fontFace: face, fontSize: 10, bold: true, color: teal,
    });
    slide3.addText([newsLink(item.name, item.url)], { x: x + 0.14, y: 1.4, w: 2.88, h: 0.48 });
    slide3.addText(item.when, {
      x: x + 0.14, y: 1.88, w: 2.88, h: 0.22, fontFace: face, fontSize: 11, color: teal,
    });
    slide3.addText(item.body, {
      x: x + 0.14, y: 2.12, w: 2.88, h: 1.25, fontFace: face, fontSize: 11, color: ink,
    });
  });
  duties.forEach((item, index) => {
    const x = 0.22 + index * 3.28;
    slide3.addShape(pptx.ShapeType.roundRect, {
      x, y: 3.65, w: 3.16, h: 3.5, fill: { color: "FFFFFF" }, line: { color: line }, rectRadius: 0.08,
    });
    slide3.addText(item.tag, {
      x: x + 0.14, y: 3.74, w: 2.88, h: 0.4, fontFace: face, fontSize: 10, bold: true, color: teal,
    });
    slide3.addText([newsLink(item.name, item.url)], { x: x + 0.14, y: 4.16, w: 2.88, h: 0.55 });
    slide3.addText(item.body, {
      x: x + 0.14, y: 4.75, w: 2.88, h: item.url2 ? 1.85 : 2.2, fontFace: face, fontSize: 12, color: ink,
    });
    if (item.url2) {
      slide3.addText([newsLink(item.source2 ?? "Source", item.url2)], { x: x + 0.14, y: 6.65, w: 2.88, h: 0.32 });
    }
  });

  const slide4 = pptx.addSlide();
  header(slide4, "Why the trend is moving");
  slide4.addChart(pptx.ChartType.bar, [
    { name: "km", labels: ["FY26 target", "FY26 built"], values: [4640, 5313] },
  ], { ...chartBase, x: 0.25, y: 0.9, w: 6.3, h: 2.55, title: "Highways, km — built 15% above target" });
  slide4.addShape(pptx.ShapeType.roundRect, {
    x: 6.75, y: 1.15, w: 6.25, h: 2.15, fill: { color: "FFFFFF" }, line: { color: line }, rectRadius: 0.08,
  });
  slide4.addText("ETHANOL BLEND", {
    x: 6.95, y: 1.28, w: 5.85, h: 0.24, fontFace: face, fontSize: 12, bold: true, color: teal,
  });
  slide4.addShape(pptx.ShapeType.roundRect, {
    x: 6.95, y: 1.7, w: 5.85, h: 0.28, fill: { color: "E2E8F0" }, rectRadius: 0.06,
  });
  slide4.addShape(pptx.ShapeType.roundRect, {
    x: 6.95, y: 1.7, w: 5.83, h: 0.28, fill: { color: teal }, rectRadius: 0.06,
  });
  slide4.addText("19.93% in July 2025", {
    x: 6.95, y: 2.1, w: 3.2, h: 0.4, fontFace: face, fontSize: 16, bold: true, color: ink,
  });
  slide4.addText("20% target", {
    x: 10.1, y: 2.1, w: 2.6, h: 0.4, fontFace: face, fontSize: 16, bold: true, color: teal, align: "right",
  });
  slide4.addText("Blending is already against the 20% target, so the near-term fuel mix is changing.", {
    x: 6.95, y: 2.55, w: 5.85, h: 0.55, fontFace: face, fontSize: 12, color: muted,
  });
  const reasons = [
    {
      name: "Chemicals and water",
      now: "Autos, construction, water purification and textiles are pulling volume now. De-licensing still lets new lines start.",
      later: "The mix is moving to specialty and greener products. Green chemicals are aimed above US$ 15 billion by 2027.",
    },
    {
      name: "Paints and bitumen",
      now: "Cities are repainting as well as building. Commercial bio-bitumen was reported in January 2026.",
      later: "Water-based and functional coatings follow the path to Rs 1,45,782 crore by 2030. A 13,400 km PPP pipeline runs over three years.",
    },
    {
      name: "Pharma",
      now: "The published 2026 pace is 7–9%. In June 2026 a weekly GLP-1 moved toward commercialisation. August 2025 volumes were up 1.20%.",
      later: "Demand is shifting from generics toward biosimilars and GLP-1. CRDMO activity is set to double to Rs 1,21,282 crore by 2028.",
    },
    {
      name: "Oil, refining, petchem",
      now: "Product use rose from 239.22 to 241.61 MMT. Q1 FY27 refinery exports were 11.09 MMT after FY26 exports rose 3.97%.",
      later: "Gas is aimed at 15% of the energy mix by 2030. Capacity heads toward 310 MMTPA, and diesel demand toward 163 MT by 2029–30. India could supply as much as one-third of global petchem additions by 2030.",
    },
  ];
  reasons.forEach((reason, index) => {
    const y = 3.6 + index * 0.95;
    slide4.addShape(pptx.ShapeType.roundRect, {
      x: 0.25, y, w: 12.85, h: 0.88, fill: { color: "FFFFFF" }, line: { color: line }, rectRadius: 0.06,
    });
    slide4.addText(reason.name, {
      x: 0.38, y: y + 0.08, w: 2.3, h: 0.72, fontFace: face, fontSize: 12, bold: true, color: ink, valign: "middle",
    });
    slide4.addText("NOW", {
      x: 2.7, y: y + 0.06, w: 4.8, h: 0.18, fontFace: face, fontSize: 10, bold: true, color: teal,
    });
    slide4.addText(reason.now, {
      x: 2.7, y: y + 0.24, w: 4.9, h: 0.58, fontFace: face, fontSize: 11, color: ink, fit: "shrink",
    });
    slide4.addText("LATER", {
      x: 7.75, y: y + 0.06, w: 5.1, h: 0.18, fontFace: face, fontSize: 10, bold: true, color: teal,
    });
    slide4.addText(reason.later, {
      x: 7.75, y: y + 0.24, w: 5.15, h: 0.58, fontFace: face, fontSize: 11, color: ink, fit: "shrink",
    });
  });

  const slide5 = pptx.addSlide();
  header(slide5, "Take this pump to this account");
  const actions = [
    {
      product: products.viking,
      account: `${bitumen.title}`,
      meta: `${crore(bitumen.valueInrCrore)} · Odisha · closes ${formatIst(bitumen.closingAt)}`,
      why: "The enquiry is bitumen transfer at Paradip. Viking CI is the jacketed cast-iron internal gear for hot bitumen and asphalt. Highway construction of 5,313 km in FY26 is the binder demand behind it.",
    },
    {
      product: products.lobe,
      account: hyderabad.title,
      meta: `${crore(hyderabad.valueInrCrore)} · Telangana · FEED`,
      why: "Hygienic transfer is already on the enquiry. SteriLobe is the low-shear lobe for fermentation, buffers and biopharma process fluids, sized from bench to production.",
    },
    {
      product: products.eodd,
      account: mysuru.title,
      meta: `${crore(mysuru.valueInrCrore)} · Karnataka · packager selected`,
      why: "Gear pumps are already named in the package. Cognito EODD is the seal-less electric diaphragm for that resin, and for paint and specialty transfer where shear and leaks matter.",
    },
    {
      product: products.evolution,
      account: paradip.title,
      meta: `${crore(paradip.valueInrCrore)} · Odisha · announced`,
      why: "A new polypropylene unit is the chemical-complex opening. EvolutionX in polypropylene is the air-operated diaphragm for acids, alkali and specialty chemicals on that kind of plant.",
    },
  ];
  actions.forEach((action, index) => {
    const col = index % 2;
    const row = Math.floor(index / 2);
    const x = 0.32 + col * 6.5;
    const y = 0.95 + row * 2.15;
    slide5.addShape(pptx.ShapeType.roundRect, {
      x, y, w: 6.28, h: 2.05, fill: { color: "FFFFFF" }, line: { color: line }, rectRadius: 0.08,
    });
    slide5.addText([link(action.product.name, action.product.url)], { x: x + 0.18, y: y + 0.08, w: 5.9, h: 0.28 });
    slide5.addText(action.account, {
      x: x + 0.18, y: y + 0.38, w: 5.9, h: 0.42, fontFace: face, fontSize: 13, bold: true, color: ink,
    });
    slide5.addText(action.meta, {
      x: x + 0.18, y: y + 0.82, w: 5.9, h: 0.24, fontFace: face, fontSize: 12, color: teal,
    });
    slide5.addText(action.why, {
      x: x + 0.18, y: y + 1.08, w: 5.9, h: 0.86, fontFace: face, fontSize: 11, color: muted,
    });
  });
  slide5.addText("TOP PROJECTS", {
    x: 0.35, y: 5.28, w: 12.6, h: 0.24, fontFace: face, fontSize: 12, bold: true, color: teal,
  });
  topProjects.forEach((project, index) => {
    const x = 0.28 + index * 4.32;
    slide5.addShape(pptx.ShapeType.roundRect, {
      x, y: 5.56, w: 4.16, h: 1.7, fill: { color: "FFFFFF" }, line: { color: line }, rectRadius: 0.08,
    });
    slide5.addText(`${index + 1}`, {
      x: x + 0.16, y: 5.68, w: 0.4, h: 0.32, fontFace: face, fontSize: 16, bold: true, color: teal,
    });
    slide5.addText(project.title, {
      x: x + 0.55, y: 5.66, w: 3.45, h: 0.7, fontFace: face, fontSize: 12, bold: true, color: ink,
    });
    slide5.addText(`${crore(project.valueInrCrore)} · ${project.org ?? "agency not named"}`, {
      x: x + 0.16, y: 6.45, w: 3.84, h: 0.55, fontFace: face, fontSize: 13, color: muted,
    });
  });

  const slide6 = pptx.addSlide();
  header(slide6, "Growing segments");
  slide6.addShape(pptx.ShapeType.roundRect, {
    x: 0.22, y: 0.92, w: 4.55, h: 6.28, fill: { color: "FFFFFF" }, line: { color: line }, rectRadius: 0.08,
  });
  slide6.addText("SEMICONDUCTOR PROJECTS", {
    x: 0.38, y: 1.04, w: 4.25, h: 0.28, fontFace: face, fontSize: 13, bold: true, color: teal,
  });
  slide6.addText("Nearly Rs 5.94 lakh crore in 2026. Five units were in production by 18 September 2026.", {
    x: 0.38, y: 1.36, w: 4.22, h: 0.55, fontFace: face, fontSize: 12, color: ink,
  });
  const semiProjects = [
    ["12 approved", "About Rs 1.64 lakh crore in six states: 1 silicon fab, 2 compound fabs, 9 packaging units."],
    ["Already started", "Two projects inaugurated. CG Semi was expected on 4 July 2026."],
    ["Tata Jagiroad", "Assembly and test, Rs 27,000 crore. Water priced at Rs 5 per cubic metre."],
    ["Lam Research", "Silicon-components plant, about Rs 10,000 crore."],
    ["SiCSem", "Commercial silicon-carbide fab in Odisha, with extra state capital support."],
    ["Dholera OSAT", `${crore(dholera.valueInrCrore)} in the feed. Chemical distribution while the plant is under construction.`],
  ];
  semiProjects.forEach((row, index) => {
    const y = 1.98 + index * 0.72;
    slide6.addText(row[0], { x: 0.38, y, w: 4.22, h: 0.22, fontFace: face, fontSize: 12, bold: true, color: ink });
    slide6.addText(row[1], { x: 0.38, y: y + 0.22, w: 4.22, h: 0.46, fontFace: face, fontSize: 11, color: muted });
  });
  slide6.addText("Impact: call the five producing units first, then the nine packaging plants and these named sites. The duty is ultrapure chemicals, slurries and process water.", {
    x: 0.38, y: 6.32, w: 4.22, h: 0.72, fontFace: face, fontSize: 11, color: ink,
  });
  slide6.addShape(pptx.ShapeType.roundRect, {
    x: 4.9, y: 0.92, w: 8.18, h: 6.28, fill: { color: "FFFFFF" }, line: { color: line }, rectRadius: 0.08,
  });
  slide6.addText("BIOGAS", {
    x: 5.08, y: 1.02, w: 7.85, h: 0.24, fontFace: face, fontSize: 13, bold: true, color: teal,
  });
  const biogasNotes = [
    ["Will it grow on raw material?", "Yes. CBG is crop residue, cattle dung, municipal waste and press mud. There is no volume without that material at the plant. MoPNG funds aggregation because the supply is not already secured."],
    ["Full capacity or seasonal?", "207 functional plants in FY26. Reliance has 45 operating and 10 more by March 2027. IGL was asked for at least 10. In August 2025 many plants were at 20–60% of rated capacity. Press mud follows the crush and crop residue is a short harvest. Dung and city waste are steadier."],
    ["Premium, and will distributors buy?", "Yes, a premium: Rs 2,110 per MMBtu against about Rs 1,478. After about Rs 215 of support, about Rs 1,895 enters a wider pool. Distributors buy because the obligation is on them. FY26 still closed at 0.92% against a 1% rule."],
    ["3% mix with PNG", "FY27 is 3% of transport CNG and domestic PNG, projected at 1.03 MMSCMD. That is about 376 MMSCM, about 3.4 times the 111.48 MMSCM sold in FY26. It is not 3% of all natural gas, and not domestic PNG alone. The path is 4%, then 5% from FY29."],
    ["Feedstock available?", "Unevenly. The named streams are residue, dung, municipal waste and press mud. No national surplus tonnage is published. Short feedstock is why plants sit at 20–60%, so orders concentrate where supply is contracted."],
    ["Same journey as ethanol?", "Same tools: a rising blend, an administered price and a named buyer. Ethanol was already 19.93% in July 2025 against a 20% target. CBG is at 0.92%, and 5% arrives only in FY 2028-29. This is the early mandate, not today’s ethanol market."],
  ];
  biogasNotes.forEach((row, index) => {
    const y = 1.32 + index * 0.96;
    slide6.addText(row[0], { x: 5.08, y, w: 7.82, h: 0.22, fontFace: face, fontSize: 12, bold: true, color: teal });
    slide6.addText(row[1], { x: 5.08, y: y + 0.22, w: 7.82, h: 0.7, fontFace: face, fontSize: 11, color: ink });
  });

  const output = await pptx.write({ outputType: "nodebuffer" });
  return Buffer.from(output as Uint8Array);
}
