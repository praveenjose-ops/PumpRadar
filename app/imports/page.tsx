import { mappingAction, projectImportAction, tradeImportAction } from "@/app/actions";
import { PROJECT_FIELDS, TRADE_FIELDS } from "@/lib/trade";
import { currentMappings } from "@/lib/engine/memory";

export default function ImportsPage() {
  const saved = currentMappings();
  return (
    <main className="space-y-8">
      <h1 className="text-2xl font-semibold">Imports</h1>
      <p className="text-sm text-slate-600">Column names are saved per source. Trade accepts only the four PD HS codes. 841320 is stored and kept out of the trend.</p>
      {[{ key: "trade", fields: TRADE_FIELDS }, { key: "projects", fields: PROJECT_FIELDS }].map((source) => (
        <form key={source.key} action={mappingAction} className="rounded-md border border-slate-200 bg-white p-3">
          <h2 className="font-medium">{source.key} column mapping</h2>
          <input type="hidden" name="sourceKey" value={source.key} />
          <div className="mt-2 grid gap-2 md:grid-cols-3">
            {source.fields.map((field) => (
              <label key={field} className="text-sm">{field}
                <input name={field} defaultValue={saved.find((row) => row.sourceKey === source.key)?.mapping[field] ?? field} className="mt-1 w-full rounded border border-slate-300 px-2 py-1" />
              </label>
            ))}
          </div>
          <button className="mt-3 rounded border border-slate-300 px-3 py-1 text-sm" type="submit">Save mapping</button>
        </form>
      ))}
      <form action={tradeImportAction} className="rounded-md border border-slate-200 bg-white p-3">
        <h2 className="font-medium">Trade CSV</h2>
        <textarea name="csv" rows={6} className="mt-2 w-full rounded border border-slate-300 p-2 font-mono text-sm" defaultValue={"hs_code,period,country,value_usd,quantity\n841350,2026-10,World,4200000,900\n841350,2026-11,World,4600000,940\n841330,2026-11,World,100,1\n"} />
        <button className="mt-2 rounded bg-slate-900 px-3 py-1 text-sm text-white" type="submit">Import trade</button>
      </form>
      <form action={projectImportAction} className="rounded-md border border-slate-200 bg-white p-3">
        <h2 className="font-medium">Project CSV</h2>
        <textarea name="csv" rows={5} className="mt-2 w-full rounded border border-slate-300 p-2 font-mono text-sm" defaultValue={"name,promoter,sector,state,capex,stage,completion\nBarmer dosing package,HPCL,refinery,Rajasthan,12,FEED,2028\n"} />
        <button className="mt-2 rounded bg-slate-900 px-3 py-1 text-sm text-white" type="submit">Import projects</button>
      </form>
    </main>
  );
}
