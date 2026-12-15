"use client";
import { useEffect, useState } from "react";
export function FeedStatus() {
  const [rows, set] = useState<
    | { name: string; date: string | null; status: string; detail: string }[]
    | null
  >(null);
  useEffect(() => {
    fetch("/api/source-status")
      .then((r) => (r.ok ? r.json() : []))
      .then(set)
      .catch(() => set([]));
  }, []);
  return (
    <section id="feeds">
      <h2 className="text-2xl font-display mb-2">Source activity</h2>
      <p className="text-text-muted mb-3">
        Dates below refer to recorded runs or snapshots in UTC. A completed
        check can return no new records. Publication requires a separate content
        review. News and Eurostat imports have no public run log here.
      </p>
      {!rows
        ? "Loading…"
        : !rows.length
          ? "Run history unavailable."
          : rows.map((r) => (
              <div
                key={r.name}
                className="grid gap-2 sm:grid-cols-3 border-t border-border py-3"
              >
                <strong>{r.name}</strong>
                <span>{r.date?.slice(0, 10) ?? "No run recorded"}</span>
                <div>
                  <span
                    className={
                      r.status === "Recorded" ? "text-cyan" : "text-gold"
                    }
                  >
                    {r.status}
                  </span>
                  <p className="text-sm">{r.detail}</p>
                </div>
              </div>
            ))}
    </section>
  );
}
