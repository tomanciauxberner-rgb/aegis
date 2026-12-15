export function GET() {
  return Response.json(
    {
      status: "retired",
      reason:
        "Co-occurring country observations do not measure exposure at the intersection of different groups. The former scores were withdrawn.",
      data: "/api/indicators",
      comparisons: "/rights-graph/discrimination",
      methodology: "/methodology",
    },
    { status: 410 },
  );
}
