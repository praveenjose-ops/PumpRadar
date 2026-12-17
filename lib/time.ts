export function formatIst(iso: string | null): string {
  if (!iso) return "—";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export function mondayBriefInstant(now = new Date()): Date {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
  }).formatToParts(now);
  const pick = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
  const weekday = pick("weekday");
  const map: Record<string, number> = { Mon: 0, Tue: 1, Wed: 2, Thu: 3, Fri: 4, Sat: 5, Sun: 6 };
  const delta = map[weekday] ?? 0;
  const utc = new Date(Date.UTC(Number(pick("year")), Number(pick("month")) - 1, Number(pick("day"))));
  utc.setUTCDate(utc.getUTCDate() - delta);
  return new Date(utc.getTime() - (5 * 60 + 30) * 60 * 1000 + 10 * 60 * 60 * 1000);
}
