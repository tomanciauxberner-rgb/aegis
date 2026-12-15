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
import { DsaMinorsTracker } from "@/components/children/dsa-minors-tracker";
import { EnforcementTab } from "@/components/children/enforcement-tab";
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
    label: "Forward Signal",
    icon: Radar,
    desc: "Action windows · deadlines",
  },
  {
    key: "dsa",
    label: "DSA Minors",
    icon: ShieldAlert,
    desc: "Art. 28 enforcement · Commission",
  },
  {
    key: "decisions",
    label: "Enforcement",
    icon: Gavel,
    desc: "Cross-border patterns + case law",
  },
  {
    key: "apps",
    label: "App listings",
    icon: Smartphone,
    desc: "Store observations",
  },
  {
    key: "edtech",
    label: "EdTech map",
    icon: GraduationCap,
    desc: "Annex III national systems",
  },
  {
    key: "gdpr",
    label: "GDPR Art. 8",
    icon: Scale,
    desc: "Fragmented age of consent",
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
          Forward intelligence on EU minors&apos; digital rights: policy signals
          from FRA, EDPB &amp; agencies, DPA decisions, app market exposure,
          EdTech AI Act classification, and fragmented GDPR Article 8 age of
          consent.
        </p>
      </header>

      <div className="flex flex-wrap gap-2 mb-4 border-b border-[var(--color-border)]">
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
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
        {tab === "policy" && <PolicyTab />}
        {tab === "dsa" && <DsaMinorsTracker />}
        {tab === "decisions" && <EnforcementTab />}
        {tab === "apps" && <AppTab />}
        {tab === "edtech" && <EdtechTab />}
        {tab === "gdpr" && <GdprAgeMap />}
        {tab === "scanner" && <TriggerScanner />}
      </div>
    </div>
  );
}
