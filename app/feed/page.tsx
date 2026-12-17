import Link from "next/link";
import { saveViewAction } from "@/app/actions";
import { feed, listViews } from "@/lib/engine/memory";
import { formatIst } from "@/lib/time";
import { loadTaxonomy } from "@/lib/taxonomy";

export default async function FeedPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const query = await searchParams;
  const taxonomy = loadTaxonomy();
  const result = feed(query);
  const views = listViews();
  return (
    <main>
      <h1 className="text-2xl font-semibold">Feed</h1>
      <p className="mt-1 text-sm text-slate-600">{result.total} items at or above {result.minScore}. Hard excludes stay off this list. Dates are IST.</p>
      <form className="mt-4 grid gap-3 rounded-md border border-slate-200 bg-white p-3 md:grid-cols-4" method="get">
        <label className="text-sm">Type
          <select name="kind" defaultValue={query.kind ?? ""} className="mt-1 w-full rounded border border-slate-300 px-2 py-1">
            <option value="">Any</option>
            {["tender", "project", "news", "trade"].map((kind) => <option key={kind}>{kind}</option>)}
          </select>
        </label>
        <label className="text-sm">Sector
          <select name="application" defaultValue={query.application ?? ""} className="mt-1 w-full rounded border border-slate-300 px-2 py-1">
            <option value="">Any</option>
            {taxonomy.application_groups.map((group) => <option key={group.id} value={group.id}>{group.label}</option>)}
          </select>
        </label>
        <label className="text-sm">State
          <input name="state" defaultValue={query.state ?? ""} className="mt-1 w-full rounded border border-slate-300 px-2 py-1" />
        </label>
        <label className="text-sm">Pump type
          <select name="pump" defaultValue={query.pump ?? ""} className="mt-1 w-full rounded border border-slate-300 px-2 py-1">
            <option value="">Any</option>
            {Object.keys(taxonomy.pump_types).map((id) => <option key={id}>{id}</option>)}
          </select>
        </label>
        <label className="text-sm">Minimum score
          <input name="minScore" defaultValue={query.minScore ?? ""} placeholder={String(taxonomy.scoring.min_feed_score)} className="mt-1 w-full rounded border border-slate-300 px-2 py-1" />
        </label>
        <label className="text-sm">Closing within days
          <input name="withinDays" defaultValue={query.withinDays ?? ""} className="mt-1 w-full rounded border border-slate-300 px-2 py-1" />
        </label>
        <label className="text-sm">Sort
          <select name="sort" defaultValue={query.sort ?? "score"} className="mt-1 w-full rounded border border-slate-300 px-2 py-1">
            <option value="score">Score</option>
            <option value="closing">Closing date</option>
          </select>
        </label>
        <button className="self-end rounded-md bg-slate-900 px-3 py-2 text-sm text-white" type="submit">Apply</button>
      </form>
      <form action={saveViewAction} className="mt-3 flex gap-2">
        {["kind", "application", "state", "pump", "minScore", "withinDays", "sort"].map((key) => (
          <input key={key} type="hidden" name={key} value={query[key] ?? ""} />
        ))}
        <input name="name" placeholder="Save this view" className="rounded border border-slate-300 px-2 py-1 text-sm" />
        <button className="rounded border border-slate-300 bg-white px-3 py-1 text-sm" type="submit">Save view</button>
      </form>
      <div className="mt-2 flex gap-3 text-sm">
        {views.map((view) => (
          <Link key={view.name} href={`/feed?${new URLSearchParams(view.filters).toString()}`}>{view.name}</Link>
        ))}
      </div>
      <ul className="mt-4 divide-y divide-slate-200 rounded-md border border-slate-200 bg-white">
        {result.rows.map((item) => (
          <li key={item.id} className="grid gap-1 px-3 py-3 md:grid-cols-[1fr_8rem_8rem]">
            <div>
              <Link href={`/items/${item.id}`} className="font-medium">{item.title}</Link>
              <p className="text-sm text-slate-600">{item.kind} · {item.state ?? "—"} · {item.applicationGroupId ?? "unmatched"} · {item.org ?? ""}</p>
            </div>
            <p className="text-sm">{item.finalScore == null ? "—" : item.finalScore.toFixed(1)}</p>
            <p className="text-sm">{formatIst(item.closingAt)}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}
