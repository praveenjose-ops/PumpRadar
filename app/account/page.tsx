import Link from "next/link";
import { PhoneCopy, SignOutButton } from "@/components/phone-library";
import { currentSession } from "@/lib/auth/current";
import { allows, permissions, roleLabel } from "@/lib/auth/roles";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

const labels: Record<(typeof permissions)[number], string> = {
  presentations: "Presentations",
  specifications: "Technical specifications",
  families: "Product families",
  industries: "Industries",
  market: "Market intelligence",
  users: "Accounts",
};

export default async function AccountPage() {
  const session = await currentSession();
  if (!session) redirect("/login");
  const open = permissions.filter((permission) => allows(session.role, permission));

  return (
    <main>
      <h1 className="text-2xl font-semibold">Account</h1>
      <p className="mt-2 text-slate-700">{session.name}</p>
      <p className="text-sm text-slate-600">{session.email}</p>
      <p className="mt-3 text-sm">{roleLabel[session.role]}</p>
      <h2 className="mt-6 font-medium">Can open</h2>
      <ul className="mt-2 space-y-1 text-sm text-slate-700">
        {open.map((permission) => <li key={permission}>{labels[permission]}</li>)}
      </ul>
      <PhoneCopy />
      {allows(session.role, "users") ? <Link href="/accounts" className="mt-4 block rounded-md bg-white px-4 py-3 text-sm shadow-sm">Add or remove people</Link> : null}
      <SignOutButton />
    </main>
  );
}
