import { NextResponse, type NextRequest } from "next/server";
import { allows, permissionForPath } from "@/lib/auth/roles";
import { SESSION_COOKIE, verifySession } from "@/lib/auth/session";

const open = new Set(["/login", "/robots.txt", "/sw.js", "/manifest.webmanifest"]);

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (open.has(pathname) || pathname.startsWith("/api/inngest") || pathname.startsWith("/_next")) return NextResponse.next();
  const session = await verifySession(request.cookies.get(SESSION_COOKIE)?.value);
  if (!session) {
    const login = request.nextUrl.clone();
    login.pathname = "/login";
    login.search = pathname === "/" ? "" : `?next=${encodeURIComponent(pathname)}`;
    return NextResponse.redirect(login);
  }
  const permission = permissionForPath(pathname);
  if (permission && !allows(session.role, permission)) {
    const home = request.nextUrl.clone();
    home.pathname = "/";
    home.search = "";
    return NextResponse.redirect(home);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon|apple-icon).*)"],
};
