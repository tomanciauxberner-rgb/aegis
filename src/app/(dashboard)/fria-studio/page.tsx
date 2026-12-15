import { createClient } from "@/lib/supabase/server";
import {
  reviews,
  getLens,
  lenses,
  pdfUrl,
} from "@/lib/discrimination/evidence";
import { Suspense } from "react";
import { StudioWizard } from "@/components/fria-studio/studio-wizard";

export const dynamic = "force-dynamic";

export default async function FriaStudioPage({
  searchParams,
}: {
  searchParams: Promise<{ evidenceSector?: string; lens?: string }>;
}) {
  const {
    data: { user },
  } = await (await createClient()).auth.getUser();
  const params = await searchParams;
  const exercise = reviews.find((row) => row.id === params.evidenceSector);
  const lens = lenses[getLens(params.lens)];
  return (
    <div style={{ maxWidth: 980, margin: "0 auto", padding: "32px 24px 64px" }}>
      <div style={{ marginBottom: 28 }}>
        <p
          style={{
            fontSize: 11,
            fontFamily: "var(--font-mono), monospace",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#4f7cff",
            marginBottom: 10,
          }}
        >
          FRIA Studio · Article 27
        </p>
        <h1
          style={{
            fontSize: 26,
            fontWeight: 700,
            color: "#e8eaf0",
            margin: "0 0 10px",
            letterSpacing: "-0.02em",
          }}
        >
          Fundamental Rights Impact Assessment
        </h1>
        <p
          style={{
            fontSize: 14,
            color: "rgba(255,255,255,0.55)",
            lineHeight: 1.6,
            maxWidth: 680,
          }}
        >
          A structured first draft of an EU AI Act Article 27 FRIA across any
          Annex III domain. Select your domain, walk the system lifecycle, see
          rights exposure as a heatmap, and attach the evidence that makes each
          control defensible. This is a draft for expert review.
        </p>
      </div>

      <details className="mb-5 p-4 border border-border-accent rounded">
        <summary className="cursor-pointer">
          Who needs a FRIA under Article 27?
        </summary>
        <p className="my-2">
          Check Article 6(2) high-risk status and the exclusion for Annex III
          point 2. Article 27 covers bodies governed by public law, private
          entities providing public services and deployers of systems under
          Annex III points 5(b) and 5(c). Check the specific use, transitional
          provisions and any separate duties.
        </p>
        <p>
          For Annex III high-risk systems the general application date for
          Chapter III sections 1–3 is 2 December 2027. Plan for first use and
          update the assessment when elements change. After assessment, notify
          the market surveillance authority with the completed template, subject
          to the possible Article 46(1) exemption.
        </p>
        <a
          className="underline"
          href="https://eur-lex.europa.eu/eli/reg/2024/1689/2026-07-27/eng"
        >
          Consolidated AI Act · Articles 6, 27, 46, 111, 113
        </a>{" "}
        ·{" "}
        <a
          className="underline"
          href="https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng"
        >
          Regulation (EU) 2026/1744
        </a>
      </details>
      {exercise && (
        <aside className="mb-6 rounded-lg border border-slate-600 p-5">
          <h2 className="font-bold">
            Evidence desk exercise · {exercise.title}
          </h2>
          <p>{exercise.decision}</p>
          <ul className="my-3 list-disc pl-5">
            <li>{exercise.test}</li>
            <li>{exercise.review}</li>
            <li>{exercise.remedy}</li>
          </ul>
          <a className="underline" href={pdfUrl + "#page=" + lens.pdfPage}>
            FRA survey context · table {lens.table}
          </a>
          <p>
            These are review questions for a hypothetical use. Determine the
            actual use and deployer before selecting an Annex III domain.
          </p>
        </aside>
      )}
      <Suspense fallback={null}>
        <StudioWizard signedIn={!!user} />
      </Suspense>
    </div>
  );
}
