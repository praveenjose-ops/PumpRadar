import { MarketBriefView } from "@/components/market-brief";
import { briefById, upcomingBriefs } from "@/lib/markets/briefs";

export const dynamic = "force-dynamic";

export default async function GrowingSegmentsPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const query = await searchParams;
  const active = briefById(upcomingBriefs, query.segment);
  return (
    <MarketBriefView
      title="Growing Segments"
      intro="Semiconductor and biogas notes. Plant counts and scheme outlays are included only where a source published them. On Biogas, each point carries the demand impact, and the comments answer how the mandate changes the volume."
      briefs={upcomingBriefs}
      basePath="/growing-segments"
      active={active}
    />
  );
}
