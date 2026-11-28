import { BestRoute } from "./best-route";
import { SectionHeading, Eyebrow } from "@/components/ui";
import { WorkshopFlow } from "./workshop-flow";
export function Workshop() {
  return (
    <section className="shell section workshop" id="bootcamp">
      <SectionHeading
        eyebrow="Workshop design & delivery"
        badge={
          <a
            className="workshop-partner"
            href="https://women-in-tech.org/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>in collaboration with</span>
            <img
              src="/logos/women-in-tech.png"
              alt="Women in Tech"
              width={700}
              height={343}
              loading="lazy"
            />
          </a>
        }
        side={
          <div className="workshop-facts">
            <span>
              <strong>5</strong> days
            </span>
            <span>
              <strong>~15</strong> participants
            </span>
            <span>Co-designed & delivered</span>
          </div>
        }
      >
        A working workflow.
        <br />
        <em>Built by the participants.</em>
      </SectionHeading>
      <WorkshopFlow />
      <div className="section-caption">
        <p>
          I co-designed and delivered the bootcamp with Marija Maneva.
          Participants built their own systems.
        </p>
        <span>Women in Tech Macedonia · June 2026</span>
      </div>
    </section>
  );
}
export function BestJourney() {
  return (
    <section className="best-band" id="community">
      <div className="shell section best">
        <div className="flex items-center justify-between gap-6 mb-10">
          <Eyebrow>Community & leadership</Eyebrow>
          <a
            href="https://best.org.mk/"
            target="_blank"
            rel="noopener noreferrer"
            className="best-logo-link"
          >
            <img
              src="/logos/best.svg"
              width={120}
              height={61}
              alt="BEST Skopje, Board of European Students of Technology"
              loading="lazy"
            />
          </a>
        </div>
        <h2>
          From getting the word out
          <br />
          to <em>bringing people together.</em>
        </h2>
        <BestRoute />
      </div>
    </section>
  );
}
