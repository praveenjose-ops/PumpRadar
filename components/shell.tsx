import Link from "next/link";

const links = [
  ["Feed", "/feed"],
  ["Competition", "/competition"],
  ["Industries", "/industries"],
  ["Growing Segments", "/growing-segments"],
  ["Projects", "/projects"],
  ["Alerts", "/alerts"],
  ["Brief", "/briefs"],
];

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="shrink-0">
            <Link href="/" className="font-semibold">PumpRadar (IDEX)</Link>
            <p className="text-xs text-slate-500">Date updated: 17 Dec 2026</p>
          </div>
          <nav className="flex gap-3 overflow-x-auto text-sm text-slate-700">
            {links.map(([label, href]) => (
              <Link key={href} href={href} className="shrink-0 whitespace-nowrap hover:text-slate-950">{label}</Link>
            ))}
          </nav>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-4 py-6">{children}</div>
    </div>
  );
}
