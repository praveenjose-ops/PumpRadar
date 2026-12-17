import { learnAction } from "@/app/actions";
import { snapshot } from "@/lib/engine/memory";

export default function AdminPage() {
  const stats = snapshot();
  return (
    <main>
      <h1 className="text-2xl font-semibold">Admin</h1>
      <p className="mt-1 text-sm text-slate-600">Store {stats.mode}. Enrichment failures {stats.failed}. LLM cost this week USD {stats.llmCostUsd} because the taxonomy matcher does not call a model.</p>
      <p className="mt-2 text-sm">Mean final score {stats.meanScore.toFixed(1)}. Items {stats.items}.</p>
      <h2 className="mt-6 font-medium">Ingestion volume</h2>
      <ul className="mt-2 text-sm">{Object.entries(stats.counts).map(([source, count]) => <li key={source}>{source}: {count}</li>)}</ul>
      <h2 className="mt-6 font-medium">Dead letters</h2>
      <ul className="mt-2 text-sm">{stats.deadLetters.map((row) => <li key={row.id}>{row.source}: {row.error}</li>)}</ul>
      <form action={learnAction} className="mt-6">
        <button className="rounded border border-slate-300 bg-white px-3 py-1 text-sm" type="submit">Fit weight proposal from feedback</button>
      </form>
      <ul className="mt-2 text-sm">
        {stats.proposals.map((row) => <li key={row.at}>{row.sampleSize} labels. {JSON.stringify(row.proposal)}</li>)}
      </ul>
      <h2 className="mt-6 font-medium">Collector review</h2>
      <ul className="mt-2 space-y-2 text-sm">
        {stats.risks.map((risk) => <li key={risk.source}><span className="font-medium">{risk.level}. </span>{risk.detail}</li>)}
      </ul>
    </main>
  );
}
