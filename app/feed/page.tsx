import Link from "next/link";
import { saveViewAction } from "@/app/actions";
import { ensureFixtureData, feed, listViews, sourcedProjects } from "@/lib/engine/memory";
import { formatIst } from "@/lib/time";
import { loadTaxonomy } from "@/lib/taxonomy";

export const dynamic = "force-dynamic";

export default async function FeedPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  ensureFixtureData();
  const projects = sourcedProjects();
  const query = await searchParams;
  const taxonomy = loadTaxonomy();
  const result = feed(query);
  const views = listViews();
  const scoredQuery = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value) scoredQuery.set(key, value);
  }
  const scoredCsv = new URLSearchParams(scoredQuery);
  scoredCsv.set("dataset", "scored");
  scoredCsv.set("format", "csv");
  const scoredExcel = new URLSearchParams(scoredQuery);
  scoredExcel.set("dataset", "scored");
  scoredExcel.set("format", "xls");
  return (
    <main>
      <h1 className="text-2xl font-semibold">Feed</h1>
      <p className="mt-1 text-sm text-slate-600">{result.total} scored items at or above {result.minScore}. Hard excludes stay off that list. Dates are IST.</p>
      <h2 className="mt-6 text-xl font-semibold">Projects</h2>
      <p className="mt-1 text-sm text-slate-600">{projects.length} petroleum and natural gas projects from the National Infrastructure Pipeline, highest estimated cost first. Each row links to the report the name and cost were taken from.</p>
      <div className="mt-2 flex gap-2 text-sm">
        <a className="rounded-md border border-slate-300 bg-white px-3 py-1" href="/feed/export?dataset=projects&format=csv">Export CSV</a>
        <a className="rounded-md border border-slate-300 bg-white px-3 py-1" href="/feed/export?dataset=projects&format=xls">Export Excel</a>
      </div>
      <div className="mt-3 space-y-2 md:hidden">
        {projects.map((item) => (
          <article key={item.id} className="rounded-lg border border-slate-200 bg-white p-3 text-sm">
            <Link href={`/items/${item.id}`} className="font-medium">{item.title}</Link>
            <p className="mt-1 text-slate-600">{item.org ?? "—"} · {item.stage ?? "—"} · {item.valueInrCrore ?? "—"} crore</p>
            {item.url ? <a className="mt-1 inline-block underline" href={item.url}>NIP Volume 3A</a> : null}
          </article>
        ))}
      </div>
      <div className="mt-3 hidden overflow-x-auto rounded-lg border border-slate-200 bg-white md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
            <tr>
              <th className="px-3 py-2 font-medium">Project</th>
              <th className="px-3 py-2 font-medium">Agency</th>
              <th className="px-3 py-2 font-medium">Stage</th>
              <th className="px-3 py-2 font-medium">Cost (crore)</th>
              <th className="px-3 py-2 font-medium">Source</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((item) => (
              <tr key={item.id} className="border-b border-slate-100 last:border-0">
                <td className="px-3 py-3">
                  <Link href={`/items/${item.id}`} className="font-medium hover:underline">{item.title}</Link>
                </td>
                <td className="px-3 py-3">{item.org ?? "—"}</td>
                <td className="px-3 py-3">{item.stage ?? "—"}</td>
                <td className="px-3 py-3">{item.valueInrCrore ?? "—"}</td>
                <td className="px-3 py-3">{item.url ? <a className="underline" href={item.url}>NIP Volume 3A</a> : "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h2 className="mt-8 text-xl font-semibold">Scored items</h2>
      <div className="mt-2 flex gap-2 text-sm">
        <a className="rounded-md border border-slate-300 bg-white px-3 py-1" href={`/feed/export?${scoredCsv.toString()}`}>Export CSV</a>
        <a className="rounded-md border border-slate-300 bg-white px-3 py-1" href={`/feed/export?${scoredExcel.toString()}`}>Export Excel</a>
      </div>
      <form className="mt-4 grid gap-3 rounded-md border border-slate-200 bg-white p-3 sm:grid-cols-2 md:grid-cols-4" method="get">
        <label className="text-sm">Type
          <select name="kind" defaultValue={query.kind ?? ""} className="mt-1 w-full rounded border border-slate-300 px-2 py-2 text-base">
            <option value="">Any</option>
            {["tender", "project", "news", "trade"].map((kind) => <option key={kind}>{kind}</option>)}
          </select>
        </label>
        <label className="text-sm">Sector
          <select name="application" defaultValue={query.application ?? ""} className="mt-1 w-full rounded border border-slate-300 px-2 py-2 text-base">
            <option value="">Any</option>
            {taxonomy.application_groups.map((group) => <option key={group.id} value={group.id}>{group.label}</option>)}
          </select>
        </label>
        <label className="text-sm">State
          <input name="state" defaultValue={query.state ?? ""} className="mt-1 w-full rounded border border-slate-300 px-2 py-2 text-base" />
        </label>
        <label className="text-sm">Pump type
          <select name="pump" defaultValue={query.pump ?? ""} className="mt-1 w-full rounded border border-slate-300 px-2 py-2 text-base">
            <option value="">Any</option>
            {Object.keys(taxonomy.pump_types).map((id) => <option key={id}>{id}</option>)}
          </select>
        </label>
        <label className="text-sm">Minimum score
          <input name="minScore" defaultValue={query.minScore ?? ""} placeholder={String(taxonomy.scoring.min_feed_score)} className="mt-1 w-full rounded border border-slate-300 px-2 py-2 text-base" />
        </label>
        <label className="text-sm">Closing within days
          <input name="withinDays" defaultValue={query.withinDays ?? ""} className="mt-1 w-full rounded border border-slate-300 px-2 py-2 text-base" />
        </label>
        <label className="text-sm">Sort
          <select name="sort" defaultValue={query.sort ?? "score"} className="mt-1 w-full rounded border border-slate-300 px-2 py-2 text-base">
            <option value="score">Score</option>
            <option value="closing">Closing date</option>
          </select>
        </label>
        <button className="self-end rounded-md bg-slate-900 px-3 py-2 text-sm text-white" type="submit">Apply</button>
      </form>
      <form action={saveViewAction} className="mt-3 flex flex-col gap-2 sm:flex-row">
        {["kind", "application", "state", "pump", "minScore", "withinDays", "sort"].map((key) => (
          <input key={key} type="hidden" name={key} value={query[key] ?? ""} />
        ))}
        <input name="name" placeholder="Save this view" className="w-full rounded border border-slate-300 px-2 py-2 text-base sm:w-auto" />
        <button className="rounded border border-slate-300 bg-white px-3 py-1 text-sm" type="submit">Save view</button>
      </form>
      <div className="mt-2 flex flex-wrap gap-3 text-sm">
        {views.map((view) => (
          <Link key={view.name} href={`/feed?${new URLSearchParams(view.filters).toString()}`}>{view.name}</Link>
        ))}
      </div>
      <div className="mt-4 space-y-2 md:hidden">
        {result.rows.map((item) => (
          <Link key={item.id} href={`/items/${item.id}`} className="block rounded-lg border border-slate-200 bg-white p-3 text-sm">
            <p className="font-medium">{item.title}</p>
            <p className="mt-1 capitalize text-slate-600">{item.kind} · {item.state ?? "—"} · {item.valueInrCrore ?? "—"} crore</p>
            <p className="font-medium">Score {item.finalScore == null ? "—" : item.finalScore.toFixed(1)} · {formatIst(item.closingAt)}</p>
          </Link>
        ))}
      </div>
      <div className="mt-4 hidden overflow-x-auto rounded-lg border border-slate-200 bg-white md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-slate-600">
            <tr>
              <th className="px-3 py-2 font-medium">Item</th>
              <th className="px-3 py-2 font-medium">Type</th>
              <th className="px-3 py-2 font-medium">Sector</th>
              <th className="px-3 py-2 font-medium">State</th>
              <th className="px-3 py-2 font-medium">Value (crore)</th>
              <th className="px-3 py-2 font-medium">Score</th>
              <th className="px-3 py-2 font-medium">Closing (IST)</th>
            </tr>
          </thead>
          <tbody>
            {result.rows.map((item) => (
              <tr key={item.id} className="border-b border-slate-100 last:border-0">
                <td className="px-3 py-3">
                  <Link href={`/items/${item.id}`} className="font-medium hover:underline">{item.title}</Link>
                  <p className="text-slate-500">{item.org ?? ""}</p>
                </td>
                <td className="px-3 py-3 capitalize">{item.kind}</td>
                <td className="px-3 py-3">{item.applicationGroupId ?? "—"}</td>
                <td className="px-3 py-3">{item.state ?? "—"}</td>
                <td className="px-3 py-3">{item.valueInrCrore ?? "—"}</td>
                <td className="px-3 py-3 font-medium">{item.finalScore == null ? "—" : item.finalScore.toFixed(1)}</td>
                <td className="px-3 py-3">{formatIst(item.closingAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
