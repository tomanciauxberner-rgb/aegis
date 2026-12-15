"use client";
import { useState } from "react";
import { countries, edition, observations, series } from "@/lib/fra/data";
import { EuMap } from "@/components/signals/eu-map";

export function Atlas({
  indicator,
  country,
}: {
  indicator?: string;
  country?: string;
}) {
  const [id, select] = useState(
    series.find((s) => s.code === indicator)?.code ??
      series.find((s) => country && s.values[country] != null)?.code ??
      series[0].code,
  );
  const [cc, pick] = useState(
    country && Object.hasOwn(countries, country) ? country : "EU",
  );
  const rows = observations.filter((r) => r.indicator.code === id);
  const aggregate = rows.find((r) => r.country.code === "EU")!;
  const r = rows.find((x) => x.country.code === cc);
  const src = (r ?? aggregate).survey;
  function change(key: string, area: string) {
    pick(area);
    select(key);
    history.replaceState(
      null,
      "",
      "/signals?indicator=" + key + "&country=" + area,
    );
  }
  return (
    <div className="space-y-5">
      <p className="text-sm text-cyan font-mono">
        SURVEY DATA / EDITION {edition}
      </p>
      <h1 className="font-display text-4xl">What did respondents report?</h1>
      <p className="text-text-muted">
        Compare one measure at a time. These percentages describe survey
        populations. They cannot establish a risk level for a country or an AI
        system.
      </p>
      <label className="block">
        Measure
        <select
          value={id}
          onChange={(e) => change(e.target.value, cc)}
          className="block w-full mt-2 p-3 bg-surface-2 border border-border-accent rounded"
        >
          {series.map((s) => (
            <option key={s.code} value={s.code}>
              {
                observations.find(
                  (o) => o.indicator.code === s.code && o.country.code === "EU",
                )!.population.name
              }{" "}
              · {s.name}
            </option>
          ))}
        </select>
      </label>
      <div className="grid lg:grid-cols-[1.4fr_1fr] gap-4">
        <div className="bg-surface p-4 rounded-lg">
          <h2 className="font-bold">{aggregate.indicator.name}</h2>
          {rows.length > 1 ? (
            <>
              <EuMap
                data={rows.map((x) => ({
                  ...x.country,
                  value: x.value,
                  indicator: x.indicator.name,
                }))}
                selectedCountry={cc}
                onSelect={(v) => change(id, v)}
              />
              <div className="flex items-center gap-2">
                0%{" "}
                <span
                  className="h-2 w-24"
                  style={{
                    background:
                      "linear-gradient(90deg,hsl(196 70% 28%),hsl(196 70% 82%))",
                  }}
                />
                100% <span className="p-1 bg-[#1b3455]">No entry</span>
              </div>
            </>
          ) : (
            <p className="my-8">
              Aggregate only. No country estimates in this release.
            </p>
          )}
        </div>
        <aside className="bg-surface-2 rounded-lg p-5 space-y-3">
          <label>
            Area
            <select
              className="block w-full p-2 bg-bg rounded"
              value={cc}
              onChange={(e) => change(id, e.target.value)}
            >
              <option value="EU">Published aggregate</option>
              {Object.entries(countries)
                .sort()
                .map(([code, name]) => (
                  <option key={code} value={code}>
                    {name}
                  </option>
                ))}
            </select>
          </label>
          <div aria-live="polite">
            <b className="text-4xl text-cyan">{r ? r.value + "%" : "—"}</b>
            <p>
              {r
                ? r.population.name
                : "No reviewed estimate in this release. Missing entries cannot be read as zero."}
            </p>
          </div>
          <p>
            {src.name} · survey / wave {aggregate.year} · published{" "}
            {aggregate.publication}
          </p>
          <p className="text-text-muted">{aggregate.note}</p>
          <a
            href={src.url}
            target="_blank"
            rel="noreferrer"
            className="underline"
          >
            {r ? "Source" : "Aggregate source"} · {src.locator} ↗
          </a>
        </aside>
      </div>
      <div className="flex gap-5 flex-wrap underline">
        <a href={"/api/indicators?format=csv&indicator=" + id}>
          Download this series ↓
        </a>
        <a href="/api/indicators?format=csv">
          All {observations.length} entries ↓
        </a>
        <a href="/rights-graph/discrimination">Explore EU-MIDIS III →</a>
        <a href="/methodology">Methodology</a>
      </div>
      <table className="w-full text-left">
        <caption className="text-left text-text-muted pb-3">
          Published estimates included in this edition
        </caption>
        <thead>
          <tr>
            <th>Area</th>
            <th>Share</th>
            <th>Source</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((x) => (
            <tr key={x.country.code} className="border-t border-border">
              <td className="py-2">
                <button
                  className="cursor-pointer underline"
                  onClick={() => change(id, x.country.code)}
                >
                  {x.country.name}
                </button>
              </td>
              <td>{x.value}%</td>
              <td>
                <a className="text-cyan underline" href={x.survey.url}>
                  {x.survey.locator}
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
