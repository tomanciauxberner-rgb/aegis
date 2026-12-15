import { NextRequest, NextResponse } from "next/server";
import { sql } from "drizzle-orm";
import { db } from "@/db/client";
import { rateLimitDistributed } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for") ??
    request.headers.get("x-real-ip") ??
    "anon";
  const { success } = await rateLimitDistributed(`children-atlas:${ip}`, 60);
  if (!success)
    return NextResponse.json({ error: "Rate limit exceeded" }, { status: 429 });

  try {
    const systems = await db.execute(sql`
      SELECT id, country_code, system_name, source_url, last_verified::text AS last_verified,
      NULL::boolean AS fria_required, NULL::int AS risk_score
      FROM children_edtech_systems ORDER BY country_code, system_name
    `);
    return NextResponse.json({
      archive: true,
      systems,
      summary: { total: systems.length, fria_required_count: null },
    });
  } catch (e) {
    console.error("[children-v2/atlas]", e);
    return NextResponse.json({ error: "Database error" }, { status: 500 });
  }
}
