import { specifications } from "@/lib/sales/library";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function SpecPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const spec = specifications.find((item) => item.slug === slug);
  if (!spec) notFound();
  return (
    <main>
      <p className="text-xs text-slate-500">Technical specification</p>
      <h1 className="mt-1 text-2xl font-semibold">{spec.title}</h1>
      <ul className="mt-4 space-y-2 rounded-md bg-white p-4 text-sm text-slate-700 shadow-sm">
        {spec.points.map((point) => <li key={point}>{point}</li>)}
      </ul>
      {spec.pdf ? (
        <a href={spec.pdf} className="mt-4 block rounded-md bg-teal-700 px-4 py-3 text-center text-sm font-medium text-white">Open the specification PDF</a>
      ) : (
        <a href={spec.source} target="_blank" rel="noreferrer" className="mt-4 block rounded-md bg-teal-700 px-4 py-3 text-center text-sm font-medium text-white">Open the maker page</a>
      )}
    </main>
  );
}
