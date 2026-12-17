import { families } from "@/lib/sales/library";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function FamilyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const family = families.find((item) => item.slug === slug);
  if (!family) notFound();
  const links = family.links ?? [{ title: family.title, detail: family.detail, href: family.source }];
  return (
    <main>
      <p className="text-xs text-slate-500">Product family</p>
      <h1 className="mt-1 text-2xl font-semibold">{family.title}</h1>
      <p className="mt-2 text-sm text-slate-600">{family.detail}</p>
      <ul className="mt-4 space-y-2">
        {links.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noreferrer" className="block rounded-md bg-white px-4 py-4 shadow-sm active:bg-slate-50">
              <p className="font-medium">{link.title}</p>
              <p className="mt-1 text-sm text-slate-600">{link.detail}</p>
              <p className="mt-2 text-sm font-medium text-teal-800">Open the website</p>
            </a>
          </li>
        ))}
      </ul>
    </main>
  );
}
