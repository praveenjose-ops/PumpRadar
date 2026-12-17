"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["Market intelligence", "/market"],
  ["Feed", "/feed"],
  ["Competition", "/competition"],
  ["Industries", "/industries"],
  ["Growing Segments", "/growing-segments"],
  ["Projects", "/projects"],
  ["Alerts", "/alerts"],
  ["Brief", "/briefs"],
];

const roots = ["/market", "/feed", "/competition", "/industries", "/growing-segments", "/upcoming", "/projects", "/alerts", "/briefs", "/items"];

export function MarketNav() {
  const path = usePathname();
  if (!roots.some((root) => path === root || path.startsWith(`${root}/`))) return null;
  return (
    <nav className="border-t border-white/10 bg-white" aria-label="PumpRadar">
      <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-3 py-2 text-sm">
        {links.map(([label, href]) => {
          const on = path === href || path.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              href={href}
              className={`shrink-0 whitespace-nowrap rounded-full px-3 py-2 ${on ? "bg-slate-900 text-white" : "text-slate-700"}`}
            >
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
