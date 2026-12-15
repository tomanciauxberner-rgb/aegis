import { NextRequest, NextResponse } from "next/server";
import { insertSignals, buildExternalId } from "@/lib/signal-inserter";
import { verifyCronSecret } from "@/lib/cron-auth";

const EU27 = new Set([
  "AT",
  "BE",
  "BG",
  "HR",
  "CY",
  "CZ",
  "DK",
  "EE",
  "FI",
  "FR",
  "DE",
  "GR",
  "HU",
  "IE",
  "IT",
  "LV",
  "LT",
  "LU",
  "MT",
  "NL",
  "PL",
  "PT",
  "RO",
  "SK",
  "SI",
  "ES",
  "SE",
]);

interface EurostatObs {
  country: string;
  value: number;
  year: number;
}

async function fetchEurostatSeries(
  datasetCode: string,
  params: Record<string, string>,
): Promise<EurostatObs[]> {
  const query = new URLSearchParams({ format: "JSON", lang: "EN", ...params });
  const url = `https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/${datasetCode}?${query}`;
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`Eurostat ${datasetCode}: HTTP ${res.status}`);
  const json = await res.json();

  const values: Record<number, number> = json.value ?? {};
  if (!Object.keys(values).length) return [];

  const dims: string[] = json.id ?? [];
  const sizes: number[] = json.size ?? [];

  const dimIndexMap: Record<string, Record<string, number>> = {};
  for (const dim of dims) {
    const catIndex = json.dimension?.[dim]?.category?.index ?? {};
    dimIndexMap[dim] = {};
    for (const [label, pos] of Object.entries(catIndex)) {
      dimIndexMap[dim][label] = Number(pos);
    }
  }

  const stride: Record<string, number> = {};
  let s = 1;
  for (let i = dims.length - 1; i >= 0; i--) {
    stride[dims[i]] = s;
    s *= sizes[i];
  }

  const geoLabels = Object.keys(dimIndexMap["geo"] ?? {});
  const timeLabels = Object.keys(dimIndexMap["time"] ?? {}).sort(
    (a, b) => Number(b) - Number(a),
  );

  const results: EurostatObs[] = [];

  for (const geo of geoLabels) {
    const country = geo === "EL" ? "GR" : geo.toUpperCase();
    if (country !== "EU27_2020" && !EU27.has(country)) continue;

    const geoPos = dimIndexMap["geo"][geo];

    for (const year of timeLabels) {
      if (!/^\d{4}$/.test(year)) continue;
      const timePos = dimIndexMap["time"][year];
      let baseIdx = geoPos * stride["geo"] + timePos * stride["time"];

      const otherDims = dims.filter((d) => d !== "geo" && d !== "time");
      for (const dim of otherDims) {
        const paramVal = params[dim];
        if (paramVal && dimIndexMap[dim]?.[paramVal] !== undefined) {
          baseIdx += dimIndexMap[dim][paramVal] * stride[dim];
        } else {
          if (paramVal || Object.keys(dimIndexMap[dim]).length !== 1)
            throw new Error("Ambiguous Eurostat dimension " + dim);
          const firstPos = Object.values(dimIndexMap[dim] ?? {})[0] ?? 0;
          baseIdx += firstPos * stride[dim];
        }
      }

      const val = values[baseIdx];
      if (Number.isFinite(val)) {
        results.push({ country, value: val, year: parseInt(year) });
        if (country !== "EU27_2020") break;
      }
    }
  }

  return results;
}

export async function GET(request: NextRequest) {
  const authError = verifyCronSecret(request);
  if (authError) return authError;

  const errors: string[] = [];
  const allSignals: Parameters<typeof insertSignals>[0] = [];

  const sharedParams = { sex: "T", age: "Y20-64", unit: "PC", c_birth: "FOR" };

  try {
    const rows = await fetchEurostatSeries("lfsa_ergacob", sharedParams);
    const averages = new Map(
      rows
        .filter((r) => r.country === "EU27_2020")
        .map((r) => [r.year, r.value]),
    );
    for (const obs of rows.filter((r) => r.country !== "EU27_2020")) {
      const empEuAvg = averages.get(obs.year) ?? null;
      const delta = empEuAvg !== null ? obs.value - empEuAvg : null;
      const severity =
        delta !== null
          ? delta <= -15
            ? "critical"
            : delta <= -8
              ? "elevated"
              : "watch"
          : obs.value < 55
            ? "critical"
            : obs.value < 63
              ? "elevated"
              : "watch";

      allSignals.push({
        country: obs.country,
        group_id: "migrants",
        sector: "employment",
        signal_type: "statistical",
        severity,
        title: `Employment rate foreign-born — ${obs.value}%${empEuAvg !== null ? ` (EU avg ${empEuAvg}%)` : ""} (${obs.year})`,
        summary: `Employment rate for foreign-born population aged 20-64: ${obs.value}%.${empEuAvg !== null ? ` EU27 average: ${empEuAvg}%. Delta: ${Math.round((obs.value - empEuAvg) * 10) / 10}pp.` : ""}`,
        value_observed: obs.value,
        value_eu_avg: empEuAvg ?? undefined,
        metadata: {
          review: "pending",
          filters: sharedParams,
          aggregate: "EU27_2020",
          receivedAt: new Date().toISOString(),
        },
        source_label: "Eurostat LFS — lfsa_ergacob",
        source_url:
          "https://ec.europa.eu/eurostat/databrowser/view/lfsa_ergacob/default/table",
        year_observed: obs.year,
        external_id: buildExternalId(
          "eurostat",
          "lfsa-ergacob",
          obs.country,
          String(obs.year),
        ),
      });
    }
  } catch (e: unknown) {
    errors.push(`lfsa_ergacob: ${e instanceof Error ? e.message : String(e)}`);
  }

  if (allSignals.length === 0 && errors.length === 0) {
    errors.push("No data extracted — check Eurostat API availability");
  }

  const result =
    allSignals.length > 0
      ? await insertSignals(allSignals)
      : { inserted: 0, skipped: 0, errors: [] };

  return NextResponse.json(
    {
      processed: allSignals.length,
      ...result,
      errors: [...result.errors, ...errors],
      timestamp: new Date().toISOString(),
    },
    { status: errors.length || result.errors.length ? 502 : 200 },
  );
}
