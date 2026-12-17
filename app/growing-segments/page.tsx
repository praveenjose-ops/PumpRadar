import { MarketBriefView } from "@/components/market-brief";
import { briefById, upcomingBriefs } from "@/lib/markets/briefs";

export const dynamic = "force-dynamic";

export default async function GrowingSegmentsPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const query = await searchParams;
  const active = briefById(upcomingBriefs, query.segment);
  return (
    <MarketBriefView
      title="Growing Segments"
      intro="Semiconductor and biogas notes from IBEF. These are not in the scored feed. Plant counts and scheme outlays are included only where IBEF published them."
      briefs={upcomingBriefs}
      basePath="/growing-segments"
      active={active}
    />
  );
}
