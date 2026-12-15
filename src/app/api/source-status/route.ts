import { db } from "@/db/client";
import { sql } from "drizzle-orm";
export const dynamic = "force-dynamic";
type Row = { name: string; dt: string | null; errors: number; detail: string };
export async function GET() {
  const queries = [
    db.execute(
      sql`SELECT DISTINCT ON (pipeline) pipeline AS name, completed_at AS dt, errors, concat(inserted,' inserted · ',updated,' updated · ',skipped,' skipped · ',errors,' errors',
      CASE WHEN pipeline='children-dsa-reports' THEN CASE
        WHEN error_details::text ILIKE '%vlop-list empty%' THEN ' · No designation matched'
        WHEN error_details::text ILIKE '%HTTP %' THEN ' · HTTP request failed'
        WHEN error_details::text ILIKE '%timeout%' THEN ' · Request timed out'
        ELSE '' END ELSE '' END) AS detail FROM children_ingest_log WHERE completed_at IS NOT NULL ORDER BY pipeline,completed_at DESC`,
    ),
    db.execute(
      sql`SELECT 'Case law' AS name, completed_at AS dt, errors, concat(inserted,' inserted · ',updated,' updated · ',errors,' errors') AS detail FROM jurisprudence_ingest_log WHERE completed_at IS NOT NULL ORDER BY completed_at DESC LIMIT 1`,
    ),
    db.execute(
      sql`SELECT DISTINCT ON (source_id) concat('Code Radar · ',source_id) AS name,captured_at AS dt,case when status='ok' then 0 else 1 end as errors,'Snapshot · '||status AS detail FROM code_radar_snapshots ORDER BY source_id,captured_at DESC`,
    ),
  ];
  const labels = ["Children’s data", "Case law", "Code Radar"];
  const results = await Promise.allSettled(queries);
  return Response.json(
    results.flatMap((result, i) => {
      if (result.status === "rejected" || !result.value.length)
        return [
          {
            name: labels[i],
            date: null,
            status: "Unavailable",
            detail: "No usable log",
          },
        ];
      return (result.value as unknown as Row[]).map((r) => {
        const date = r.dt ? new Date(r.dt).toISOString() : null;
        const days = i === 0 && /app|dpa|policy/i.test(r.name) ? 2 : 14;
        return {
          name: r.name,
          date,
          status:
            r.errors > 0
              ? "Review errors"
              : r.name === "children-edtech-seed"
                ? "Archive"
                : r.name === "children-dsa-reports" &&
                    r.detail.startsWith("0 inserted · 0 updated")
                  ? "No reports collected"
                  : !date || Date.now() - Date.parse(date) > days * 86400000
                    ? "Check overdue"
                    : "Recorded",
          detail: r.detail,
        };
      });
    }),
    { headers: { "Cache-Control": "public, max-age=300,s-maxage=300" } },
  );
}
