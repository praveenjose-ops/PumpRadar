import type { MarketChart } from "@/lib/markets/charts";

const fills = ["#0f766e", "#155e75", "#1d4ed8", "#b45309", "#334155"];

function Marked({ text }: { text: string }) {
  const parts = text.split(/(\bimpact\b)/gi);
  return parts.map((part, index) =>
    /^impact$/i.test(part) ? (
      <span key={index} className="font-bold underline">{part}</span>
    ) : (
      part
    ),
  );
}

function Source({ chart }: { chart: MarketChart }) {
  return (
    <a className="text-xs text-slate-500 underline" href={chart.href}>
      {chart.source}
    </a>
  );
}

function Bars({ chart }: { chart: Extract<MarketChart, { kind: "bars" }> }) {
  const max = Math.max(...chart.points.map((point) => point.value), 1);
  return (
    <figure className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <figcaption className="text-sm font-medium">{chart.title}</figcaption>
      <p className="text-xs text-slate-500">{chart.unit}</p>
      <div className="mt-4 flex h-44 items-end gap-3">
        {chart.points.map((point, index) => (
          <div key={point.label} className="flex h-full min-w-0 flex-1 flex-col justify-end">
            <p className="text-center text-xs font-medium text-slate-800">{point.display}</p>
            <div
              className="mt-1 rounded-t"
              style={{
                height: `${Math.max(10, (point.value / max) * 112)}px`,
                background: fills[index % fills.length],
              }}
            />
            <p className="mt-2 break-words text-center text-xs leading-tight text-slate-600">{point.label}</p>
          </div>
        ))}
      </div>
      {chart.note ? <p className="mt-3 text-xs text-slate-500"><Marked text={chart.note} /></p> : null}
      <div className="mt-2"><Source chart={chart} /></div>
    </figure>
  );
}

function Meter({ chart }: { chart: Extract<MarketChart, { kind: "meter" }> }) {
  const width = Math.max(0, Math.min(100, chart.value));
  return (
    <figure className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <figcaption className="text-sm font-medium">{chart.title}</figcaption>
      <p className="mt-3 text-2xl font-semibold text-teal-800">{chart.display}</p>
      <p className="text-xs text-slate-600">{chart.label}</p>
      <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
        <div className="h-full rounded-full bg-teal-700" style={{ width: `${width}%` }} />
      </div>
      {chart.note ? <p className="mt-3 text-xs text-slate-500"><Marked text={chart.note} /></p> : null}
      <div className="mt-2"><Source chart={chart} /></div>
    </figure>
  );
}

function Facts({ chart }: { chart: Extract<MarketChart, { kind: "facts" }> }) {
  return (
    <figure className="rounded-lg border border-slate-200 bg-slate-50 p-4">
      <figcaption className="text-sm font-medium">{chart.title}</figcaption>
      <dl className="mt-3 grid gap-3 sm:grid-cols-2">
        {chart.facts.map((fact) => (
          <div key={fact.label} className="rounded-md border border-slate-200 bg-white px-3 py-2">
            <dt className="text-xs text-slate-500">{fact.label}</dt>
            <dd className="mt-1 text-sm font-semibold text-slate-900">{fact.value}</dd>
          </div>
        ))}
      </dl>
      {chart.note ? <p className="mt-3 text-xs text-slate-500"><Marked text={chart.note} /></p> : null}
      <div className="mt-2"><Source chart={chart} /></div>
    </figure>
  );
}

export function MarketCharts({ charts }: { charts: MarketChart[] }) {
  if (charts.length === 0) return null;
  return (
    <div className="mt-5 grid gap-3 lg:grid-cols-2">
      {charts.map((chart) => {
        if (chart.kind === "bars") return <Bars key={chart.title} chart={chart} />;
        if (chart.kind === "meter") return <Meter key={chart.title} chart={chart} />;
        return <Facts key={chart.title} chart={chart} />;
      })}
    </div>
  );
}
