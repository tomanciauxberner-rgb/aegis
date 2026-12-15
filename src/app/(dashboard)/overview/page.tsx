import Link from "next/link";
import { observations, series, edition } from "@/lib/fra/data";
import { reviews } from "@/lib/discrimination/evidence";
import { FeedStatus } from "./status";

const sections = [
  [
    "Review a decision",
    [
      ["Reconstruct the recruitment shortlist", "/?case=recruitment"],
      ["Trace a Belgian police oversight measure", "/?case=clearview"],
      ["Test a bystander’s route to a reply", "/?case=glasses"],
      [
        "Read the police facial recognition study",
        "/research/police-facial-recognition",
      ],
      ["Compare smart glasses configurations", "/rights-graph/smart-glasses"],
    ],
  ],
  [
    "Check the evidence",
    [
      ["Compare surveys and download the data", "/signals"],
      [
        "Explore racial discrimination across " + reviews.length + " settings",
        "/rights-graph/discrimination",
      ],
      ["Inspect systems and their sources", "/rights-graph"],
      ["Compare regulatory positions", "/rights-graph/divergence"],
      ["Find related decisions by sector", "/rights-graph/precedents"],
      ["Explore children’s digital rights", "/children"],
      ["Compare TikTok account visibility findings", "/children?topic=dsa"],
      ["Check who ranks Parcoursup applications", "/children?topic=edtech"],
    ],
  ],
  [
    "Prepare an assessment",
    [
      ["Draft and export a rights impact assessment", "/fria-studio"],
      ["Check FRIA documentation in the sample", "/rights-graph/fria-gap"],
      ["Inspect entries with unknown FRIA status", "/rights-graph/exposure"],
      ["Check AI Act dates and scope", "/ai-act-scenarios"],
      ["Compare compliance frameworks", "/compliance-bridge"],
      ["Explore public code repositories", "/code-radar"],
    ],
  ],
] as const;

export default function Overview() {
  return (
    <div className="space-y-7">
      <p className="font-mono text-cyan">AEGIS / TOOLS &amp; UPDATES</p>
      <h1 className="font-display text-4xl">What do you need to check?</h1>
      <div className="grid gap-4 xl:grid-cols-3">
        {sections.map(([title, links], i) => (
          <section
            key={title}
            className="bg-surface border border-border rounded-xl p-5"
          >
            <p className="font-mono text-gold">0{i + 1}</p>
            <h2 className="text-xl font-bold mb-3">{title}</h2>
            {links.map(([label, href]) => (
              <Link
                className="block border-t border-border py-3 hover:underline text-text-muted"
                key={href}
                href={href}
              >
                {label} →
              </Link>
            ))}
          </section>
        ))}
      </div>
      <section className="space-y-3" id="changes">
        <h2 className="font-display text-2xl">
          What changed on 15 December 2026
        </h2>
        <p>
          The survey release contains {observations.length} observations across{" "}
          {series.length} indicators, including published aggregates. A separate
          evidence desk adds transport, shops and bars as one combined category.
          Each worksheet distinguishes public findings from reviewer notes.
        </p>
        <p>
          Earlier charts used different definitions or values. Recheck any prior
          citation against the original table. For example, the former Bulgaria
          housing entry displayed 38%. The 2024 Roma Survey reports 27% among
          respondents at risk of discrimination when looking for housing over
          five years.{" "}
          <a
            className="underline text-cyan"
            href="/signals?indicator=roma_housing_5y&country=BG"
          >
            Inspect figure 28 →
          </a>
        </p>
        <p>
          Survey percentages no longer generate country risk grades here. App
          ratings and country-level child rights scores have been removed from
          compliance conclusions. A missing FRIA entry stays unknown. Regulatory
          comparisons count authorities without inferring disagreement.
        </p>
        <p className="text-cyan underline">
          <Link href="/methodology">How to interpret these data</Link> ·{" "}
          <a href="/api/indicators?format=csv">Download edition {edition}</a> ·{" "}
          <a href="/api/indicators">JSON</a>
        </p>
      </section>
      <FeedStatus />
      <p className="flex flex-wrap gap-4 underline">
        <Link href="/roadmap">Roadmap</Link>
        <Link href="/systems">AI systems</Link>
        <Link href="/login">Sign in</Link>
        <Link href="/#request-access">Request access</Link>
        <Link href="/legal/privacy">Privacy</Link>
      </p>
    </div>
  );
}
