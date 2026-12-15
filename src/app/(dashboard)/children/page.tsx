"use client";

import { useEffect, useState } from "react";
import {
  Gavel,
  Smartphone,
  GraduationCap,
  Scale,
  Radar,
  ScanSearch,
  Trophy,
  ShieldAlert,
} from "lucide-react";
import { PublicRecords } from "@/components/children/public-records";
import { DecisionsFeed } from "@/components/children/decisions-feed";
import { AppTab } from "@/components/children/app-tab";
import { EdtechTab } from "@/components/children/edtech-tab";
import { GdprAgeMap } from "@/components/children/gdpr-age-map";
import { PolicyTab } from "@/components/children/policy-tab";
import { TriggerScanner } from "@/components/children/trigger-scanner";

type Tab =
  | "index"
  | "policy"
  | "dsa"
  | "decisions"
  | "apps"
  | "edtech"
  | "gdpr"
  | "scanner";

const TABS: { key: Tab; label: string; icon: typeof Gavel; desc: string }[] = [
  {
    key: "index",
    label: "Start here",
    icon: Trophy,
    desc: "Check whether Article 8 applies",
  },
  {
    key: "policy",
    label: "Policy",
    icon: Radar,
    desc: "Proposals and monitoring",
  },
  {
    key: "dsa",
    label: "DSA records",
    icon: ShieldAlert,
    desc: "Designations and preliminary findings",
  },
  {
    key: "decisions",
    label: "Enforcement",
    icon: Gavel,
    desc: "Authority decisions",
  },
  {
    key: "apps",
    label: "App listings",
    icon: Smartphone,
    desc: "Store observations",
  },
  {
    key: "edtech",
    label: "Education",
    icon: GraduationCap,
    desc: "Admissions and archived sources",
  },
  {
    key: "gdpr",
    label: "GDPR Art. 8",
    icon: Scale,
    desc: "National thresholds",
  },
  {
    key: "scanner",
    label: "Trigger scanner",
    icon: ScanSearch,
    desc: "Regulatory trigger detection",
  },
];

export default function ChildrenPage() {
  const [tab, setTab] = useState<Tab>("index");
  useEffect(() => {
    const sync = () =>
      setTab(
        TABS.find(
          (t) => t.key === new URLSearchParams(location.search).get("topic"),
        )?.key ?? "index",
      );
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  useEffect(() => {
    if (location.hash.startsWith("#record-"))
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ block: "center" });
  }, [tab]);
  function openTopic(key: Tab) {
    if (tab === key) return;
    const url = new URL(location.href);
    url.hash = "";
    url.searchParams.set("topic", key);
    window.history.pushState(null, "", url);
    setTab(key);
  }
  return (
    <div className="px-4 md:px-6 py-6 max-w-7xl mx-auto">
      <header className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <h1 className="text-2xl md:text-3xl font-bold text-[var(--color-text)]">
            Children’s digital rights
          </h1>
          <span className="text-[10px] uppercase tracking-wider font-medium px-2 py-0.5 rounded bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
            Selected sources
          </span>
        </div>
        <p className="text-sm text-[var(--color-text-muted)] max-w-3xl">
          Check who can see a child’s posts, trace who ranks an application or
          examine a consent question. Each selected publication links to its
          source.
        </p>
      </header>

      <div className="flex flex-wrap gap-2 mb-4 border-b border-[var(--color-border)]">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              aria-pressed={active}
              onClick={() => openTopic(t.key)}
              className={`group inline-flex items-center gap-2 px-3 md:px-4 py-2.5 -mb-px text-sm font-medium border-b-2 transition-colors ${
                active
                  ? "border-[var(--color-accent)] text-[var(--color-text)]"
                  : "border-transparent text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
              }`}
            >
              <Icon
                className={`w-4 h-4 ${active ? "text-[var(--color-accent)]" : "text-[var(--color-text-dim)] group-hover:text-[var(--color-text-muted)]"}`}
              />
              <span>{t.label}</span>
              <span className="hidden md:inline text-[11px] text-[var(--color-text-dim)] font-normal">
                · {t.desc}
              </span>
            </button>
          );
        })}
      </div>

      <div className="min-h-[400px]">
        {tab === "index" && (
          <section className="p-5 bg-surface rounded-lg space-y-4">
            <h2 className="text-xl font-bold">
              Can a child consent to this processing?
            </h2>
            <p>
              An app store content rating alone cannot answer that question. Use
              these checks before comparing ages.
            </p>
            <ol className="list-decimal pl-5 space-y-3">
              <li>
                Is an information society service offered directly to a child?
              </li>
              <li>
                Is the processing based on consent under Article 6(1)(a)?
                Identify the specific operation and lawful basis.
              </li>
              <li>
                Check the applicable national law. The GDPR threshold is 16. A
                Member State can lower it to no less than 13.
              </li>
              <li>
                Below the applicable age, check consent or authorisation by the
                holder of parental responsibility and the reasonable efforts
                made to verify it.
              </li>
            </ol>
            <a
              className="underline text-cyan"
              href="https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng"
            >
              GDPR · Article 8(1)–(3)
            </a>
            <p>
              These are review questions. A store observation does not establish
              a breach. Country rankings have been withdrawn.
            </p>
          </section>
        )}
        {(tab === "dsa" ||
          tab === "decisions" ||
          tab === "edtech" ||
          tab === "policy") && <PublicRecords topic={tab} />}
        {tab === "policy" && (
          <details>
            <summary className="cursor-pointer mb-4">
              Automated monitoring · unverified leads
            </summary>
            <p className="text-sm mb-4">
              Verify each source, date and summary before citation.
            </p>
            <PolicyTab />
          </details>
        )}

        {tab === "decisions" && (
          <details>
            <summary className="cursor-pointer mb-4">
              Search additional verified records
            </summary>
            <DecisionsFeed />
          </details>
        )}
        {tab === "apps" && <AppTab />}
        {tab === "edtech" && <EdtechTab />}
        {tab === "gdpr" && <GdprAgeMap />}
        {tab === "scanner" && <TriggerScanner />}
      </div>
    </div>
  );
}
