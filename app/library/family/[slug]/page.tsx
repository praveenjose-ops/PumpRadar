import { families } from "@/lib/sales/library";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function FamilyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const family = families.find((item) => item.slug === slug);
  if (!family) notFound();
  return (
    <main>
      <p className="text-xs text-slate-500">Product family</p>
      <h1 className="mt-1 text-2xl font-semibold">{family.title}</h1>
      <ul className="mt-4 space-y-2 rounded-md bg-white p-4 text-sm text-slate-700 shadow-sm">
        {family.points.map((point) => <li key={point}>{point}</li>)}
      </ul>
      {family.pdf ? (
        <a href={family.pdf} className="mt-4 block rounded-md bg-teal-700 px-4 py-3 text-center text-sm font-medium text-white">Open the specification PDF</a>
      ) : (
        <a href={family.source} target="_blank" rel="noreferrer" className="mt-4 block rounded-md bg-teal-700 px-4 py-3 text-center text-sm font-medium text-white">Open the maker page</a>
      )}
    </main>
  );
}
