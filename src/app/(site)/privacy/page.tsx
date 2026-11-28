import type { Metadata } from "next";
import { profile } from "@/content/site";
import { AnalyticsPreferences } from "@/components/analytics-consent";
export const metadata: Metadata = { title: "Privacy" };
export default function Privacy() {
  return (
    <article className="shell section privacy-page" id="top">
      <p className="eyebrow">Last updated 20 October 2026</p>
      <h1>Your privacy.</h1>
      <h2>Who runs this site</h2>
      <p>
        Petar Taneski, Skopje, North Macedonia. For privacy questions or
        requests to access or delete information you have shared, email{" "}
        <a href={`mailto:${profile.email}`}>{profile.email}</a>.
      </p>
      <h2>Optional analytics and session replay</h2>
      <p>
        If you accept analytics, PostHog helps me understand which pages people
        visit, how they navigate and whether they contact me. Events can include
        page visits, campaign tags, workflow selections, project previews, CV
        clicks and successful form submissions. Browser and device information,
        timestamps and a random browser identifier help connect visits.
        Approximate location may be available depending on project settings.
      </p>
      <p>
        Session replay reconstructs interactions with the page; it is not a
        recording of your camera or screen outside this website. Input
        values are masked, and forms, dialogs and embedded sites are excluded. I
        do not send your name, email address, enquiry or feedback text to
        analytics, or use analytics to identify your LinkedIn profile.
      </p>
      <p>
        PostHog is configured for its EU Cloud service. Analytics browser
        storage is created only after acceptance. My consent preference is
        stored locally so the site remembers your choice. The free service
        currently retains event data for up to one year and recordings for one
        month. See{" "}
        <a
          href="https://posthog.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
        >
          PostHog’s privacy policy
        </a>{" "}
        for its processing practices.
      </p>
      <p>
        You can reject analytics and still use the entire site. You can withdraw
        consent below; this stops future analytics and recordings and clears the
        SDK’s browser persistence. It does not automatically delete events
        already collected.
      </p>
      <p>
        The legal basis for analytics and session replay is your consent.
      </p>
      <AnalyticsPreferences />
      <h2>Enquiries and feedback</h2>
      <p>
        When you submit a form, the details you choose to provide are sent
        through this site’s hosting service and Resend email delivery so I can
        read and respond. They are used for handling your request or improving
        the site, not added to analytics. I retain correspondence while it is
        needed for that purpose; contact me if you want it deleted. A local
        preference also remembers if you have sent feedback or asked not to be
        prompted again.
      </p>
      <h2>Hosting and external websites</h2>
      <p>
        Vercel hosts this site and may process technical request information,
        such as IP addresses and server logs, to deliver and secure it. External
        links and embedded project previews use their respective providers’
        privacy policies. Analytics consent here does not control those external
        services.
      </p>
      <p>
        Vercel and Resend may process data in the United States, under their
        standard data protection terms.
      </p>
      <h2>Your rights</h2>
      <p>
        You can ask to see, correct or delete your data by emailing me. If you
        are unhappy with how I handle it, you can complain to your local data
        protection authority, such as the ICO in the UK or the authority in
        your EU country.
      </p>
    </article>
  );
}
