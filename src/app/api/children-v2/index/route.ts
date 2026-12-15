export function GET() {
  return Response.json(
    {
      status: "retired",
      reason:
        "An app rating cannot establish Article 8 compliance. AEGIS does not publish a composite country ranking.",
      observations: "/api/children-v2/apps",
      methodology: "/methodology",
    },
    { status: 410 },
  );
}
