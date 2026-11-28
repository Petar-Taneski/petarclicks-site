import { PortraitHero } from "@/features/portrait-hero";
import { CareerTimeline } from "@/features/career-timeline";
import { References } from "@/components/references";
import { Eyebrow } from "@/components/ui";
import { milestones, principles } from "@/content/site";
import { WorkSituations } from "@/components/work-situations";
import { FeedbackNudge } from "@/features/feedback-nudge";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Petar Clicks | Petar Taneski",
  "Petar Taneski: software engineer, AI instructor and facilitator. Explore my engineering, training, automation and startup experience.",
  "/",
);
export default function Home() {
  return (
    <>
      <PortraitHero mode="home" />
      <References />
      <section
        className="shell section ways-section"
        id="work-together"
        aria-labelledby="ways-title"
      >
        <div className="ways-heading">
          <div>
            <Eyebrow>Where the time goes</Eyebrow>
            <h2 id="ways-title">
              What would your team do
              <br />
              <em>with the time back?</em>
            </h2>
          </div>
          <p className="ways-proof">
            <strong>80+</strong>
            <span>
              one-to-one sessions teaching
              <br />
              people to build their own.
            </span>
          </p>
        </div>
        <WorkSituations />
      </section>
      <CareerTimeline
        id="journey"
        eyebrow="How it connects"
        heading={
          <>
            How I<br />
            <em>got here.</em>
          </>
        }
        intro="Each step added something. Today, I bring the building and the teaching together."
        items={milestones}
      />
      <section className="working-band" aria-labelledby="working-title">
        <div className="shell section">
          <Eyebrow>Working together</Eyebrow>
          <h2 id="working-title">
            We’ll work well <em>together if…</em>
          </h2>
          <ol className="principles">
            {principles.map((p, i) => (
              <li key={p.title}>
                <span className="principle-number" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3>{p.title}</h3>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <FeedbackNudge />
    </>
  );
}
