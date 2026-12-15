"use client";
import { useEffect, useState } from "react";
type ArchiveItem = {
  id: string;
  countryCode: string;
  systemName: string;
  sourceUrl: string | null;
  lastVerified: string | null;
};
export function EdtechTab() {
  const [items, set] = useState<ArchiveItem[] | null>(null);
  useEffect(() => {
    fetch("/api/children-v2/edtech")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => set(data?.items ?? []))
      .catch(() => set([]));
  }, []);
  return (
    <details className="p-4 border border-border rounded-xl">
      <summary className="cursor-pointer">
        Earlier EdTech directory · archived references
      </summary>
      <p className="my-3 text-sm text-text-muted">
        The original labels may group multiple services. Dates come from the
        archived directory. Confirm each deployment and intended use directly
        with the responsible institution.
      </p>
      {items === null
        ? "Loading…"
        : !items.length
          ? "No archive entries available."
          : items.map((r) => (
              <p className="py-3 border-t border-border text-sm" key={r.id}>
                {r.countryCode} ·{" "}
                {r.sourceUrl?.startsWith("https://") ? (
                  <a className="underline text-cyan" href={r.sourceUrl}>
                    {r.systemName} ↗
                  </a>
                ) : (
                  r.systemName
                )}{" "}
                · {r.lastVerified?.slice(0, 10) ?? "Undated"}
              </p>
            ))}
    </details>
  );
}
