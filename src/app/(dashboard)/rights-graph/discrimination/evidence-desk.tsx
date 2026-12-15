"use client";

import Link from "next/link";
import { useState } from "react";
import {
  getReview,
  lenses,
  pdfUrl,
  reportingFinding,
  reportingSource,
  reportUrl,
  reviews,
  scopeNote,
  type Lens,
} from "@/lib/discrimination/evidence";
import { policeCases } from "@/lib/discrimination/police-cases";
import styles from "./evidence.module.css";

const path = "/rights-graph/discrimination";
const viewUrl = (sector: string, lens: Lens) =>
  path + "?sector=" + sector + "&lens=" + lens;
const lensKeys: Lens[] = ["activity", "migration"];

export function EvidenceDesk({ sector, lens }: { sector: string; lens: Lens }) {
  const item = getReview(sector);
  const comparison = lenses[lens];
  const citation = pdfUrl + "#page=" + comparison.pdfPage;
  const [notes, setNotes] = useState<Record<string, string>>({});
  const questions = [
    { label: "Test the decision", prompt: item.test },
    { label: "Verify human review", prompt: item.review },
    { label: "Trace a remedy", prompt: item.remedy },
  ];

  function download() {
    const text = [
      "AEGIS | Discrimination evidence desk",
      item.title,
      "Edition: 1 December 2026",
      "View: https://aegis-eu.com" + viewUrl(sector, lens),
      "",
      "Source: FRA, Assessing integration and inclusion through a human-rights-based approach, 30 November 2026",
      scopeNote,
      "Survey row: " + item.row,
      "Comparison: " + comparison.title,
      ...comparison.groups.map(
        (group, i) =>
          group +
          ": " +
          item[lens][i] +
          "% (full subgroup n=" +
          comparison.bases[i] +
          ")",
      ),
      "Table " + comparison.table + ": " + citation,
      "",
      reportingFinding,
      reportingSource,
      "",
      "AEGIS hypothetical review scenario",
      item.decision,
      ...questions.flatMap(({ label, prompt }) => [
        "",
        label,
        prompt,
        "Reviewer's note: " +
          (notes[lens + sector + label]?.trim() ||
            "Open — no evidence recorded"),
      ]),
    ].join("\n");
    const file = URL.createObjectURL(
      new Blob([text + "\n"], { type: "text/plain;charset=utf-8" }),
    );
    const anchor = document.createElement("a");
    anchor.href = file;
    anchor.download = "aegis-" + sector + "-" + lens + "-brief.txt";
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(file), 1000);
  }

  return (
    <article className={styles.desk}>
      <header>
        <p className={styles.kicker}>Rights Graph / December 2026</p>
        <h1>Discrimination evidence desk</h1>
        <p className={styles.lead}>
          Who experiences unequal treatment, and who gets heard when a decision
          goes wrong?
        </p>
      </header>
      <aside className={styles.finding}>
        <strong>7%</strong>
        <div>
          <h2>Who reported discrimination?</h2>
          <p>{reportingFinding}</p>
          <a href={reportingSource}>FRA · section 1.3 ↗</a>
        </div>
      </aside>
      <h2>Explore the survey</h2>
      <p>{scopeNote} FRA published the findings on 30 November 2026.</p>
      <nav className={styles.choices} aria-label="Area of life">
        {reviews.map(({ id, title }) => (
          <Link
            key={id}
            href={viewUrl(id, lens)}
            scroll={false}
            aria-current={id === sector ? "page" : undefined}
          >
            {title}
          </Link>
        ))}
      </nav>
      <h3>Compare by</h3>
      <nav className={styles.choices} aria-label="Population comparison">
        {lensKeys.map((key) => (
          <Link
            key={key}
            href={viewUrl(sector, key)}
            scroll={false}
            aria-current={key === lens ? "page" : undefined}
          >
            {lenses[key].title}
          </Link>
        ))}
      </nav>
      <section className={styles.panel} aria-label="Selected survey evidence">
        <p className={styles.kicker}>EU-MIDIS III · 2022</p>
        <h2>{item.row}</h2>
        <p>
          Respondents reporting racial discrimination in this area during the
          preceding 12 months
        </p>
        {comparison.groups.map((group, i) => (
          <div key={group} className={styles.metric}>
            <div>
              <span>{group}</span>
              <b>{item[lens][i]}%</b>
            </div>
            <div className={styles.track} aria-hidden="true">
              <i style={{ width: item[lens][i] + "%" }} />
            </div>
          </div>
        ))}
        <p className={styles.caption}>
          Full subgroup sizes in the same order:{" "}
          {comparison.bases.map((n) => n.toLocaleString("en-GB")).join(" and ")}
          . The bars use a common 0–100% scale. Group differences alone cannot
          establish cause or the effect of an AI system.
        </p>
        <a href={citation}>
          Check table {comparison.table} in the original PDF ↗
        </a>
      </section>
      <section className={styles.worksheet}>
        <p className={styles.kicker}>
          AEGIS review exercise · hypothetical deployment
        </p>
        <h2>{item.decision}</h2>
        <p>
          Use a fictional or anonymised example. Notes stay in this tab while
          you explore. Download your brief before reloading or leaving.
        </p>
        {questions.map(({ label, prompt }) => (
          <label key={label}>
            <b>{label}</b>
            <span>{prompt}</span>
            <textarea
              value={notes[lens + sector + label] || ""}
              aria-label={label + " evidence note"}
              placeholder="Evidence reference, finding or open question"
              rows={2}
              onChange={(event) =>
                setNotes({
                  ...notes,
                  [lens + sector + label]: event.target.value,
                })
              }
            />
          </label>
        ))}
        <button type="button" onClick={download}>
          Download evidence brief ↓
        </button>
      </section>
      <section className={styles.cases}>
        <p className={styles.kicker}>Police biometrics · public records</p>
        <h2>What could the supervisor verify?</h2>
        <p>
          Four investigations in three countries, reconstructed in AEGIS
          Research Paper 01. The findings below reflect the documents examined
          through 27 October 2026. Each case has a different evidentiary record.
        </p>
        {policeCases.map((c) => (
          <details key={c.id}>
            <summary>{c.name}</summary>
            <dl>
              <dt>How the use came to light</dt>
              <dd>{c.visible}</dd>
              <dt>Established finding</dt>
              <dd>{c.established}</dd>
              <dt>Verifiable extent</dt>
              <dd>{c.extent}</dd>
              <dt>Corrective action</dt>
              <dd>{c.correction}</dd>
            </dl>
            <a href={c.source}>Supervisory authority record ↗</a>
          </details>
        ))}
        <p>
          <a href="https://fra.europa.eu/en/publication/2026/remote-biometric-identification-law-enforcement-purposes">
            FRA research on remote biometric identification · September 2026 ↗
          </a>
        </p>
      </section>
      <footer>
        <h2>Continue the review</h2>
        <p>
          <Link href="/research/police-facial-recognition">
            Read the four AEGIS facial-recognition cases →
          </Link>
          <br />
          Follow how public records establish what happened and whether a
          correction can be verified.
        </p>
        <p>
          <Link href="/?case=recruitment">Try the shortlist review →</Link> ·{" "}
          <Link
            href={"/fria-studio?evidenceSector=" + sector + "&lens=" + lens}
          >
            Open this exercise in FRIA Studio →
          </Link>
          <br />
          Start with the scenario and its source. Worksheet notes stay in your
          downloaded brief.
        </p>
        <p>
          <a href={reportUrl}>FRA report and survey methodology ↗</a>
        </p>
      </footer>
    </article>
  );
}
