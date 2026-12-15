import { NextRequest, NextResponse } from "next/server";
import { edition, selectRows, csv } from "@/lib/fra/data";

import { rateLimit } from "@/lib/rate-limit";

export async function GET(request: NextRequest) {
  const apiKey =
    request.headers.get("x-api-key") ||
    request.nextUrl.searchParams.get("api_key");

  const identifier = apiKey || request.headers.get("x-forwarded-for") || "anon";
  const { success, remaining } = rateLimit(identifier, 30);

  if (!success) {
    return NextResponse.json(
      { error: "Rate limit exceeded. Max 30 requests per minute." },
      {
        status: 429,
        headers: {
          "X-RateLimit-Remaining": "0",
          "Retry-After": "60",
        },
      },
    );
  }

  const params = request.nextUrl.searchParams;
  const data = selectRows(params);
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "X-RateLimit-Remaining": String(remaining),
    "Cache-Control": "public, max-age=300",
  };
  if (params.get("format") === "csv")
    return new Response("\ufeff" + csv(data), {
      headers: {
        ...headers,
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition":
          'attachment; filename="AEGIS-' + edition + '.csv"',
      },
    });
  return NextResponse.json(
    {
      meta: {
        edition,
        total: data.length,
        unit: "%",
        year: "Survey year or wave. Publication is separate. EU denotes the published aggregate for each survey.",
      },
      data,
    },
    { headers },
  );
}
