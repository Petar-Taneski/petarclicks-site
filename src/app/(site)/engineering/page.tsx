import { PortraitHero } from "@/features/portrait-hero";
import { ClientWebsites, ProjectPreview } from "@/features/project-preview";
import { FlowVisual } from "@/features/workflow-ledger";
import { Action, Eyebrow } from "@/components/ui";
import { EngineeringChapter } from "@/components/engineering-chapter";
import {
  capabilities,
  pipeline,
  redefinanceSystem as sys,
  vista,
} from "@/content/engineering";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Engineering",
  "Software engineering across dashboards, product interfaces, data pipelines and automation. Selected work by Petar Taneski.",
  "/engineering/",
);
export default function Engineering() {
  return (
    <div className="engineering-page">
      <PortraitHero
        mode="engineering"
        next={
          <nav className="hero-next" aria-label="On this page">
            <a className="hero-next-lead" href="#redefinance">
              Selected engineering
              <span className="hero-next-arrow" aria-hidden="true">
                ↓
              </span>
            </a>
            <ul>
              {capabilities.map((c) => (
                <li key={c.label}>
                  <a href={c.href}>
                    <span aria-hidden="true">{c.note}</span>
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        }
      />
      <section className="redefinance-band engineering-system" id="redefinance">
        <div className="shell section">
          <EngineeringChapter number="01" title="Full-stack systems">
            <img
              className="brand-logo"
              src="/logos/redefinance.svg"
              alt="Redefinance"
              width={2461}
              height={500}
            />
          </EngineeringChapter>
          <div className="system-intro" data-reveal>
            <h3>
              Every number <em>has a trail.</em>
            </h3>
            <p>
              An equity research tool co-built with Marija Maneva. Type a ticker
              and get a first-draft report in about 15 seconds, where filing
              figures link to SEC and EDGAR and calculated figures show their
              formula and inputs.
            </p>
          </div>
          <div className="system-map" data-reveal>
            <div className="map-node map-sources">
              <span className="map-label">Sources</span>
              <ul>
                {sys.sources.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <span className="map-link map-link-a" aria-hidden="true">
              <span>parallel</span>
            </span>
            <div className="map-node map-api">
              <span className="map-label">FastAPI backend</span>
              <ol>
                {sys.pipeline.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ol>
              <span className="map-host">Deployed with Coolify on Hetzner</span>
            </div>
            <span className="map-link map-link-b" aria-hidden="true">
              <span>REST + SSE</span>
            </span>
            <div className="map-node map-app">
              <span className="map-label">React app</span>
              <ul>
                {sys.app.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
            <span className="map-link map-link-c" aria-hidden="true">
              <span>reports + cache</span>
            </span>
            <div className="map-node map-db">
              <span className="map-label">Postgres · Supabase</span>
              <ul>
                {sys.database.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <section
        className="redefinance-band engineering-system band-continued"
        aria-labelledby="decisions-title"
      >
        <div className="shell section">
          <div className="system-decisions">
            <h3 className="decisions-title" id="decisions-title">
              Four decisions behind the trail.
            </h3>
            <ol className="decision-notes">
              {sys.decisions.map((d, i) => (
                <li key={d.title} data-reveal>
                  <span>0{i + 1}</span>
                  <h4>{d.title}</h4>
                  <p>{d.text}</p>
                </li>
              ))}
            </ol>
            <Action href="/redefinance/">See the startup journey</Action>
          </div>
        </div>
      </section>
      <section className="shell section engineering-product" id="vista">
        <EngineeringChapter number="02" title="Product interfaces">
          <span className="chapter-project">Amala Vista</span>
        </EngineeringChapter>
        <div className="product-intro" data-reveal>
          <h3>
            Pick the apartment <em>on the building itself.</em>
          </h3>
          <p>
            Buyers explore the units on the building itself, filtering by rooms,
            floor, size and availability.
          </p>
        </div>
        <div className="product-stage" data-reveal>
          <ProjectPreview project="vista" />
        </div>
        <dl className="product-annotations">
          {vista.columns.map((c, i) => (
            <div key={c.label} data-reveal>
              <dt>
                <span aria-hidden="true">0{i + 1}</span>
                {c.label}
              </dt>
              <dd>{c.text}</dd>
            </div>
          ))}
        </dl>
        <Action href="https://polygon-showcase.vercel.app/" external>
          Explore Amala Vista
        </Action>
      </section>
      <section
        className="working-band pipeline-band engineering-pipeline"
        id="pipeline"
      >
        <div className="shell section">
          <EngineeringChapter number="03" title="Data pipelines" />
          <div className="pipeline-intro" data-reveal>
            <div className="pipeline-metric">
              <strong>
                1,500<span>+</span>
              </strong>
              <span>companies processed</span>
            </div>
            <div>
              <h3>
                From a company list
                <br />
                <em>to a ranked shortlist.</em>
              </h3>
              <p>
                Built for Amala Vista’s outreach across the Balkans and Turkey.
                Companies were enriched and ranked so outreach started with the
                ones most likely to need the product.
              </p>
            </div>
          </div>
          <div className="pipeline-panel" data-reveal>
            <ol className="workflow-steps">
              {pipeline.steps.map((step, n) => (
                <li key={step.phase}>
                  <span className="eyebrow">
                    0{n + 1} / {step.phase}
                  </span>
                  <div className="step-art">
                    <FlowVisual kind={step.visual} />
                    {n < pipeline.steps.length - 1 && (
                      <span className="step-connector" aria-hidden="true" />
                    )}
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.caption}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <ClientWebsites />
      <aside className="shell engineering-teaching">
        <div>
          <Eyebrow>My work with people</Eyebrow>
          <h2>I teach teams to build it, too.</h2>
          <p>
            AI training and facilitation that helps teams build and own their
            workflows. 80+ one-to-one sessions delivered.
          </p>
        </div>
        <Action href="/training/">Explore training & automation</Action>
      </aside>
    </div>
  );
}
