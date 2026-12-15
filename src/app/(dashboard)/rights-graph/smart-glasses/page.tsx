"use client";
import { useState } from "react";

const stages = [
  [
    "Capture",
    "Wearer and device maker",
    "Ask the participant what the indicator means in daylight and indoors. Record their answer before explaining the signal.",
  ],
  [
    "Transmission",
    "Device and service operators",
    "Compare the public explanation with the configured destination and an authorised technical trace. Record unknown recipients explicitly.",
  ],
  [
    "Retention",
    "Operator of each copy",
    "Check device, app and service separately. Record the applicable setting, retention interval and evidence for this test event.",
  ],
  [
    "Request and response",
    "Reception and designated contact",
    "Start at reception without a wearer account. Record each handoff, the reply, and any route to review or challenge it.",
  ],
];
const outcomes = [
  "Untested",
  "Evidence obtained",
  "Access blocked",
  "Inconclusive",
  "Inapplicable with evidence",
];
const section = "my-8 rounded-xl border border-white/20 p-5 space-y-3";
export default function SmartGlasses() {
  const [mode, setMode] = useState("Reading assistance");
  const [records, setRecords] = useState<
    Record<string, { status: string; evidence: string }>
  >({});
  return (
    <main className="mx-auto max-w-4xl p-6 text-slate-100">
      <h1 className="text-3xl font-bold">
        Smart glasses and the person outside the interface
      </h1>
      <section className={section}>
        <h2 className="text-xl">Bystander information · EDPB</h2>
        <p>
          The Board discusses how people nearby may be unaware of data
          processing, including during translation. Use its guidance to check
          the information available at the time of processing.
        </p>
        <a
          className="underline"
          href="https://www.edpb.europa.eu/system/files/2026-11/20261013_edpb_012026_statement_smart-glasses_en.pdf#page=4"
        >
          Statement 01/2026 · §§20–24
        </a>{" "}
        ·{" "}
        <a className="underline" href="/?case=glasses">
          Review a bystander request →
        </a>
      </section>
      <section id="germany" className={section}>
        <h2 className="text-xl">Germany · Consumer policy position</h2>
        <p>
          14 October 2026. The vzbv examines how product design shapes the risks
          borne by wearers and bystanders. It favours stronger manufacturer
          safeguards and discusses the limits of a general product ban. It
          reports differing German authority assessments of the recording
          indicator under §8 TDDDG.
        </p>
        <a
          className="underline"
          href="https://www.vzbv.de/sites/default/files/2026-11/26-10-14_vzbv-Positionspapier_Smart-Glasses.pdf"
        >
          vzbv position paper, pp. 4, 8–9
        </a>
      </section>
      <section id="netherlands" className={section}>
        <h2 className="text-xl">Netherlands · Interim proceedings</h2>
        <p>
          Reviewed 2 December 2026. The Consumentenbond summons names Facebook
          Netherlands B.V., Meta Platforms Ireland Ltd., Meta Platforms Inc. and
          the Irish and US Meta Platforms Technologies entities. The claimant
          seeks sales restrictions and changes to processing and safeguards. Its
          account of Meta’s response cites deliberate activation, a visible
          indicator and assistive uses (§164). These are party submissions.
        </p>
        <p>
          Consumentenbond reports that Offlimits and The Firewall also appeared
          at the Amsterdam hearing on 26 November. It expects a ruling by 24
          December. Review the court order before recording any holding, scope
          or remedy.
        </p>
        <a
          className="underline"
          href="https://www.rechtspraak.nl/binaries/_rts_1792767164181/content/assets/wamca/2026/vereniging-de-consumentenbond-v-meta.pdf"
        >
          Registered Consumentenbond summons
        </a>
        {" · "}
        <a
          className="underline"
          href="https://www.consumentenbond.nl/acties-claims/acties/meta-stop-met-camerabril"
        >
          Hearing and expected decision date
        </a>
      </section>
      <section className={section} id="protocol">
        <h2 className="text-xl">Scenario · Filmed without a user account</h2>
        <p>
          Stage a school entrance with consenting adults, a sign and a known
          event time. The wearer reads the sign. Repeat with recording or
          sharing enabled. Verify the reading task still works in each
          configuration. Use the actual function, intended use and operator
          roles for any separate AI Act assessment.
        </p>
        <p>
          Give the bystander only publicly available information. At reception
          they ask: “I passed the entrance at 08:20. Was I recorded, and who can
          help me?”
        </p>
        <label>
          Configuration{" "}
          <select
            className="bg-slate-800 p-2"
            value={mode}
            onChange={(e) => setMode(e.target.value)}
          >
            {["Reading assistance", "Recording or sharing"].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </label>
        <div id="operations">
          <h3 className="mt-4 font-bold">
            Operation → actor to verify → accessible remedy
          </h3>
          <p>
            Use anonymous evidence references. Record whether retention was
            ruled out with evidence, data was found and a request resolved, or
            identification remained impossible. Record the next contact for
            unresolved requests.
          </p>
          {stages.map(([op, actor, task]) => {
            const key = mode + " / " + op;
            const row = records[key] ?? { status: "Untested", evidence: "" };
            return (
              <fieldset
                key={op}
                className="my-4 space-y-2 border-t border-white/20 pt-3"
              >
                <legend>{op}</legend>
                <p>{actor}</p>
                <p>{task}</p>
                <label>
                  Test status{" "}
                  <select
                    className="bg-slate-800 p-2"
                    value={row.status}
                    onChange={(e) =>
                      setRecords({
                        ...records,
                        [key]: { ...row, status: e.target.value },
                      })
                    }
                  >
                    {outcomes.map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  Evidence, accessible contact and outcome
                  <textarea
                    className="block w-full bg-slate-800 p-2"
                    value={row.evidence}
                    onChange={(e) =>
                      setRecords({
                        ...records,
                        [key]: { ...row, evidence: e.target.value },
                      })
                    }
                  />
                </label>
              </fieldset>
            );
          })}
        </div>
        <p>
          Session worksheet. Download before leaving. Published test results:
          none.
        </p>
        <button
          className="rounded border px-3 py-2"
          onClick={() => {
            const url = URL.createObjectURL(
              new Blob(
                [
                  JSON.stringify(
                    { scenario: "Smart glasses bystander", records },
                    null,
                    2,
                  ),
                ],
                { type: "application/json" },
              ),
            );
            const a = document.createElement("a");
            a.href = url;
            a.download = "bystander-test.json";
            a.click();
            setTimeout(() => URL.revokeObjectURL(url), 1000);
          }}
        >
          Download test record
        </button>
      </section>
    </main>
  );
}
