import { AnalyticsPreferences } from "./analytics-consent";
import { cvUrl, profile } from "@/content/site";
import { ContactDialog } from "@/features/contact-dialog";
import { ActionContent, Eyebrow } from "./ui";
export function Footer() {
  return (
    <footer id="contact" className="contact">
      <div className="shell">
        <Eyebrow>The next conversation</Eyebrow>
        <div className="contact-main">
          <div>
            <h2>
              What are you
              <br />
              <em>working on?</em>
            </h2>
            <p>
              An engineering role, a training programme, or a workflow you want
              to improve. Let’s talk.
            </p>
          </div>
          <div className="contact-actions">
            <ContactDialog />
            <a className="action" href={cvUrl} download="Petar-Taneski-CV.pdf">
              <ActionContent icon="↓">Download CV</ActionContent>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn ↗
          </a>
          <span>{profile.location}</span>
          <a href="/llms.txt">Reading through AI? A note from me</a>
          <a href="/privacy/">Privacy</a>
          <AnalyticsPreferences />
          <a href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
