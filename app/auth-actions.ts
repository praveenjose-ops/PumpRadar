"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { accountCount, authenticate, createAccount, deleteAccount, setPassword } from "@/lib/auth/accounts";
import { currentSession } from "@/lib/auth/current";
import { allows, isRole } from "@/lib/auth/roles";
import { SESSION_COOKIE, signSession } from "@/lib/auth/session";

async function setSession(account: { id: string; name: string; email: string; role: "field" | "analyst" | "admin" }) {
  const token = await signSession(account);
  if (!token) return false;
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
  return true;
}

function safeNext(value: string): string {
  return value.startsWith("/") && !value.startsWith("//") ? value : "/";
}

export async function loginAction(formData: FormData) {
  const account = await authenticate(String(formData.get("email") ?? ""), String(formData.get("password") ?? ""));
  if (!account || !(await setSession(account))) redirect("/login?error=credentials");
  redirect(safeNext(String(formData.get("next") ?? "")));
}

export async function setupAction(formData: FormData) {
  if (await accountCount() > 0) redirect("/login");
  const result = await createAccount({
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
    role: "admin",
  });
  if (!result.ok) redirect(`/login?error=${encodeURIComponent(result.reason)}`);
  const account = await authenticate(String(formData.get("email") ?? ""), String(formData.get("password") ?? ""));
  if (!account || !(await setSession(account))) redirect("/login?error=credentials");
  redirect("/");
}

export async function logoutAction() {
  const jar = await cookies();
  jar.delete(SESSION_COOKIE);
  redirect("/login");
}

export async function createUserAction(formData: FormData) {
  const session = await currentSession();
  if (!session || !allows(session.role, "users")) redirect("/");
  const role = String(formData.get("role") ?? "");
  if (!isRole(role)) redirect("/accounts?error=Choose a role");
  const result = await createAccount({
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    password: String(formData.get("password") ?? ""),
    role,
  });
  if (!result.ok) redirect(`/accounts?error=${encodeURIComponent(result.reason)}`);
  redirect("/accounts");
}

export async function setPasswordAction(formData: FormData) {
  const session = await currentSession();
  if (!session || !allows(session.role, "users")) redirect("/");
  const result = await setPassword(String(formData.get("id") ?? ""), String(formData.get("password") ?? ""));
  if (!result.ok) redirect(`/accounts?error=${encodeURIComponent(result.reason)}`);
  redirect("/accounts?saved=1");
}

export async function deleteUserAction(formData: FormData) {
  const session = await currentSession();
  if (!session || !allows(session.role, "users")) redirect("/");
  const result = await deleteAccount(String(formData.get("id") ?? ""), session.id);
  if (!result.ok) redirect(`/accounts?error=${encodeURIComponent(result.reason)}`);
  redirect("/accounts");
}
