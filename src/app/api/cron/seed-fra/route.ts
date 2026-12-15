import { NextRequest, NextResponse } from "next/server";
import { verifyCronSecret } from "@/lib/cron-auth";
import { edition, observations } from "@/lib/fra/data";
export function GET(req: NextRequest) {
  return (
    verifyCronSecret(req) ??
    NextResponse.json({
      edition,
      rows: observations.length,
      inserted: 0,
      mode: "Versioned release served directly. Legacy seeding retired.",
    })
  );
}
