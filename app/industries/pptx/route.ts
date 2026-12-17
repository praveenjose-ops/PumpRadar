import { buildIndustryDeck } from "@/lib/markets/industry-deck";

export async function GET() {
  const buffer = await buildIndustryDeck();
  return new Response(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
      "Content-Disposition": "attachment; filename=pumpradar-idex-industries.pptx",
      "X-Robots-Tag": "noindex, nofollow, noarchive, nosnippet",
    },
  });
}
