import { NextResponse } from "next/server";
import { currentSession } from "@/lib/auth/current";
import { libraryPack } from "@/lib/sales/pack";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await currentSession();
  if (!session) return NextResponse.json({ error: "Sign in required" }, { status: 401 });
  return NextResponse.json(libraryPack(session.role));
}
