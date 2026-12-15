import { NextRequest, NextResponse } from "next/server";
import { getCountryRiskProfile } from "@/services/country-risk";
export async function GET(request: NextRequest) {
  const data = getCountryRiskProfile(
    request.nextUrl.searchParams.get("country") ?? "",
    request.nextUrl.searchParams.get("population"),
  );
  return data
    ? NextResponse.json(data)
    : NextResponse.json(
        { error: "Select an EU country code" },
        { status: 400 },
      );
}
