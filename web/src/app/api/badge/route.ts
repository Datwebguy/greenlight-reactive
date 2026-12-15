import { NextResponse } from "next/server";
import { readOwner } from "@/lib/server/account";
import { demoOwner } from "@/lib/server/demo";

export const dynamic = "force-dynamic";

/** The live agent's state in one line, for a status badge (shields.io endpoint format). Read from the chains. */
export async function GET() {
  let message = "demo owner not configured";
  let color = "8a6b13";
  try {
    if (demoOwner) {
      const v = await readOwner(demoOwner);
      const b = v.book;
      if (!v.accounts.length) {
        message = "no demo account";
      } else if (!b) {
        message = "awaiting first score";
      } else {
        const limit = `$${(b.limitCents / 100).toFixed(2)} a day`;
        message = b.frozen ? `frozen · ${b.wins} won, ${b.losses} lost` : `${limit} earned · ${b.wins} won, ${b.losses} lost`;
        color = b.frozen ? "b91c1c" : "138a4a";
      }
    }
  } catch {
    message = "reading the chains";
    color = "8a6b13";
  }
  return NextResponse.json(
    { schemaVersion: 1, label: "live agent", message, color, labelColor: "06120c" },
    { headers: { "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300" } },
  );
}
