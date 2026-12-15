"use client";
import { useEffect, useState } from "react";
import { countries } from "@/lib/fra/data";
type Row = {
  name: string;
  storeRating: number | null;
  countryCode: string;
  platform: string;
  observedAt: string;
  source: string;
  chartCategory: string;
  rank: number;
};
export function AppTab() {
  const [code, setCode] = useState("BE");
  const [rows, show] = useState<Row[] | null>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    let alive = true;
    show(null);
    setError(false);
    fetch("/api/children-v2/apps?limit=100&country=" + code)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        if (alive) show(d.items);
      })
      .catch(() => {
        if (alive) setError(true);
      });
    return () => {
      alive = false;
    };
  }, [code]);
  return (
    <section className="space-y-4">
      <h2 className="font-bold text-xl">Store listings</h2>
      <p>
        Up to 100 chart observations from the 24 hours ending at the latest
        collection. The stored app rating can reflect another territory or an
        earlier lookup. Check the current listing for this country. Ratings do
        not establish eligibility or GDPR compliance.
      </p>
      <label>
        Chart country{" "}
        <select
          className="bg-surface-2 p-2"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        >
          {Object.entries(countries)
            .sort()
            .map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
        </select>
      </label>
      {error ? (
        <p>Store data unavailable.</p>
      ) : rows === null ? (
        <p>Loading…</p>
      ) : !rows.length ? (
        <p>No chart entries in this collection.</p>
      ) : (
        rows.map((r, i) => (
          <div className="border-t border-border py-2" key={i}>
            <a
              className="underline text-cyan"
              href={r.source}
              target="_blank"
              rel="noreferrer"
            >
              {r.name} · Apple lookup
            </a>
            <p>
              {r.observedAt.slice(0, 10)} · {r.countryCode} · {r.chartCategory}{" "}
              #{r.rank} · Stored rating{" "}
              {r.storeRating == null ? "unknown" : r.storeRating + "+"}
            </p>
          </div>
        ))
      )}
    </section>
  );
}
