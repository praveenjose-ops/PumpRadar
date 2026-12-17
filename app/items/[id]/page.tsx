import Link from "next/link";
import { notFound } from "next/navigation";
import { feedbackAction } from "@/app/actions";
import { getItem } from "@/lib/engine/memory";
import { formatIst } from "@/lib/time";

export default async function ItemPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const found = getItem(id);
  if (!found) notFound();
  const { item, related } = found;
  return (
    <main className="grid gap-6 md:grid-cols-[2fr_1fr]">
      <article className="rounded-md border border-slate-200 bg-white p-4">
        <p className="text-sm text-slate-500">{item.kind} · {item.sourceKey}</p>
        <h1 className="mt-1 text-2xl font-semibold">{item.title}</h1>
        <p className="mt-3 whitespace-pre-wrap text-slate-800">{item.body}</p>
        <dl className="mt-4 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
          <dt>Organisation</dt><dd>{item.org ?? "—"}</dd>
          <dt>State</dt><dd>{item.state ?? "—"}</dd>
          <dt>Value</dt><dd>{item.valueInrCrore ?? "—"} crore {item.sourceValue ? `(${item.sourceValue})` : ""}</dd>
          <dt>Closing (IST)</dt><dd>{formatIst(item.closingAt)}</dd>
          <dt>Score</dt><dd>{item.finalScore?.toFixed(1) ?? "—"} (rule {item.ruleScore?.toFixed(1) ?? "—"}, model {item.llmRelevance?.toFixed(1) ?? "—"})</dd>
          <dt>Stage</dt><dd>{item.stage ?? "—"}</dd>
        </dl>
        <p className="mt-4 text-sm"><span className="font-medium">Rationale. </span>{item.rationale} Model {item.modelVersion}. Taxonomy {item.taxonomyVersion}.</p>
        {item.url ? <p className="mt-2 text-sm"><a className="underline" href={item.url}>Raw source link</a></p> : null}
        <div className="mt-4 flex flex-wrap gap-2">
          {(["relevant", "not_relevant", "won", "lost"] as const).map((label) => (
            <form key={label} action={feedbackAction}>
              <input type="hidden" name="itemId" value={item.id} />
              <input type="hidden" name="label" value={label} />
              <button className="rounded border border-slate-300 px-3 py-1 text-sm" type="submit">{label.replace("_", " ")}</button>
            </form>
          ))}
        </div>
      </article>
      <aside>
        <h2 className="font-medium">Related</h2>
        <ul className="mt-2 space-y-2 text-sm">
          {related.map((row) => <li key={row.id}><Link href={`/items/${row.id}`}>{row.title}</Link></li>)}
        </ul>
        <h2 className="mt-4 font-medium">Entities</h2>
        <p className="mt-1 text-sm text-slate-700">{item.org ?? "No organisation on the raw item."}</p>
      </aside>
    </main>
  );
}
