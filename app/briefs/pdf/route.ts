import { Document, Page, Text, renderToBuffer } from "@react-pdf/renderer";
import React from "react";
import { latestBrief } from "@/lib/engine/memory";

export async function GET() {
  const brief = latestBrief();
  if (!brief) return new Response("Run the pipeline first", { status: 404 });
  const lines = [
    brief.payload.territoryNote,
    ...brief.payload.tenders.map((item) => `Tender: ${item.title} ${item.url ?? ""}`),
    ...brief.payload.actions.map((action) => action),
  ];
  const buffer = await renderToBuffer(
    React.createElement(
      Document,
      null,
      React.createElement(
        Page,
        { size: "A4", style: { padding: 32, fontSize: 11 } },
        lines.map((line) => React.createElement(Text, { key: line, style: { marginBottom: 8 } }, line)),
      ),
    ),
  );
  return new Response(new Uint8Array(buffer), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": "inline; filename=brief.pdf" },
  });
}
