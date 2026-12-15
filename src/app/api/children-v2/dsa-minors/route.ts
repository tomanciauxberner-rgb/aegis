import { publicRecords } from "@/lib/children/public-records";
export function GET() {
  const items = publicRecords.filter((r) => r.topic === "dsa");
  return Response.json({
    scope:
      "Selected sources at publication, including designations and provider statements",
    items,
    summary: { total: items.length },
  });
}
