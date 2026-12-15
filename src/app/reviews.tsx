"use client";
import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { cases } from "@/lib/review-cases";

const labels = ["Recruitment", "Police biometrics", "Smart glasses"];
const states = ["Open", "Evidence recorded", "Gap observed", "Outside scope"];
function index(key?: string | null) {
  return Math.max(
    0,
    cases.findIndex((c) => c.key === key),
  );
}
export function Reviews({ initial }: { initial?: string }) {
  const [idx, choose] = useState(index(initial));
  const [open, start] = useState(false);
  const [notes, setNotes] = useState(() =>
    cases.map((c) => c.tests.map(() => ({ state: 0, note: "" }))),
  );
  const c = cases[idx],
    n = notes[idx];
  function event(name: string) {
    try {
      track(name, { topic: c.key });
    } catch {
      /* optional analytics */
    }
  }
  useEffect(() => {
    function back() {
      choose(index(new URL(location.href).searchParams.get("case")));
      start(false);
    }
    window.addEventListener("popstate", back);
    return () => window.removeEventListener("popstate", back);
  }, []);
  function update(i: number, patch: { state?: number; note?: string }) {
    setNotes((all) =>
      all.map((row, k) =>
        k === idx ? row.map((v, j) => (j === i ? { ...v, ...patch } : v)) : row,
      ),
    );
  }
  const brief = [
    "AEGIS / REVIEW BRIEF     •     SOURCE EDITION 15 DEC 2026",
    "https://aegis-eu.com/?case=" + c.key,
    c.tag,
    c.title,
    c.intro,
    "",
    "PUBLIC SOURCES",
    ...c.sources.map((s) => s.join("\n") + "\n"),
    "LIMIT OF THE EVIDENCE",
    c.limit,
    "",
    "AEGIS EXERCISE / REVIEWER RECORD",
    ...c.tests.map((t, i) =>
      [
        i + 1 + ". " + t[0],
        t[1],
        t[2],
        "Status — " + states[n[i].state],
        "Reviewer note — " + (n[i].note.trim() || "No note supplied"),
        "",
      ].join("\n"),
    ),
    "These checks are editorial prompts. Entries are supplied by the reviewer and have not been independently verified. This is not a completed FRIA or a legal finding.",
    "More — https://aegis-eu.com" + c.link[1],
  ].join("\n");
  function download() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob([brief], { type: "text/plain;charset=utf-8" }),
    );
    a.download = "AEGIS-" + c.key + "-review.txt";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
    event("Review download");
  }
  return (
    <>
      <div id="switch" role="group" aria-label="Choose a case">
        {cases.map((item, i) => (
          <button
            key={item.key}
            aria-pressed={idx === i}
            onClick={() => {
              if (i !== idx) {
                choose(i);
                start(false);
                history.pushState(null, "", "/?case=" + item.key);
              }
            }}
          >
            {labels[i]}
          </button>
        ))}
      </div>
      <section className="case" aria-live="polite">
        <div className="lead">
          <div className="k">{c.tag}</div>
          <h2>{c.title}</h2>
          <p>{c.intro}</p>
          <button
            className="action"
            id="begin"
            onClick={() => {
              start(true);
              event("Review started");
              requestAnimationFrame(() => {
                document
                  .getElementById("topic")
                  ?.focus({ preventScroll: true });
                document.getElementById("work")?.scrollIntoView();
              });
            }}
          >
            Start the review <span aria-hidden="true">→</span>
          </button>
          <span className="quiet">
            Three checks · No account · Download your brief
          </span>
        </div>
        <aside className="evidence">
          <div className="k">What the source establishes</div>
          {c.sources.map(([text, name, url]) => (
            <div key={name}>
              <p className="fact">{text}</p>
              <a
                onClick={() => event("Review source")}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {name}
              </a>
            </div>
          ))}
          <p className="limit">
            <strong>Limit of the evidence</strong>
            <br />
            {c.limit}
          </p>
        </aside>
      </section>
      {open && (
        <section id="work">
          <div className="k">AEGIS review exercise · 15 December 2026</div>
          <h3 tabIndex={-1} id="topic">
            {c.title}
          </h3>
          <p className="muted">
            Use fictional or public references only. Notes stay in this tab
            until you reload or leave. This worksheet supports a review. It does
            not determine legal compliance.
          </p>
          <div id="questions">
            {c.tests.map(([t, q, h], j) => (
              <div className="test" key={t}>
                <div>
                  <b>
                    {j + 1} / {t}
                  </b>
                  <p>{q}</p>
                  <span>{h}</span>
                </div>
                <div>
                  <label>
                    Review status
                    <select
                      value={n[j].state}
                      onChange={(e) => {
                        update(j, { state: Number(e.target.value) });
                        event("Review check");
                      }}
                    >
                      {states.map((s, i) => (
                        <option key={s} value={i}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Note or source reference
                    <textarea
                      placeholder="What can you verify?"
                      value={n[j].note}
                      onChange={(e) => update(j, { note: e.target.value })}
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
          <p className="file" aria-live="polite">
            {states
              .map((s, i) => s + " · " + n.filter((v) => v.state === i).length)
              .join("   /   ")}
          </p>
          <div className="row">
            <button id="save" className="action" onClick={download}>
              Download brief ↓
            </button>
            <button
              id="print"
              onClick={() => {
                event("Review print");
                window.print();
              }}
            >
              Print / Save as PDF
            </button>
          </div>
          <details className="preview">
            <summary>Preview your brief</summary>
            <pre className="whitespace-pre-wrap break-words">{brief}</pre>
          </details>
          <div id="view">
            <pre id="output">{brief}</pre>
          </div>
        </section>
      )}
      <section className="more">
        <a href={c.link[1]}>{c.link[0]} →</a>
        <a href="/signals">Compare survey data</a>
        <a
          href={
            idx === 0
              ? "/fria-studio?evidenceSector=recruitment&lens=activity"
              : "/fria-studio"
          }
        >
          Open FRIA Studio
        </a>
        <a href="/overview">All tools &amp; updates</a>
      </section>
    </>
  );
}
