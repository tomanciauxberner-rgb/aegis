import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { stripTypeScriptTypes } from "node:module";
import {
  series,
  observations,
  selectRows,
  csv,
  countries,
} from "../src/lib/fra/data.ts";
import { reviews } from "../src/lib/discrimination/evidence.ts";
import { cases } from "../src/lib/review-cases.ts";
import { quoteContainsValue } from "../src/lib/ingest/verify.ts";
import { runScenarioEngine } from "../src/lib/scenario/omnibus-engine.ts";

const read = (path) =>
  readFileSync("src/app/api/" + path + "/route.ts", "utf8");
test("numbers must match the complete numeric token", () => {
  for (const [str, value, result] of [
    ["47%", 47.4, false],
    ["47.8%", 47, false],
    ["47,8 %", 47.8, true],
    ["147%", 47, false],
    ["-47", 47, false],
    ["47.0%", 47, true],
  ])
    assert.equal(quoteContainsValue(str, value), result);
});
test("survey edition, labels and exports", () => {
  assert.equal(observations.length, 146);
  assert.equal(
    new Set(observations.map((r) => r.country.code + r.indicator.code)).size,
    observations.length,
  );
  for (const r of observations) {
    assert.ok(r.country.name && r.survey.locator && r.population.name);
    assert.equal(new URL(r.survey.url).hostname, "fra.europa.eu");
    assert.ok(r.value >= 0 && r.value <= 100 && r.year <= r.publication);
  }
  assert.equal(csv(observations).split("\r\n").length, 147);
  assert.equal(Object.keys(countries).length, 27);
  assert.equal(
    series.filter((s) => Object.keys(s.values).length === 28).length,
    3,
  );
  for (const [code, country, val] of [
    ["roma_housing_5y", "BG", 27],
    ["roma_school", "BG", 70],
    ["gbv_total", "HU", 49.1],
    ["gbv_work_12m", "GR", 6.7],
    ["roma_job_search_12m", "IT", 66],
  ]) {
    const data = selectRows(new URLSearchParams({ country, indicator: code }));
    assert.equal(data.length, 1);
    assert.equal(data[0].value, val);
  }
  assert.equal(
    selectRows(new URLSearchParams({ country: "FR", group: "roma" })).length,
    0,
  );
});
test("14 comparison pairs from tables 4 and 8", () => {
  assert.deepEqual(
    reviews.flatMap((x) => x.activity),
    [47, 27, 34, 20, 41, 28, 23, 13, 24, 13, 15, 8, 22, 16],
  );
  assert.deepEqual(
    reviews.flatMap((x) => x.migration),
    [29, 38, 21, 30, 32, 35, 15, 21, 14, 21, 10, 12, 16, 26],
  );
  for (const c of cases) {
    assert.equal(c.tests.length, 3);
    assert.ok(c.sources.every((s) => s[2].startsWith("https://")));
  }
});
test("different authorities may agree", () => {
  const code = read("rights-graph/divergence");
  const analyze = runInNewContext(
    stripTypeScriptTypes(
      code.slice(
        code.indexOf("const AUTHORITY_KINDS"),
        code.indexOf("export async"),
      ) +
        "function analyze(rows:any[]){" +
        code.slice(
          code.indexOf("const byTopic"),
          code.indexOf("topics.sort("),
        ) +
        "return topics[0]}",
    ) + ";analyze",
  );
  const row = analyze(
    ["a", "b"].map((authority_code) => ({
      topic: "subject",
      authority_code,
      authority_kind: "national_dpa",
      stance: "identical",
    })),
  );
  assert.equal(row.comparable, true);
  assert.equal(row.diverges, null);
});
test("prohibited count excluded from high-risk denominator", () => {
  const code = read("rights-graph/systems");
  const items = Array.from({ length: 19 }, (_, i) => ({
    riskTier: i < 17 ? "high_risk" : "prohibited",
    friaKnown: false,
  }));
  const summary = runInNewContext(
    stripTypeScriptTypes(
      code.slice(
        code.indexOf("const summary ="),
        code.indexOf("return NextResponse", code.indexOf("const summary =")),
      ),
    ) + ";summary",
    { items },
  );
  assert.equal(summary.highRisk, 17);
  assert.equal(summary.withoutFria, 17);
});
test("Eurostat retains EU and Greek observations and rejects ambiguous dimensions", async () => {
  const code = read("cron/eurostat");
  const json = {
    value: { 0: 65, 1: 73, 2: 74 },
    id: ["geo", "time"],
    size: [3, 1],
    dimension: {
      geo: { category: { index: { EL: 0, BE: 1, EU27_2020: 2 } } },
      time: { category: { index: { 2025: 0 } } },
    },
  };
  const fn = runInNewContext(
    stripTypeScriptTypes(
      code.slice(code.indexOf("const EU27"), code.indexOf("export async")),
    ) + ";fetchEurostatSeries",
    {
      fetch: async () => ({ ok: true, json: async () => json }),
      URLSearchParams,
      AbortSignal,
    },
  );
  const rows = await fn("test", {});
  assert.equal(rows.find((r) => r.country === "GR").value, 65);
  assert.equal(rows.find((r) => r.country === "EU27_2020").value, 74);
  json.id.push("sex");
  json.size.push(2);
  json.dimension.sex = { category: { index: { M: 0, F: 1 } } };
  await assert.rejects(fn("test", {}), /Ambiguous/);
});
test("article 27 scope review is conditional", () => {
  const run = (annexArea, role) =>
    runScenarioEngine({ annexArea, role, nature: "standalone", country: "BE" });
  assert.equal(
    run("employment", "deployer").personalDeadline,
    "2 December 2027",
  );
  for (const [area, role, flag] of [
    ["employment", "provider", false],
    ["critical_infra", "deployer", false],
    ["essential", "deployer", true],
  ])
    assert.equal(
      run(area, role).scenarios.some((s) => s.id === "fria_scope"),
      flag,
    );
});

import { riskScore } from "../src/lib/fria/scoring.ts";
test("assessment ratings use consistent thresholds", () => {
  for (const [a, b, c] of [
    ["minimal", "minimal", "minimal"],
    ["low", "low", "low"],
    ["medium", "low", "medium"],
    ["medium", "high", "high"],
    ["high", "critical", "critical"],
  ])
    assert.equal(riskScore(a, b), c);
});
import { publicRecords } from "../src/lib/children/public-records.ts";
import {
  parseVlopList,
  parseReportIndex,
} from "../src/lib/children/dsa-vlop-client.ts";
test("Only dated service headings identify active designated platforms", () => {
  const result = parseVlopList(
    "<h2><span>TikTok</span></h2>25.04.2023: designation <p>X</p><h2>Temu</h2>04.05.2025: press release<h2>Instagram</h2>25.04.2023: designation 27.05.2025: termination of designation<h2>Pinterest</h2>31.02.2025: designation",
  );
  assert.deepEqual(
    result.map((r) => [r.name, r.designationDate]),
    [["TikTok", "2023-04-25"]],
  );
});
test("Prefer revised reports for the same period, ignore dates outside the link", () => {
  const links = parseReportIndex(
    '<a href="/updated.zip"><strong>H1 2026 DSA Transparency Report</strong> (Updated 2026-10-08)</a><a href="/old.zip">H1 2026 DSA Transparency Report</a> H2 2025 <a href="/other.pdf">report</a>',
    "https://policy.pinterest.com/en/digital-services-act-transparency",
  );
  assert.deepEqual(links, [
    {
      start: "2026-01-01",
      end: "2026-06-30",
      revision: "2026-10-08",
      url: "https://policy.pinterest.com/updated.zip",
    },
  ]);
});
test("Child rights entries cite a dated primary publication and identify the review question", () => {
  assert.equal(
    new Set(publicRecords.map((x) => x.url)).size,
    publicRecords.length,
  );
  for (const row of publicRecords) {
    assert.equal(new URL(row.url).protocol, "https:");
    assert.equal(new Date(row.date).toISOString().slice(0, 10), row.date);
    assert.ok(row.status && row.author && row.question.includes("?"));
  }
  assert.match(
    read("children-v2/decisions"),
    /eq\(childrenDpaDecisions.isVerified, true\)/,
  );
  assert.match(
    read("cron/children-dpa"),
    /setWhere: eq\(childrenDpaDecisions.isVerified, false\)/,
  );
  assert.ok(!read("systems").includes("requiresFria: isHighRisk"));
});
