import { Factory, FileText, Layers, LineChart, Presentation } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { currentSession } from "@/lib/auth/current";
import { allows, type Permission } from "@/lib/auth/roles";
import { MarketNav } from "./market-nav";
import { KeepLibrary } from "./phone-library";
import { SearchBox } from "./search-box";

const tabs: { label: string; href: string; icon: typeof Factory; permission: Permission | null }[] = [
  { label: "Presentations", href: "/#presentations", icon: Presentation, permission: "presentations" },
  { label: "Tech Specs", href: "/#specifications", icon: FileText, permission: "specifications" },
  { label: "Product Families", href: "/#families", icon: Layers, permission: "families" },
  { label: "Industries", href: "/#industries", icon: Factory, permission: "industries" },
  { label: "Market Intelligence", href: "/competition", icon: LineChart, permission: null },
];

export async function Shell({ children }: { children: React.ReactNode }) {
  const session = await currentSession();
  if (!session) return <div className="min-h-screen bg-[#eaeded]">{children}</div>;
  const visible = tabs.filter((tab) => tab.permission === null || allows(session.role, tab.permission));
  const showMarketNav = allows(session.role, "market");

  return (
    <div className="min-h-screen bg-[#eaeded]">
      <KeepLibrary />
      <div className="sticky top-0 z-30">
      <header className="bg-[#131921] text-white">
        <div className="mx-auto max-w-6xl px-3 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
          <div className="flex items-baseline justify-between gap-3">
            <Link href="/" className="text-lg font-semibold">PumpRadar</Link>
            <Link href="/account" className="shrink-0 text-sm text-white">Account</Link>
          </div>
          <Suspense fallback={<div className="mt-2 h-11 rounded-md bg-white/10" />}>
            <SearchBox />
          </Suspense>
        </div>
      </header>
      {showMarketNav ? <MarketNav /> : null}
      </div>
      <div className="mx-auto max-w-6xl px-3 pb-24 pt-4">{children}</div>
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)]">
        <ul className="mx-auto flex max-w-6xl">
          {visible.map((tab) => (
            <li key={tab.href} className="min-w-0 flex-1">
              <Link href={tab.href} className="flex flex-col items-center gap-1 px-0.5 py-2 text-center text-[10px] leading-tight text-slate-700">
                <tab.icon aria-hidden="true" className="h-5 w-5" />
                {tab.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
