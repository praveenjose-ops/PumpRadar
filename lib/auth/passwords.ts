import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";

export function hashPassword(password: string): { salt: string; hash: string } {
  const salt = randomBytes(16).toString("hex");
  const hash = scryptSync(password, salt, 32).toString("hex");
  return { salt, hash };
}

export function passwordMatches(password: string, salt: string, hash: string): boolean {
  const next = scryptSync(password, salt, 32);
  const stored = Buffer.from(hash, "hex");
  if (stored.length !== next.length) return false;
  return timingSafeEqual(stored, next);
}
