import { NextRequest, NextResponse } from "next/server";
import { eq, sql } from "drizzle-orm";
import { db } from "@/db/client";
import {
  childrenApps,
  childrenDsaReports,
  childrenIngestLog,
} from "@/db/schema/children";
import { verifyCronSecret } from "@/lib/cron-auth";
import {
  fetchDsaVlopList,
  parseReportIndex,
} from "@/lib/children/dsa-vlop-client";

export const dynamic = "force-dynamic";
export const maxDuration = 120;

const PIPELINE = "children-dsa-reports";
const USER_AGENT = "Aegis-Intelligence-Bot/1.0 (+https://aegis-eu.com)";

interface DsaReportEntry {
  bundleId: string;
  appName: string;
  periodStart: string;
  periodEnd: string;
  reportUrl: string;
  metrics: Record<string, unknown>;
  minorsSpecific: Record<string, unknown>;
}

export async function GET(request: NextRequest) {
  const authError = verifyCronSecret(request);
  if (authError) return authError;

  const [log] = await db
    .insert(childrenIngestLog)
    .values({ pipeline: PIPELINE })
    .returning();

  let inserted = 0,
    updated = 0,
    skipped = 0,
    errors = 0;
  const errorDetails: string[] = [];

  try {
    const vlops = await fetchDsaVlopList();
    if (vlops.length === 0) {
      errors++;
      errorDetails.push("vlop-list empty");
    }

    for (const v of vlops) {
      try {
        if (!v.transparencyUrl) {
          skipped++;
          continue;
        }
        const reports = await fetchTransparencyReportIndex(
          v.transparencyUrl,
          v.bundleId,
          v.name,
        );
        if (!reports.length) {
          skipped++;
          continue;
        }
        const appRow = await db
          .select({ id: childrenApps.id })
          .from(childrenApps)
          .where(eq(childrenApps.bundleId, v.bundleId))
          .limit(1);

        let appId: string;
        if (appRow.length === 0) {
          const newAppId = `ios-${v.bundleId}`;
          await db
            .insert(childrenApps)
            .values({
              id: newAppId,
              bundleId: v.bundleId,
              name: v.name,
              publisher: null,
              platforms: ["ios"],
              isVlop: true,
              vlopDesignationDate: v.designationDate,
              dsaTransparencyUrl: v.transparencyUrl,
              category: v.category,
            })
            .onConflictDoNothing();
          appId = newAppId;
        } else {
          appId = appRow[0].id;
        }

        for (const r of reports) {
          const reportId = `${v.bundleId}-${r.periodStart}-${r.periodEnd}`
            .replace(/[^a-z0-9-]/gi, "-")
            .toLowerCase()
            .slice(0, 120);

          const result = await db
            .insert(childrenDsaReports)
            .values({
              id: reportId,
              appId,
              periodStart: r.periodStart,
              periodEnd: r.periodEnd,
              reportUrl: r.reportUrl,
              metrics: r.metrics,
              minorsSpecific: r.minorsSpecific,
            })
            .onConflictDoUpdate({
              target: [
                childrenDsaReports.appId,
                childrenDsaReports.periodStart,
                childrenDsaReports.periodEnd,
              ],
              // Do not detach a previously reviewed hash or metrics from their source.
              setWhere: sql`children_dsa_reports.report_url IS DISTINCT FROM excluded.report_url AND children_dsa_reports.pdf_hash IS NULL AND children_dsa_reports.metrics = '{}'::jsonb AND children_dsa_reports.minors_specific = '{}'::jsonb`,
              set: {
                reportUrl: sql`excluded.report_url`,

                ingestedAt: sql`NOW()`,
              },
            })
            .returning({
              id: childrenDsaReports.id,
              inserted: sql<boolean>`(xmax = 0)`,
            });

          if (!result.length) skipped++;
          if (result.length > 0) {
            if (result[0].inserted) inserted++;
            else updated++;
          }
        }
      } catch (e) {
        errors++;
        errorDetails.push(
          `${v.bundleId}: ${e instanceof Error ? e.message : String(e)}`.slice(
            0,
            300,
          ),
        );
      }
    }
  } catch (e) {
    errors++;
    errorDetails.push(`fatal: ${e instanceof Error ? e.message : String(e)}`);
  }

  await db
    .update(childrenIngestLog)
    .set({
      completedAt: new Date(),
      inserted,
      updated,
      skipped,
      errors,
      errorDetails,
    })
    .where(eq(childrenIngestLog.id, log.id));

  return NextResponse.json({
    pipeline: PIPELINE,
    inserted,
    updated,
    skipped,
    errors,
    errorDetails,
    timestamp: new Date().toISOString(),
  });
}

async function fetchTransparencyReportIndex(
  transparencyUrl: string,
  bundleId: string,
  appName: string,
): Promise<DsaReportEntry[]> {
  const res = await fetch(transparencyUrl, {
    headers: { "User-Agent": USER_AGENT, Accept: "text/html" },
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();

  return parseReportIndex(html, transparencyUrl).map((r) => ({
    bundleId,
    appName,
    periodStart: r.start,
    periodEnd: r.end,
    reportUrl: r.url,
    metrics: {},
    minorsSpecific: {},
  }));
}
