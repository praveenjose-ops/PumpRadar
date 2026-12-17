import { MarketBriefView } from "@/components/market-brief";
import { briefById, industryBriefs } from "@/lib/markets/briefs";

export const dynamic = "force-dynamic";

export default async function IndustriesPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const query = await searchParams;
  const active = briefById(industryBriefs, query.segment);
  return (
    <MarketBriefView
      title="Industries"
      intro="Segment notes taken from India Brand Equity Foundation pages. Amounts are quoted as IBEF printed them, in rupees and US dollars. Where a quarter or a market size is missing, the note says so."
      briefs={industryBriefs}
      basePath="/industries"
      active={active}
    />
  );
}
