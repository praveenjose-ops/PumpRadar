import { runPipelineAction } from "@/app/actions";
import { CAPTCHA_GATED_SOURCES } from "@/lib/compliance";
import { snapshot } from "@/lib/engine/memory";

export default function PipelinePage() {
  const stats = snapshot();
  return (
    <main>
      <h1 className="text-2xl font-semibold">Pipeline</h1>
      <p className="mt-2 max-w-2xl text-slate-700">
        Ingests the fixture tenders, projects, news, and trade rows, enriches them, builds alerts, and stores a brief.
        Running it again does not duplicate source ids. CAPTCHA-gated sources are not contacted.
      </p>
      <form action={runPipelineAction} className="mt-4">
        <button className="rounded-md bg-slate-900 px-4 py-2 text-sm text-white" type="submit">Run fixture pipeline</button>
      </form>
      <h2 className="mt-8 text-lg font-medium">Unsupported sources</h2>
      <ul className="mt-2 list-disc pl-5 text-sm text-slate-700">
        {CAPTCHA_GATED_SOURCES.map((source) => <li key={source}>{source}</li>)}
      </ul>
      <h2 className="mt-8 text-lg font-medium">Recent runs</h2>
      <ul className="mt-2 space-y-2 text-sm">
        {stats.runs.map((run) => (
          <li key={run.id} className="rounded-md border border-slate-200 bg-white px-3 py-2">
            {run.job} · {run.status} · inserted {run.counts.inserted ?? 0} · items {run.counts.items ?? 0}
          </li>
        ))}
      </ul>
    </main>
  );
}
