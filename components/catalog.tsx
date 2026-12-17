import Link from "next/link";

export type CatalogItem = { title: string; detail: string; href: string };
export type CatalogShelf = { id: string; title: string; items: CatalogItem[] };

export function Catalog({ query, shelves }: { query: string; shelves: CatalogShelf[] }) {
  const needle = query.trim().toLowerCase();
  const visible = shelves
    .map((shelf) => ({
      ...shelf,
      items: shelf.items.filter((item) => !needle || `${item.title} ${item.detail} ${shelf.title}`.toLowerCase().includes(needle)),
    }))
    .filter((shelf) => shelf.items.length > 0);

  return (
    <div>
      {needle ? null : (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {shelves.map((shelf) => (
            <a key={shelf.id} href={`#${shelf.id}`} className="shrink-0 rounded-full bg-white px-3 py-2 text-sm text-slate-800 shadow-sm">{shelf.title}</a>
          ))}
        </div>
      )}
      {visible.length === 0 ? <p className="mt-6 text-sm text-slate-600">No results for “{query.trim()}”.</p> : null}
      {visible.map((shelf) => (
        <section key={shelf.id} id={shelf.id} className="mt-5 scroll-mt-28">
          <h2 className="text-lg font-medium">{shelf.title}</h2>
          <div className="mt-2 space-y-2">
            {shelf.items.map((item) => (
              <Link key={`${shelf.id}-${item.href}-${item.title}`} href={item.href} className="block rounded-md bg-white px-4 py-3 shadow-sm">
                <p className="text-xs text-slate-500">{shelf.title}</p>
                <p className="mt-0.5 font-medium">{item.title}</p>
                <p className="mt-1 text-sm text-slate-600">{item.detail}</p>
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
