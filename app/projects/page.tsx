import Link from "next/link";
import { projectsByStage } from "@/lib/engine/memory";

export default function ProjectsPage() {
  const columns = projectsByStage();
  return (
    <main>
      <h1 className="text-2xl font-semibold">Projects</h1>
      <div className="mt-4 grid gap-3 md:grid-cols-4">
        {columns.map((column) => (
          <section key={column.stage} className="rounded-md border border-slate-200 bg-white p-3">
            <h2 className="text-sm font-medium uppercase tracking-wide text-slate-500">{column.stage.replaceAll("_", " ")}</h2>
            <ul className="mt-2 space-y-2 text-sm">
              {column.items.map((item) => (
                <li key={item.id}><Link href={`/items/${item.id}`}>{item.title}</Link><p className="text-slate-500">{item.state} · {item.valueInrCrore ?? "—"} crore</p></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
