import { NextResponse } from "next/server";
import { allAccounts } from "@/lib/server/account";

export const dynamic = "force-dynamic";

export async function GET() {
  const accounts = await allAccounts();
  return NextResponse.json(
    { accounts },
    { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } },
  );
}
