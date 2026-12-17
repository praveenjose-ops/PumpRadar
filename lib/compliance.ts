export type Risk = { source: string; level: "blocked" | "watch"; detail: string };

export const CAPTCHA_GATED_SOURCES = [
  "ongc_portal",
  "hpcl_portal",
  "sail_portal",
  "iocl_portal",
  "state_nic",
] as const;

export function collectorRisks(): Risk[] {
  return [
    { source: "captcha", level: "blocked", detail: "ONGC, HPCL, SAIL, IOCL, and state NIC portals are CAPTCHA-gated. They are recorded as unsupported and are not requested." },
    { source: "cppp", level: "watch", detail: "The public latest-active-tenders listing is parsed from fixtures in tests. A page that contains a CAPTCHA is stopped and marked unsupported. The collector does not solve it." },
    { source: "gem", level: "watch", detail: "GeM is read only through a configured Apify actor dataset. There is no direct GeM browser session." },
    { source: "rate", level: "watch", detail: "Live HTTP collectors wait 2 seconds between requests to the same host and send a PumpRadar User-Agent. Tests inject a clock and do not call portals." },
    { source: "trade", level: "blocked", detail: "Only HS 841350, 841360, 841320, and 841391 are stored. 841320 is monitor-only and is left out of the PD trend. A generic 8413 total is rejected. Rows are monthly aggregates, not shipments." },
    { source: "news", level: "watch", detail: "Near-duplicate news uses a hashing embedding and cosine above 0.92 inside a 500-item window. That window is the scale bound until a pgvector index is built on the embedding column." },
    { source: "score", level: "watch", detail: "Negative keywords are recorded and not subtracted, and a hard exclude is flagged without a numeric cap, because the taxonomy does not set either rule." },
    { source: "territory", level: "watch", detail: "No territory list is invented. Briefs are stored against an unassigned territory until that gap is closed." },
    { source: "llm", level: "watch", detail: "Without an LLM API key, enrichment uses the taxonomy matcher and labels that model version. It does not invent fields when validation fails." },
  ];
}

export function captchaInHtml(html: string): boolean {
  return /captcha/i.test(html);
}
