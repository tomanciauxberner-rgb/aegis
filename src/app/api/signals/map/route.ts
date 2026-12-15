import { NextRequest, NextResponse } from "next/server";
import { selectRows, edition } from "@/lib/fra/data";
export function GET(request: NextRequest) {
  const rows = selectRows(request.nextUrl.searchParams);
  const indicators = [...new Set(rows.map((r) => r.indicator.code))];
  if (indicators.length > 1)
    return NextResponse.json(
      { error: "Select a single indicator", indicators },
      { status: 400 },
    );
  return NextResponse.json({
    edition,
    data: Object.fromEntries(
      rows
        .filter((r) => r.country.code !== "EU")
        .map((r) => [r.country.code, { ...r, title: r.indicator.name }]),
    ),
  });
}
