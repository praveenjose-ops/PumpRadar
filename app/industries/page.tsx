import { MarketBriefView } from "@/components/market-brief";
import { briefById, industryBriefs } from "@/lib/markets/briefs";

export const dynamic = "force-dynamic";

export default async function IndustriesPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const query = await searchParams;
  const active = briefById(industryBriefs, query.segment);
  return (
    <MarketBriefView
      title="Industries"
      intro="Segment notes taken from India Brand Equity Foundation pages. Amounts are quoted as IBEF printed them. The PowerPoint turns all nine industries into a six-slide summary for a pump discussion, with a last slide for the growing segments."
      briefs={industryBriefs}
      basePath="/industries"
      active={active}
    />
  );
}
