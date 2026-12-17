import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { get, put } from "@vercel/blob";
import { hashPassword, passwordMatches } from "./passwords";
import { isRole, type Role } from "./roles";

const BLOB_PATH = "pumpradar-accounts.json";

export type Account = {
  id: string;
  name: string;
  email: string;
  role: Role;
  salt: string;
  hash: string;
  createdAt: string;
};

let memory: Account[] | null = null;

function localFile(): string {
  const dir = path.join(process.cwd(), "data");
  mkdirSync(dir, { recursive: true });
  return path.join(dir, "accounts.json");
}

function parse(raw: string): Account[] {
  const parsed = JSON.parse(raw) as Account[];
  return parsed.filter((row) => row.id && row.email && isRole(row.role) && row.hash && row.salt);
}

async function readAll(): Promise<Account[]> {
  if (memory) return memory;
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    try {
      const result = await get(BLOB_PATH, { access: "private" });
      if (result?.statusCode === 200 && result.stream) {
        memory = parse(await new Response(result.stream).text());
        return memory;
      }
    } catch {
      memory = [];
      return memory;
    }
    memory = [];
    return memory;
  }
  try {
    memory = parse(readFileSync(localFile(), "utf8"));
  } catch {
    memory = [];
  }
  return memory;
}

async function writeAll(rows: Account[]) {
  memory = rows;
  if (process.env.BLOB_READ_WRITE_TOKEN) {
    await put(BLOB_PATH, JSON.stringify(rows), {
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
    });
    return;
  }
  writeFileSync(localFile(), JSON.stringify(rows));
}

export async function listAccounts(): Promise<Omit<Account, "salt" | "hash">[]> {
  return (await readAll()).map(({ salt: _salt, hash: _hash, ...account }) => account);
}

export async function accountCount(): Promise<number> {
  return (await readAll()).length;
}

export async function createAccount(input: { name: string; email: string; password: string; role: Role }): Promise<{ ok: true } | { ok: false; reason: string }> {
  const email = input.email.trim().toLowerCase();
  const name = input.name.trim();
  if (!name) return { ok: false, reason: "Name is required" };
  if (!email.includes("@")) return { ok: false, reason: "Email is required" };
  if (input.password.length < 8) return { ok: false, reason: "Password needs at least 8 characters" };
  const rows = await readAll();
  if (rows.some((row) => row.email === email)) return { ok: false, reason: "That email already has an account" };
  const { salt, hash } = hashPassword(input.password);
  rows.push({ id: randomUUID(), name, email, role: input.role, salt, hash, createdAt: new Date().toISOString() });
  await writeAll(rows);
  return { ok: true };
}

export async function authenticate(email: string, password: string): Promise<Omit<Account, "salt" | "hash"> | null> {
  const row = (await readAll()).find((account) => account.email === email.trim().toLowerCase());
  if (!row || !passwordMatches(password, row.salt, row.hash)) return null;
  const { salt: _salt, hash: _hash, ...account } = row;
  return account;
}

export async function setPassword(id: string, password: string): Promise<{ ok: true } | { ok: false; reason: string }> {
  if (password.length < 8) return { ok: false, reason: "Password needs at least 8 characters" };
  const rows = await readAll();
  const target = rows.find((row) => row.id === id);
  if (!target) return { ok: false, reason: "Account not found" };
  const { salt, hash } = hashPassword(password);
  target.salt = salt;
  target.hash = hash;
  await writeAll(rows);
  return { ok: true };
}

export async function deleteAccount(id: string, actorId: string): Promise<{ ok: true } | { ok: false; reason: string }> {
  const rows = await readAll();
  const target = rows.find((row) => row.id === id);
  if (!target) return { ok: false, reason: "Account not found" };
  if (target.id === actorId) return { ok: false, reason: "Sign in as another admin before removing your own account" };
  const admins = rows.filter((row) => row.role === "admin");
  if (target.role === "admin" && admins.length < 2) return { ok: false, reason: "Keep at least one admin account" };
  await writeAll(rows.filter((row) => row.id !== id));
  return { ok: true };
}
