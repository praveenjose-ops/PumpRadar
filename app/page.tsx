import Link from "next/link";
import { countsByKind, ensureFixtureData, feed, listAlerts, snapshot } from "@/lib/engine/memory";
import { formatIst } from "@/lib/time";

export const dynamic = "force-dynamic";

const kindLabel: Record<string, string> = {
  tender: "Tenders",
  project: "Projects",
  news: "News",
  trade: "Trade",
};

export default function HomePage() {
  ensureFixtureData();
  const stats = snapshot();
  const kinds = countsByKind();
  const top = feed({ minScore: "0" }).rows.slice(0, 8);
  const instant = listAlerts().filter((alert) => alert.kind !== "digest").length;

  return (
    <main>
      <h1 className="text-3xl font-semibold">PumpRadar (IDEX)</h1>
      <p className="mt-2 max-w-3xl text-slate-700">
        Positive-displacement pump opportunities from the fixture set: tenders, projects, news, and trade. Scores and the Monday brief are built from these stored items.
      </p>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-5">
        {Object.entries(kindLabel).map(([kind, label]) => (
          <Link key={kind} href={`/feed?kind=${kind}&minScore=0`} className="rounded-lg border border-slate-200 bg-white p-4 hover:border-slate-400">
            <p className="text-sm text-slate-500">{label}</p>
            <p className="mt-1 text-2xl font-semibold">{kinds[kind] ?? 0}</p>
          </Link>
        ))}
        <Link href="/alerts" className="rounded-lg border border-slate-200 bg-white p-4 hover:border-slate-400">
          <p className="text-sm text-slate-500">Instant alerts</p>
          <p className="mt-1 text-2xl font-semibold">{instant}</p>
          <p className="text-xs text-slate-500">{stats.alerts} stored in total</p>
        </Link>
      </div>
      <div className="mt-8 flex items-end justify-between gap-4">
        <h2 className="text-xl font-semibold">Highest scores</h2>
        <Link href="/feed?minScore=0" className="text-sm underline">Full feed</Link>
      </div>
      <div className="mt-3 space-y-2 md:hidden">
        {top.map((item) => (
          <Link key={item.id} href={`/items/${item.id}`} className="block rounded-lg border border-slate-200 bg-white p-3">
            <p className="font-medium">{item.title}</p>
            <p className="mt-1 text-sm text-slate-600">{item.kind} · {item.state ?? "—"} · {item.valueInrCrore ?? "—"} crore</p>
            <p className="text-sm font-medium">Score {item.finalScore == null ? "—" : item.finalScore.toFixed(1)} · {formatIst(item.closingAt)}</p>
          </Link>
        ))}
      </div>
      <div className="mt-3 hidden overflow-x-auto rounded-lg border border-slate-200 bg-white md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
            <tr>
              <th className="px-3 py-2 font-medium">Item</th>
              <th className="px-3 py-2 font-medium">Type</th>
              <th className="px-3 py-2 font-medium">State</th>
              <th className="px-3 py-2 font-medium">Value (crore)</th>
              <th className="px-3 py-2 font-medium">Score</th>
              <th className="px-3 py-2 font-medium">Closing (IST)</th>
            </tr>
          </thead>
          <tbody>
            {top.map((item) => (
              <tr key={item.id} className="border-b border-slate-100 last:border-0">
                <td className="px-3 py-3">
                  <Link href={`/items/${item.id}`} className="font-medium hover:underline">{item.title}</Link>
                  <p className="text-slate-500">{item.org ?? item.applicationGroupId ?? ""}</p>
                </td>
                <td className="px-3 py-3 capitalize">{item.kind}</td>
                <td className="px-3 py-3">{item.state ?? "—"}</td>
                <td className="px-3 py-3">{item.valueInrCrore ?? "—"}</td>
                <td className="px-3 py-3 font-medium">{item.finalScore == null ? "—" : item.finalScore.toFixed(1)}</td>
                <td className="px-3 py-3">{formatIst(item.closingAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-6 flex flex-wrap gap-3 text-sm">
        <Link href="/competition" className="rounded-md border border-slate-300 bg-white px-4 py-2">Competition</Link>
        <Link href="/projects" className="rounded-md border border-slate-300 bg-white px-4 py-2">Project board</Link>
        <Link href="/briefs" className="rounded-md border border-slate-300 bg-white px-4 py-2">Monday brief</Link>
      </div>
    </main>
  );
}
