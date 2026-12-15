import { NextRequest, NextResponse } from "next/server";
import { getCountryRiskProfile } from "@/services/country-risk";
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ country: string }> },
) {
  const data = getCountryRiskProfile(
    (await context.params).country,
    request.nextUrl.searchParams.get("population"),
  );
  return data
    ? NextResponse.json(data)
    : NextResponse.json(
        { error: "Select an EU country code" },
        { status: 400 },
      );
}
