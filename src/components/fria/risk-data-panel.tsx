"use client";
import { getCountryRiskProfile } from "@/services/country-risk";
export function RiskDataPanel({
  countryCode,
  populationCode,
}: {
  countryCode: string;
  populationCode?: string;
}) {
  const data = getCountryRiskProfile(countryCode, populationCode);
  if (!data) return null;
  return (
    <aside className="p-4 rounded-lg bg-surface">
      <h3>Survey context · {data.country.name}</h3>
      <p>{data.note}</p>
      {!data.totalIndicators && (
        <p>No reviewed observations for this selection.</p>
      )}
      {data.indicators.map((i) => (
        <details key={i.indicator} className="my-2">
          <summary className="cursor-pointer">
            {i.population.name} · {i.name} · {i.value}%
          </summary>
          <p>{i.note}</p>
          <a
            className="underline"
            href={i.source.url}
            target="_blank"
            rel="noreferrer"
          >
            {i.source.name} · {i.year} · {i.source.locator}
          </a>
        </details>
      ))}
      <a
        href={"/signals?country=" + data.country.code}
        className="underline"
        target="_blank"
        rel="noreferrer"
      >
        All survey sources ↗
      </a>
    </aside>
  );
}
