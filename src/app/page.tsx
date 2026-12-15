import { RequestAccessForm } from "@/components/landing/request-access-form";
import { Reviews } from "./reviews";
import "./review.css";

export default async function Landing({
  searchParams,
}: {
  searchParams: Promise<{ case?: string }>;
}) {
  const initial = (await searchParams).case;
  return (
    <>
      <div className="review-home">
        <header>
          <div>
            <div className="brand">
              <div className="logo">
                <img alt="" src="/logo.png" />
              </div>
              AEGIS
            </div>
            <nav>
              <a href="/research/police-facial-recognition">Research</a>
              <a href="/overview">All tools</a>
            </nav>
          </div>
        </header>
        <main>
          <section className="masthead">
            <div className="k">
              Fundamental rights in practice &nbsp; / &nbsp; Europe
            </div>
            <h1>Can someone challenge the decision?</h1>
            <p>
              Choose a case. Check the source, test the safeguards and take a
              review brief back to your team.
            </p>
          </section>
          <Reviews initial={initial} />
          <details id="why-aegis">
            <summary>Why AEGIS?</summary>
            <section className="why-aegis" aria-labelledby="why-aegis-title">
              <h2 id="why-aegis-title">Why AEGIS?</h2>
              <p className="why-aegis-lead">
                Fundamental rights only have meaning when people can exercise
                them.
              </p>
              <div className="why-aegis-body">
                <div className="why-aegis-copy">
                  <p>
                    AEGIS was founded by <strong>Tom Anciaux Berner</strong>,
                    whose longstanding commitment to fundamental rights,
                    particularly the protection of children in an increasingly
                    digital world, has shaped the purpose of this initiative.
                  </p>
                  <p>
                    As artificial intelligence becomes increasingly embedded in
                    education, employment, healthcare, justice and public
                    services, a fundamental question emerges. How can we ensure
                    that the rights guaranteed by law remain effective in
                    everyday life?
                  </p>
                  <p>
                    <strong>AEGIS was created to help close that gap.</strong>
                  </p>
                  <p>
                    Through independent research, documented evidence and openly
                    accessible tools, AEGIS seeks to make the impact of
                    technology on fundamental rights visible, measurable and
                    open to scrutiny across Europe.
                  </p>
                  <p>
                    Established as a non-profit initiative, AEGIS is built on
                    the conviction that meaningful progress requires shared
                    knowledge, institutional transparency and access to evidence
                    for everyone.
                  </p>
                </div>
                <figure>
                  <blockquote>
                    “I believe that the knowledge needed to defend a fundamental
                    right should be as accessible to those affected by a
                    decision as it is to those who make it.”
                  </blockquote>
                  <figcaption>
                    <strong>Tom Anciaux Berner</strong>
                    Founder of AEGIS
                    <br />
                    Brussels, Belgium
                  </figcaption>
                </figure>
              </div>
            </section>
          </details>
        </main>
        <footer>
          <div>
            <span>Independent research by Tom Anciaux Berner</span>
            <a href="/methodology">Methodology</a>
            <a href="/legal/notice">Legal notice</a>
            <a href="/legal/privacy">Privacy</a>
            <a href="/legal/terms">Terms</a>
            <a href="/login">Sign in</a>
          </div>
        </footer>
      </div>
      <div className="review-access" style={{ maxWidth: 1100, margin: "auto", padding: "1rem" }}>
        <RequestAccessForm />
      </div>
    </>
  );
}
