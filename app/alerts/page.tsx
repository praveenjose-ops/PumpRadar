import Link from "next/link";
import { listAlerts } from "@/lib/engine/memory";

export default function AlertsPage() {
  const alerts = listAlerts();
  const instant = alerts.filter((alert) => alert.kind !== "digest");
  const digest = alerts.filter((alert) => alert.kind === "digest");
  return (
    <main>
      <h1 className="text-2xl font-semibold">Alerts</h1>
      <p className="mt-2 text-sm text-slate-600">The Monday mail is set for 10:00 IST to pjose@idexcorp.com. It sends after a Resend key and a verified from-address are added. The list below is the stored digest.</p>
      <h2 className="mt-6 font-medium">Instant</h2>
      <ul className="mt-2 space-y-2">
        {instant.map((alert) => (
          <li key={alert.id} className="rounded border border-slate-200 bg-white px-3 py-2 text-sm">
            <Link href={`/items/${alert.itemId}`}>{alert.item?.title ?? alert.itemId}</Link>
            <p className="text-slate-600">{alert.reason}</p>
          </li>
        ))}
      </ul>
      <h2 className="mt-6 font-medium">Weekly digest</h2>
      <ul className="mt-2 space-y-2">
        {digest.slice(0, 30).map((alert) => (
          <li key={alert.id} className="text-sm"><Link href={`/items/${alert.itemId}`}>{alert.item?.title}</Link></li>
        ))}
      </ul>
    </main>
  );
}
