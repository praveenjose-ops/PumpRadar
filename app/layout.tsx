import type { Metadata, Viewport } from "next";
import { Shell } from "@/components/shell";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#131921",
};

export const metadata: Metadata = {
  title: "PumpRadar",
  description: "Sales library and market intelligence for positive-displacement pump teams in India.",
  applicationName: "PumpRadar",
  appleWebApp: { capable: true, title: "PumpRadar", statusBarStyle: "default" },
  robots: { index: false, follow: false, nocache: true, noarchive: true, nosnippet: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased">
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
