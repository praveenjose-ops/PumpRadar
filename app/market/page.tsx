import { Catalog } from "@/components/catalog";
import { industryBriefs, upcomingBriefs } from "@/lib/markets/briefs";
import { marketSections } from "@/lib/sales/library";

export const dynamic = "force-dynamic";

export default function MarketPage() {
  return (
    <main>
      <Catalog
        query=""
        shelves={[
          { id: "pumpradar", title: "PumpRadar", items: marketSections },
          {
            id: "industries",
            title: "Industries",
            items: industryBriefs.map((brief) => ({
              title: brief.name,
              detail: "Industry notes, forecast, and the pump impact.",
              href: `/industries?segment=${brief.id}`,
            })),
          },
          {
            id: "growing-segments",
            title: "Growing Segments",
            items: upcomingBriefs.map((brief) => ({
              title: brief.name,
              detail: "Growing-segment notes, forecast, and the pump impact.",
              href: `/growing-segments?segment=${brief.id}`,
            })),
          },
        ]}
      />
    </main>
  );
}
