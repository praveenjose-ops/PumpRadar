import Link from "next/link";
import { competitionReport, ensureFixtureData } from "@/lib/engine/memory";
import { marketSections } from "@/lib/sales/library";
import { formatIst } from "@/lib/time";

export const dynamic = "force-dynamic";

export default function CompetitionPage() {
  ensureFixtureData();
  const groups = competitionReport();
  return (
    <main>
      <h1 className="text-2xl font-semibold">Market intelligence</h1>
      <div className="mt-3 flex gap-2 overflow-x-auto">
        {marketSections.map((section) => (
          <Link key={section.href} href={section.href} className="shrink-0 rounded-full bg-white px-3 py-2 text-sm shadow-sm">{section.title}</Link>
        ))}
      </div>
      <h2 className="mt-6 text-lg font-medium">Competition</h2>
      <p className="mt-1 max-w-3xl text-sm text-slate-600">
        Competitor news is limited to new product introductions, new releases, and new wins. Other mentions stay off this page.
      </p>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {groups.map((group) => (
          <section key={group.id} className="rounded-lg border border-slate-200 bg-white p-4">
            <h2 className="font-medium">{group.label}</h2>
            <p className="mt-1 text-sm text-slate-500">{group.items.length}</p>
            <ul className="mt-3 space-y-3">
              {group.items.length === 0 ? <li className="text-sm text-slate-500">None in the current set.</li> : null}
              {group.items.map((item) => (
                <li key={item.id} className="text-sm">
                  <Link href={`/items/${item.id}`} className="font-medium hover:underline">{item.title}</Link>
                  <p className="text-slate-600">{item.competitor} · {item.state ?? "—"} · {formatIst(item.publishedAt)}</p>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
