import { publicRecords } from "@/lib/children/public-records";
export function PublicRecords({
  topic,
}: {
  topic: (typeof publicRecords)[number]["topic"];
}) {
  const entries = publicRecords.filter((r) => r.topic === topic);
  return (
    <section className="space-y-4 mb-6" aria-label="Selected publications">
      <p className="text-sm text-text-muted">
        Selected publications · Dates and procedural stages refer to each source
        at publication. The review questions are from AEGIS.
      </p>
      {(topic === "dsa" || topic === "decisions") && (
        <div className="border-l-2 border-cyan px-4 py-2">
          <h2 className="font-semibold">
            Who can see a child’s post on TikTok?
          </h2>
          <p className="text-sm mt-1">
            Compare the{" "}
            <a
              className="underline text-cyan"
              href="/children?topic=decisions#record-2023-09-15-decision"
            >
              Irish GDPR decision announced in 2023
            </a>{" "}
            with the{" "}
            <a
              className="underline text-cyan"
              href="/children?topic=dsa#record-2026-07-24-preliminary"
            >
              Commission’s July 2026 preliminary DSA findings
            </a>
            . Check the period, legal basis and procedure before drawing a
            parallel.
          </p>
        </div>
      )}
      <div className="grid gap-4 lg:grid-cols-2">
        {entries.map((r) => (
          <article
            key={r.url}
            id={"record-" + r.date + "-" + r.status.split(" ")[0].toLowerCase()}
            className="rounded-xl border border-border bg-surface p-5 flex flex-col gap-3"
          >
            <div className="flex flex-wrap justify-between gap-2 text-sm text-cyan">
              <span>{r.status}</span>
              <time dateTime={r.date}>{r.date}</time>
            </div>
            <h3 className="font-semibold text-xl">{r.title}</h3>
            <p className="leading-relaxed text-sm">{r.fact}</p>
            <p className="text-text-muted leading-relaxed text-sm border-t border-border pt-3">
              <strong className="block">AEGIS review question</strong>
              {r.question}
            </p>
            <a href={r.url} className="mt-auto underline text-cyan text-sm">
              Read the source · {r.author} ↗
            </a>
            {topic === "edtech" && (
              <a
                className="text-sm underline text-cyan"
                href="https://www.parcoursup.gouv.fr/candidater-sur-parcoursup/comment-les-formations-examinent-les-candidatures-1357"
              >
                How programmes assess applications ↗
              </a>
            )}
          </article>
        ))}
      </div>
      {topic === "dsa" && (
        <p className="text-sm">
          For subsequent steps see the{" "}
          <a
            className="underline text-cyan"
            href="https://digital-strategy.ec.europa.eu/en/policies/list-designated-vlops-and-vloses"
          >
            Commission register
          </a>
          . For automatic report collection see{" "}
          <a className="underline text-cyan" href="/overview#feeds">
            source activity
          </a>
          .
        </p>
      )}
    </section>
  );
}
