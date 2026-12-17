import { redirect } from "next/navigation";

export default async function UpcomingRedirect({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const query = await searchParams;
  const segment = query.segment ? `?segment=${encodeURIComponent(query.segment)}` : "";
  redirect(`/growing-segments${segment}`);
}
