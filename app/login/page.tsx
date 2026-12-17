import { loginAction, setupAction } from "@/app/auth-actions";
import { accountCount } from "@/lib/auth/accounts";
import { currentSession } from "@/lib/auth/current";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string; next?: string }> }) {
  if (await currentSession()) redirect("/");
  const query = await searchParams;
  const first = (await accountCount()) === 0;
  const error = query.error === "credentials" ? "Email or password did not match." : query.error;

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-10">
      <h1 className="text-2xl font-semibold">PumpRadar</h1>
      <p className="mt-2 text-sm text-slate-600">
        {first ? "Create the admin account for this copy. It stays on this machine." : "Sign in to open the sales library."}
      </p>
      {error ? <p className="mt-3 rounded-md bg-white px-3 py-2 text-sm text-red-700">{error}</p> : null}
      {first ? (
        <form action={setupAction} className="mt-6 space-y-3">
          <label className="block text-sm font-medium" htmlFor="name">Name</label>
          <input id="name" name="name" required className="w-full rounded-md border border-slate-300 px-3 py-3" />
          <label className="block text-sm font-medium" htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="username" required className="w-full rounded-md border border-slate-300 px-3 py-3" />
          <label className="block text-sm font-medium" htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="new-password" minLength={8} required className="w-full rounded-md border border-slate-300 px-3 py-3" />
          <button className="w-full rounded-md bg-teal-700 px-4 py-3 text-sm font-medium text-white" type="submit">Create admin and open the library</button>
        </form>
      ) : (
        <form action={loginAction} className="mt-6 space-y-3">
          <input type="hidden" name="next" value={query.next ?? ""} />
          <label className="block text-sm font-medium" htmlFor="email">Email</label>
          <input id="email" name="email" type="email" autoComplete="username" required className="w-full rounded-md border border-slate-300 px-3 py-3" />
          <label className="block text-sm font-medium" htmlFor="password">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required className="w-full rounded-md border border-slate-300 px-3 py-3" />
          <button className="w-full rounded-md bg-teal-700 px-4 py-3 text-sm font-medium text-white" type="submit">Sign in</button>
        </form>
      )}
    </main>
  );
}
