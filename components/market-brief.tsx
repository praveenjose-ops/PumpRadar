import Link from "next/link";
import { MarketCharts } from "@/components/market-charts";
import type { MarketBrief, SourcePoint } from "@/lib/markets/briefs";
import { marketCharts } from "@/lib/markets/charts";

function Points({ rows }: { rows: SourcePoint[] }) {
  return (
    <ul className="mt-2 space-y-3">
      {rows.map((row) => (
        <li key={row.text} className="text-sm text-slate-800">
          {row.text}{" "}
          <a className="text-slate-500 underline" href={row.href}>{row.source}</a>
        </li>
      ))}
    </ul>
  );
}

const sections: { key: keyof Pick<MarketBrief, "macro" | "quarter" | "forecast" | "trends" | "news" | "policies" | "projects">; label: string }[] = [
  { key: "macro", label: "Industry macro" },
  { key: "quarter", label: "Quarter" },
  { key: "forecast", label: "Forecast for the year" },
  { key: "trends", label: "Trends" },
  { key: "news", label: "News" },
  { key: "policies", label: "Policies" },
  { key: "projects", label: "Project opportunity tracker" },
];

export function MarketBriefView({
  title,
  intro,
  briefs,
  basePath,
  active,
}: {
  title: string;
  intro: string;
  briefs: MarketBrief[];
  basePath: string;
  active: MarketBrief;
}) {
  return (
    <main>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h1 className="text-2xl font-semibold">{title}</h1>
        {basePath === "/industries" ? (
          <a className="w-full rounded-md border border-slate-900 bg-slate-900 px-3 py-3 text-center text-sm text-white sm:w-auto" href="/industries/pptx">
            PowerPoint summary, 3 slides
          </a>
        ) : null}
      </div>
      <p className="mt-1 max-w-3xl text-sm text-slate-600">{intro}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {briefs.map((brief) => (
          <Link
            key={brief.id}
            href={`${basePath}?segment=${brief.id}`}
            className={`rounded-full border px-3 py-1 text-sm ${brief.id === active.id ? "border-slate-900 bg-slate-900 text-white" : "border-slate-300 bg-white"}`}
          >
            {brief.name}
          </Link>
        ))}
      </div>
      <article className="mt-6 rounded-lg border border-slate-200 bg-white p-4">
        <h2 className="text-xl font-semibold">{active.name}</h2>
        <p className="mt-1 text-sm text-slate-600">{active.summary}</p>
        <h3 className="mt-4 text-sm font-medium uppercase tracking-wide text-slate-500">Key highlights</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
          {active.highlights.map((line) => <li key={line}>{line}</li>)}
        </ul>
        <MarketCharts charts={marketCharts[active.id] ?? []} />
        {sections.map((section) => (
          <section key={section.key} className="mt-5">
            <h3 className="font-medium">{section.label}</h3>
            <Points rows={active[section.key]} />
          </section>
        ))}
        <section className="mt-5">
          <h3 className="font-medium">Takeaways</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {active.takeaways.map((line) => <li key={line}>{line}</li>)}
          </ul>
          <p className="mt-2 text-xs text-slate-500">Takeaways are a PumpRadar (IDEX) reading of the IBEF points above. The figures themselves are IBEF’s.</p>
        </section>
        <section className="mt-5">
          <h3 className="font-medium">References</h3>
          <ul className="mt-2 space-y-1 text-sm">
            {active.references.map((ref) => (
              <li key={ref.href}><a className="underline" href={ref.href}>{ref.title}</a></li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  );
}
