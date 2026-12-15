import { edition, observations, countries } from "@/lib/fra/data";
export function getCountryRiskProfile(
  input: string,
  population?: string | null,
) {
  const code = input.toUpperCase();
  if (!Object.hasOwn(countries, code)) return null;
  const indicators = observations
    .filter(
      (r) =>
        r.country.code === code &&
        (!population || r.population.code === population),
    )
    .map((r) => ({
      ...r,
      indicator: r.indicator.code,
      name: r.indicator.name,
      topic: r.indicator.topic,
      source: r.survey,
    }));
  return {
    edition,
    country: { code, name: countries[code] },
    totalIndicators: indicators.length,
    indicators,
    note: "Survey context only. A deployment needs its own assessment.",
  };
}
