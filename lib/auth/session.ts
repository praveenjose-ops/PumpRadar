import { isRole, type Role } from "./roles";

export const SESSION_COOKIE = "pumpradar_session";
const DAY = 24 * 60 * 60 * 1000;

export type Session = {
  id: string;
  name: string;
  email: string;
  role: Role;
  exp: number;
};

function secret(): string {
  if (process.env.AUTH_SECRET) return process.env.AUTH_SECRET;
  if (process.env.NODE_ENV === "production") return "";
  return "pumpradar-local-dev-secret";
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let text = "";
  for (const byte of bytes) text += String.fromCharCode(byte);
  return btoa(text).replaceAll("+", "-").replaceAll("/", "_").replaceAll("=", "");
}

function base64UrlToBytes(value: string): Uint8Array {
  const padded = value.replaceAll("-", "+").replaceAll("_", "/") + "=".repeat((4 - (value.length % 4)) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
  return bytes;
}

async function hmacKey(): Promise<CryptoKey | null> {
  const value = secret();
  if (!value) return null;
  return crypto.subtle.importKey("raw", new TextEncoder().encode(value), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

export async function signSession(account: Omit<Session, "exp">): Promise<string | null> {
  const key = await hmacKey();
  if (!key) return null;
  const payload: Session = { ...account, exp: Date.now() + 14 * DAY };
  const body = bytesToBase64Url(new TextEncoder().encode(JSON.stringify(payload)));
  const signature = new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(body)));
  return `${body}.${bytesToBase64Url(signature)}`;
}

export async function verifySession(token: string | undefined | null): Promise<Session | null> {
  if (!token) return null;
  const [body, signature] = token.split(".");
  if (!body || !signature) return null;
  const key = await hmacKey();
  if (!key) return null;
  const signatureBytes = base64UrlToBytes(signature);
  const signatureBuffer = new ArrayBuffer(signatureBytes.byteLength);
  new Uint8Array(signatureBuffer).set(signatureBytes);
  const valid = await crypto.subtle.verify("HMAC", key, signatureBuffer, new TextEncoder().encode(body));
  if (!valid) return null;
  try {
    const parsed = JSON.parse(new TextDecoder().decode(base64UrlToBytes(body))) as Session;
    if (!parsed.id || !parsed.email || !isRole(parsed.role) || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}
