import Link from "next/link";
import { competitionReport, latestBrief } from "@/lib/engine/memory";
import { formatIst } from "@/lib/time";

export default function BriefPage() {
  const brief = latestBrief();
  if (!brief) {
    return <main><h1 className="text-2xl font-semibold">Weekly brief</h1><p className="mt-2">Run the pipeline first.</p></main>;
  }
  const { payload } = brief;
  const competition = competitionReport();
  return (
    <main>
      <h1 className="text-2xl font-semibold">Weekly brief</h1>
      <p className="mt-1 text-sm text-slate-600">{payload.territory}. {payload.territoryNote}</p>
      <p className="mt-2 text-sm"><Link className="underline" href="/briefs/pdf">Download PDF</Link></p>
      <h2 className="mt-6 font-medium">Top tenders</h2>
      <ol className="mt-2 list-decimal pl-5 text-sm">
        {payload.tenders.map((item) => (
          <li key={item.id}>{item.title}. Closing {formatIst(item.closingAt)}. {item.url ? <a href={item.url}>{item.url}</a> : null}</li>
        ))}
      </ol>
      <h2 className="mt-6 font-medium">Projects</h2>
      <ul className="mt-2 list-disc pl-5 text-sm">
        {payload.projects.map((item) => (
          <li key={item.id}>{item.title}. Stage {item.stage ?? "unset"}. Pumps {item.pumpTypes.join(", ") || "none named in the text"}. {item.url}</li>
        ))}
      </ul>
      <h2 className="mt-6 font-medium">Competition</h2>
      <p className="mt-1 text-sm text-slate-600">New product introductions, new releases, and new wins.</p>
      {competition.map((group) => (
        <section key={group.id} className="mt-4">
          <h3 className="text-sm font-medium">{group.label}</h3>
          <ul className="mt-2 list-disc pl-5 text-sm">
            {group.items.length === 0 ? <li>None this week.</li> : group.items.map((item) => (
              <li key={item.id}>{item.competitor}: {item.title}. {item.url}</li>
            ))}
          </ul>
        </section>
      ))}
      <h2 className="mt-6 font-medium">HS trade trend</h2>
      <p className="text-sm text-slate-600">841320 is excluded.</p>
      <ul className="mt-2 text-sm">
        {payload.tradeTrend.map((point) => (
          <li key={`${point.hsCode}-${point.period}-${point.country}`}>{point.hsCode} {point.period} {point.country}: USD {point.valueUsd}. MoM {point.mom ?? "—"}. YoY {point.yoy ?? "—"}.</li>
        ))}
      </ul>
      <h2 className="mt-6 font-medium">3 actions this week</h2>
      <ol className="mt-2 list-decimal pl-5 text-sm">
        {payload.actions.map((action) => <li key={action}>{action}</li>)}
      </ol>
    </main>
  );
}
