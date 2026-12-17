import Link from "next/link";

const links = [
  ["Feed", "/feed"],
  ["Competition", "/competition"],
  ["Industries", "/industries"],
  ["Growing Segments", "/growing-segments"],
  ["Projects", "/projects"],
  ["Alerts", "/alerts"],
  ["Brief", "/briefs"],
  ["Imports", "/imports"],
  ["Pipeline", "/pipeline"],
  ["Admin", "/admin"],
];

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <div>
            <Link href="/" className="font-semibold">PumpRadar (IDEX)</Link>
            <p className="text-xs text-slate-500">Date updated: 17 Dec 2026</p>
          </div>
          <nav className="flex flex-wrap gap-3 text-sm text-slate-700">
            {links.map(([label, href]) => (
              <Link key={href} href={href} className="hover:text-slate-950">{label}</Link>
            ))}
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-6">{children}</div>
    </div>
  );
}
