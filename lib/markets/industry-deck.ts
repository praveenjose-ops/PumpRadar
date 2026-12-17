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

  const pptx = new PptxGenJS();
  pptx.defineLayout({ name: "WIDE", width: 13.333, height: 7.5 });
  pptx.layout = "WIDE";
  pptx.author = "PumpRadar (IDEX)";
  pptx.title = "IDEX pumps across the industries";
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
    slide.addText("PumpRadar (IDEX)  ·  17 Dec 2026", {
      x: 0.35, y: 0.16, w: 8, h: 0.24, fontFace: face, fontSize: 12, color: teal,
    });
    slide.addText(title, {
      x: 0.35, y: 0.4, w: 12.6, h: 0.38, fontFace: face, fontSize: 22, bold: true, color: ink,
    });
  };

  const cards = [
    {
      product: products.viking,
      duty: "Asphalt and bitumen",
      why: "Jacketed cast-iron internal gear keeps hot bitumen and asphalt moving.",
      rivals: ["Roper internal gear", "Tushaco gear pumps"],
    },
    {
      product: products.lobe,
      duty: "Biopharma",
      why: "Low-shear rotary lobe for buffers, fermentation and hygienic transfer.",
      rivals: ["Alfa Laval sanitary lobe", "SPX Flow Waukesha"],
    },
    {
      product: products.eodd,
      duty: "Specialty, resins, paints",
      why: "Seal-less electric diaphragm for resin, paint and specialty transfer.",
      rivals: ["Graco Quantm", "Wilden"],
    },
    {
      product: products.evolution,
      duty: "Chemicals and specialty",
      why: "Polypropylene diaphragm for acids, alkali and specialty chemicals.",
      rivals: ["Graco Husky polypropylene", "Wilden plastic AODD"],
    },
  ];

  const slide1 = pptx.addSlide();
  header(slide1, "Four pumps. Four places they earn the order.");
  cards.forEach((card, index) => {
    const x = 0.32 + index * 3.25;
    slide1.addShape(pptx.ShapeType.roundRect, {
      x, y: 1.15, w: 3.08, h: 5.55, fill: { color: "FFFFFF" }, line: { color: line }, rectRadius: 0.08,
    });
    slide1.addShape(pptx.ShapeType.rect, { x, y: 1.15, w: 3.08, h: 0.12, fill: { color: teal } });
    slide1.addText(card.duty, {
      x: x + 0.18, y: 1.45, w: 2.72, h: 0.7, fontFace: face, fontSize: 16, bold: true, color: ink,
    });
    slide1.addText([link(card.product.name, card.product.url)], { x: x + 0.18, y: 2.25, w: 2.72, h: 0.4 });
    slide1.addText(card.why, {
      x: x + 0.18, y: 2.8, w: 2.72, h: 1.35, fontFace: face, fontSize: 13, color: muted,
    });
    slide1.addText("COMPETES WITH", {
      x: x + 0.18, y: 4.3, w: 2.72, h: 0.26, fontFace: face, fontSize: 11, bold: true, color: teal,
    });
    slide1.addText(card.rivals.join("\n"), {
      x: x + 0.18, y: 4.58, w: 2.72, h: 1.85, fontFace: face, fontSize: 14, bold: true, color: ink,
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
  header(slide2, "The growth that makes the package bigger");
  slide2.addChart(pptx.ChartType.bar, [
    { name: "MMT", labels: ["FY25", "FY28"], values: [13983, 18109] },
  ], { ...chartBase, x: 0.3, y: 1.05, w: 4.2, h: 4.15, title: "Chemical output, MMT" });
  slide2.addChart(pptx.ChartType.bar, [
    { name: "US$ billion", labels: ["2025", "2026"], values: [57.6, 60.3] },
  ], { ...chartBase, x: 4.55, y: 1.05, w: 4.2, h: 4.15, title: "Pharma market, US$ billion" });
  slide2.addShape(pptx.ShapeType.roundRect, {
    x: 8.85, y: 1.15, w: 4.1, h: 3.95, fill: { color: "FFFFFF" }, line: { color: line }, rectRadius: 0.08,
  });
  slide2.addText("Specialty, paints, bitumen", {
    x: 9.05, y: 1.35, w: 3.7, h: 0.35, fontFace: face, fontSize: 14, bold: true, color: ink,
  });
  const facts = [
    ["US$ 67 bn", "Specialty chemicals, 2025"],
    ["Above US$ 15 bn", "Green chemicals, 2027"],
    ["Rs 93,094 crore", "Paints, 2025"],
    ["5,313 km", "Highways built, FY26"],
  ];
  facts.forEach((fact, index) => {
    const y = 1.85 + index * 0.75;
    slide2.addText(fact[0], { x: 9.05, y, w: 3.7, h: 0.32, fontFace: face, fontSize: 16, bold: true, color: teal });
    slide2.addText(fact[1], { x: 9.05, y: y + 0.3, w: 3.7, h: 0.28, fontFace: face, fontSize: 12, color: muted });
  });
  const notes = [
    { title: "EvolutionX PP", body: "Output rises from 13,983 to 18,109 MMT by FY28, and the chemical market reaches US$ 300 bn that year. More acid, alkali and polymer transfer." },
    { title: "SteriLobe", body: "The market step is US$ 57.60 bn in 2025 to US$ 60.30 bn in 2026. That is more buffer, fermentation and fill transfer." },
    { title: "Cognito EODD and Viking CI", body: "Specialty, green chemicals and paints are the resin and coatings case. The highway kilometres are the bitumen case." },
  ];
  notes.forEach((note, index) => {
    const x = 0.35 + index * 4.3;
    slide2.addText(note.title, { x, y: 5.3, w: 4.05, h: 0.28, fontFace: face, fontSize: 13, bold: true, color: teal });
    slide2.addText(note.body, { x, y: 5.58, w: 4.05, h: 1.55, fontFace: face, fontSize: 12, color: muted });
  });

  const slide3 = pptx.addSlide();
  header(slide3, "Take this pump to this account");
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
    const y = 1.05 + row * 3.05;
    slide3.addShape(pptx.ShapeType.roundRect, {
      x, y, w: 6.28, h: 2.9, fill: { color: "FFFFFF" }, line: { color: line }, rectRadius: 0.08,
    });
    slide3.addText([link(action.product.name, action.product.url)], { x: x + 0.22, y: y + 0.14, w: 5.85, h: 0.34 });
    slide3.addText(action.account, {
      x: x + 0.22, y: y + 0.52, w: 5.85, h: 0.55, fontFace: face, fontSize: 14, bold: true, color: ink,
    });
    slide3.addText(action.meta, {
      x: x + 0.22, y: y + 1.08, w: 5.85, h: 0.28, fontFace: face, fontSize: 12, color: teal,
    });
    slide3.addText(action.why, {
      x: x + 0.22, y: y + 1.4, w: 5.85, h: 1.3, fontFace: face, fontSize: 12, color: muted,
    });
  });

  const output = await pptx.write({ outputType: "nodebuffer" });
  return Buffer.from(output as Uint8Array);
}
