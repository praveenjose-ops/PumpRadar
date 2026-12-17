import Link from "next/link";
import { snapshot } from "@/lib/engine/memory";

export default function HomePage() {
  const stats = snapshot();
  return (
    <main>
      <p className="text-sm uppercase tracking-wide text-slate-500">Store: {stats.mode}</p>
      <h1 className="mt-2 text-3xl font-semibold">Positive-displacement pump intelligence</h1>
      <p className="mt-3 max-w-2xl text-slate-700">
        {stats.items} items in the local working set. Scores, alerts, and the Monday brief are built only from stored items.
        Postgres migrations are in drizzle/ for a large deployment. This screen reads the local file store.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/pipeline" className="rounded-md bg-slate-900 px-4 py-2 text-sm text-white">Run fixture pipeline</Link>
        <Link href="/feed" className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm">Open feed</Link>
      </div>
    </main>
  );
}
