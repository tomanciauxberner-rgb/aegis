import { edition, observations, series } from "@/lib/fra/data";
import { reviews, scopeNote, pdfUrl } from "@/lib/discrimination/evidence";
export const metadata = { title: "Sources and methodology" };
export default function Methodology() {
  return (
    <article className="max-w-3xl mx-auto space-y-7">
      <p className="font-mono text-cyan">AEGIS / METHODS · {edition}</p>
      <h1 className="text-4xl font-display">What can you cite?</h1>
      <p>
        Use the primary record for a finding. Cite the AEGIS edition, indicator
        and source locator for a transcription. AEGIS is an independent
        initiative. A link to an institution does not imply endorsement.
      </p>
      <section className="space-y-3">
        <h2 className="font-display text-2xl">Review exercises</h2>
        <p>
          The{" "}
          <a className="underline" href="/">
            three reviews
          </a>{" "}
          separate published findings, limits and AEGIS prompts. Recruitment and
          translation scenarios are hypothetical. The police review uses a
          published Belgian oversight report. A direction to request deletion
          does not prove execution. The downloadable record labels reviewer
          notes separately.
        </p>
        <p>
          {scopeNote} The{" "}
          <a className="underline" href="/rights-graph/discrimination">
            evidence desk
          </a>{" "}
          uses {reviews.length} settings from{" "}
          <a className="underline" href={pdfUrl + "#page=29"}>
            table 4
          </a>{" "}
          and{" "}
          <a className="underline" href={pdfUrl + "#page=32"}>
            table 8
          </a>
          . The{" "}
          <a className="underline" href={pdfUrl + "#page=39"}>
            reporting measure
          </a>{" "}
          includes discrimination on any ground.
        </p>
      </section>
      <section className="space-y-3">
        <h2 className="font-display text-2xl">Survey release</h2>
        <p>
          {observations.length} entries in {series.length} series, including
          aggregates. Survey year or wave, publication and edition are distinct.
          EU represents each published aggregate. AEGIS never computes it from
          the selected rows. Coverage and question wording vary. Missing
          estimates are left blank. Check the original figure notes for
          sampling, uncertainty and comparability before reuse.
        </p>
        <p>
          Older entries with unclear definitions, changed values or missing
          primary tables have been withdrawn from this view. For example, the{" "}
          <a
            className="underline"
            href="https://fra.europa.eu/en/publication/2025/institutions-places-care-and-places-safety"
          >
            FRA study on institutions
          </a>{" "}
          should not be used by itself to calculate national prevalence. The
          current release is versioned in code. Automated statistical
          extractions remain unpublished pending review of the source, unit,
          period, denominator and geography.
        </p>
        <a className="underline text-cyan" href="/api/indicators?format=csv">
          Download the source register ↓
        </a>
        {series.map((s) => (
          <details key={s.code} className="border-t border-border pt-3">
            <summary className="cursor-pointer">
              {s.study} · {s.name}
            </summary>
            <p>
              {s.year} survey or wave · {s.publication} publication · {s.note}
            </p>
            <a className="underline" href={"/signals?indicator=" + s.code}>
              Inspect all entries and exact source links →
            </a>
          </details>
        ))}
      </section>
      <section className="space-y-3">
        <h2 className="font-display text-2xl">Catalogue and comparisons</h2>
        <p>
          The system sample includes database entries labelled verified or
          expert-validated. These are editorial status labels. Inspect the
          sources for each entry, including date and publisher. Risk labels are
          AEGIS classifications. FRIA coverage divides entries with an
          affirmative assessment flag by all entries tagged high-risk. Other
          entries are excluded from this calculation. A missing flag says
          nothing about whether an assessment was required, performed or
          published.
        </p>
        <p>
          Topics are comparable when two distinct mapped authority codes appear
          among EU bodies, national data protection authorities, sector
          regulators or courts. Read each position in context. The exposure page
          displays separate lists without asserting a causal link. Sector
          matches suggest decisions to read. They do not determine the binding
          effect of a judgment.
        </p>
        <p>
          Children’s data, news and policy feeds are research leads. Confirm the
          originating document and any later developments. A store rating cannot
          establish the legal basis for processing. AEGIS publishes no composite
          country ranking here.
        </p>
      </section>
      <section className="space-y-3">
        <h2 className="font-display text-2xl">Currency and corrections</h2>
        <p>
          The{" "}
          <a className="underline" href="/overview#feeds">
            activity log
          </a>{" "}
          distinguishes retrieval from publication. It highlights recorded
          errors and gaps over two daily or weekly intervals. A recent run does
          not establish that the source is complete or that every record was
          reviewed. A pending candidate requires a separate publication
          decision.
        </p>
        <p>
          To report a correction, include the page address, edition, exact
          record and replacement source with page or paragraph.{" "}
          <a className="underline text-cyan" href="/#request-access">
            Contact AEGIS through the contributor form →
          </a>
        </p>
      </section>
    </article>
  );
}
