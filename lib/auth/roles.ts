export const roles = ["field", "analyst", "admin"] as const;

export type Role = (typeof roles)[number];

export const permissions = [
  "presentations",
  "specifications",
  "families",
  "industries",
  "market",
  "users",
] as const;

export type Permission = (typeof permissions)[number];

const granted: Record<Role, Permission[]> = {
  field: ["presentations", "specifications", "families", "industries"],
  analyst: ["presentations", "specifications", "families", "industries", "market"],
  admin: ["presentations", "specifications", "families", "industries", "market", "users"],
};

export const roleLabel: Record<Role, string> = {
  field: "Field sales",
  analyst: "Market analyst",
  admin: "Admin",
};

export function isRole(value: string): value is Role {
  return (roles as readonly string[]).includes(value);
}

export function allows(role: Role, permission: Permission): boolean {
  return granted[role].includes(permission);
}

export function permissionForPath(pathname: string): Permission | null {
  if (pathname === "/industries/pptx") return "presentations";
  if (pathname.startsWith("/library/spec")) return "specifications";
  if (pathname.startsWith("/library/family")) return "families";
  if (pathname.startsWith("/competition")) return null;
  if (pathname.startsWith("/industries") || pathname.startsWith("/growing-segments") || pathname.startsWith("/upcoming")) return "industries";
  if (
    pathname.startsWith("/market")
    || pathname.startsWith("/feed")
    || pathname.startsWith("/competition")
    || pathname.startsWith("/projects")
    || pathname.startsWith("/alerts")
    || pathname.startsWith("/briefs")
    || pathname.startsWith("/items")
  ) return "market";
  if (pathname.startsWith("/accounts") || pathname.startsWith("/admin") || pathname.startsWith("/imports") || pathname.startsWith("/pipeline")) return "users";
  return null;
}
