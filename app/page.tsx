import { Catalog, type CatalogShelf } from "@/components/catalog";
import { allows } from "@/lib/auth/roles";
import { currentSession } from "@/lib/auth/current";
import { ensureFixtureData, feed } from "@/lib/engine/memory";
import { industryBriefs, upcomingBriefs } from "@/lib/markets/briefs";
import { families, marketSections, presentations, specifications } from "@/lib/sales/library";

export const dynamic = "force-dynamic";

export default async function HomePage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const session = await currentSession();
  const { q } = await searchParams;
  if (!session) return null;
  ensureFixtureData();
  const shelves: CatalogShelf[] = [];
  if (allows(session.role, "presentations")) shelves.push({ id: "presentations", title: "Presentations", items: presentations });
  if (allows(session.role, "specifications")) shelves.push({ id: "specifications", title: "Technical specifications", items: specifications });
  if (allows(session.role, "families")) shelves.push({ id: "families", title: "Product families", items: families });
  if (allows(session.role, "industries")) {
    shelves.push({
      id: "industries",
      title: "Industries",
      items: [...industryBriefs, ...upcomingBriefs].map((brief) => ({
        title: brief.name,
        detail: "Industry notes, forecast, and the pump impact.",
        href: `${brief.id === "semiconductor" || brief.id === "biogas" ? "/growing-segments" : "/industries"}?segment=${brief.id}`,
      })),
    });
  }
  if (allows(session.role, "market")) {
    shelves.push({
      id: "market-intelligence",
      title: "Market intelligence",
      items: [
        ...marketSections,
        ...feed({ minScore: "0" }).rows.slice(0, 8).map((item) => ({
          title: item.title,
          detail: `${item.kind} · ${item.state ?? "—"} · score ${item.finalScore == null ? "—" : item.finalScore.toFixed(1)}`,
          href: `/items/${item.id}`,
        })),
      ],
    });
  }

  return (
    <main>
      <Catalog query={q ?? ""} shelves={shelves} />
    </main>
  );
}
