import { Action, Eyebrow, SectionHeading } from "@/components/ui";
import { VenturePreview } from "@/features/venture-preview";
import { cofounder, venture } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Startup journey",
  "Redefinance, an equity research proof of concept co-founded with Marija Maneva: from a chatbot idea to Startup Revolution 2025, ImamIdeja3 and a deliberate pause.",
  "/redefinance/",
);
export default function Redefinance() {
  return (
    <>
      <section id="top" className="shell venture-hero">
        <div className="venture-intro">
          <img
            className="brand-logo"
            src="/logos/redefinance.svg"
            alt="Redefinance"
            width={2461}
            height={500}
          />
          <Eyebrow>Startup journey</Eyebrow>
          <ul className="venture-status" aria-label="Project status">
            {venture.status.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
          <h1>
            Equity research,
            <br />
            <em>drafted in minutes.</em>
          </h1>
          <p>
            A proof of concept I co-founded with {cofounder.name}. Type a ticker
            and get a first-draft company report where every number has a trail:
            source figures link to SEC and EDGAR filings, and calculated figures
            show their formulas and assumptions.
          </p>
          <ul className="venture-programmes" aria-label="Startup programmes">
            {venture.programmes.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
        <div className="venture-stage">
          <VenturePreview />
          <p className="draft-note">
            Proof of concept: forecast assumptions are shared across companies.
            Predictions and valuations are not validated financial analysis.
          </p>
        </div>
      </section>
      <section className="shell" aria-label="Project facts">
        <dl className="venture-facts">
          {venture.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="shell section" aria-label="The story">
        <SectionHeading eyebrow="The story">
          How it <em>unfolded.</em>
        </SectionHeading>
        <ol className="venture-story">
          {venture.story.map((b, i) => (
            <li key={b.title} className={"key" in b ? "is-key" : ""}>
              <span className="story-marker" aria-hidden="true" />
              <span className="story-meta">
                0{i + 1}
                {"year" in b && <span> · {b.year}</span>}
              </span>
              <h3>{b.title}</h3>
              <p>{b.text}</p>
            </li>
          ))}
        </ol>
      </section>
      <section
        className="shell section pause-section"
        aria-label="Why we paused"
      >
        <div className="pause-card">
          <div>
            <Eyebrow>Why we paused</Eyebrow>
            <p className="pause-text">{venture.pause.text}</p>
          </div>
          <div className="pause-restart">
            <span>What would restart it</span>
            <strong>{venture.pause.restart}</strong>
          </div>
        </div>
      </section>
      <section
        className="shell section partnership"
        aria-labelledby="partnership-title"
      >
        <div className="duo-portraits">
          {[
            { name: "Petar Taneski", image: "petar" },
            { name: cofounder.name, image: "marija" },
          ].map((p) => (
            <figure key={p.image}>
              <img
                src={`/images/${p.image}-640.webp`}
                srcSet={`/images/${p.image}-320.webp 320w, /images/${p.image}-640.webp 640w`}
                sizes="(max-width: 700px) 40vw, 220px"
                alt={p.name}
                width={640}
                height={640}
                loading="lazy"
              />
              <figcaption>{p.name}</figcaption>
            </figure>
          ))}
        </div>
        <div className="partnership-copy">
          <Eyebrow>The partnership</Eyebrow>
          <h2 id="partnership-title">
            Co-founders,
            <br />
            <em>still building together.</em>
          </h2>
          <p>
            {cofounder.firstName} and I first worked together on the BEST board,
            and Redefinance made us co-founders. Our collaboration also extended
            into teaching: for Women in Tech Macedonia we designed and taught a
            five-day vibe coding and automation bootcamp, from the curriculum to
            the last session.
          </p>
          <ol className="partnership-path">
            {venture.partnership.map((p) => (
              <li key={p.text}>
                <span>{p.when}</span>
                {"logo" in p && (
                  <img
                    className="inline-logo"
                    src={`/logos/${p.logo}`}
                    alt=""
                    width={16}
                    height={16}
                  />
                )}
                {p.text}
              </li>
            ))}
          </ol>
          <Action href="/training/#bootcamp">See the bootcamp</Action>
        </div>
      </section>
    </>
  );
}
