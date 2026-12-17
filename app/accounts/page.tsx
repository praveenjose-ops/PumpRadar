import { createUserAction, deleteUserAction, setPasswordAction } from "@/app/auth-actions";
import { listAccounts } from "@/lib/auth/accounts";
import { currentSession } from "@/lib/auth/current";
import { roleLabel, roles } from "@/lib/auth/roles";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function AccountsPage({ searchParams }: { searchParams: Promise<{ error?: string; saved?: string }> }) {
  const session = await currentSession();
  if (!session || session.role !== "admin") redirect("/");
  const { error, saved } = await searchParams;
  const people = await listAccounts();

  return (
    <main>
      <h1 className="text-2xl font-semibold">People</h1>
      <p className="mt-2 text-sm text-slate-600">Field sales opens the library. A market analyst also opens market intelligence. An admin can add people and set a new password.</p>
      {error ? <p className="mt-3 rounded-md bg-white px-3 py-2 text-sm text-red-700">{error}</p> : null}
      {saved ? <p className="mt-3 rounded-md bg-white px-3 py-2 text-sm text-slate-700">Password updated. The person signs in with that password.</p> : null}
      <ul className="mt-4 space-y-2">
        {people.map((person) => (
          <li key={person.id} className="rounded-md bg-white px-4 py-3 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-medium">{person.name}</p>
                <p className="text-sm text-slate-600">{person.email} · {roleLabel[person.role]}</p>
              </div>
              {person.id === session.id ? null : (
                <form action={deleteUserAction}>
                  <input type="hidden" name="id" value={person.id} />
                  <button className="text-sm text-red-700" type="submit">Remove</button>
                </form>
              )}
            </div>
            <form action={setPasswordAction} className="mt-3 flex flex-col gap-2 sm:flex-row">
              <input type="hidden" name="id" value={person.id} />
              <label className="sr-only" htmlFor={`password-${person.id}`}>New password for {person.name}</label>
              <input id={`password-${person.id}`} name="password" type="password" minLength={8} required placeholder="New password" autoComplete="new-password" className="min-w-0 flex-1 rounded-md border border-slate-300 px-3 py-2" />
              <button className="rounded-md bg-slate-900 px-3 py-2 text-sm text-white" type="submit">Set password</button>
            </form>
          </li>
        ))}
      </ul>
      <form action={createUserAction} className="mt-6 space-y-3 rounded-md bg-white p-4 shadow-sm">
        <h2 className="font-medium">Add a person</h2>
        <label className="block text-sm" htmlFor="name">Name</label>
        <input id="name" name="name" required className="w-full rounded-md border border-slate-300 px-3 py-3" />
        <label className="block text-sm" htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required className="w-full rounded-md border border-slate-300 px-3 py-3" />
        <label className="block text-sm" htmlFor="password">Password</label>
        <input id="password" name="password" type="password" minLength={8} required className="w-full rounded-md border border-slate-300 px-3 py-3" />
        <label className="block text-sm" htmlFor="role">Permission</label>
        <select id="role" name="role" className="w-full rounded-md border border-slate-300 px-3 py-3" defaultValue="field">
          {roles.map((role) => <option key={role} value={role}>{roleLabel[role]}</option>)}
        </select>
        <button className="w-full rounded-md bg-teal-700 px-4 py-3 text-sm font-medium text-white" type="submit">Add</button>
      </form>
    </main>
  );
}
