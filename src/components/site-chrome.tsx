import type { ReactNode } from "react";
import { AnalyticsConsent } from "@/components/analytics-consent";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ScrollReveal } from "@/components/scroll-reveal";
import { siteUrl } from "@/lib/config";
import { cvUrl, profile } from "@/content/site";
// Structured profile so search engines and AI assistants can identify Petar and his CV.
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  jobTitle: "AI Enablement & Automation, Software Engineer",
  description:
    "Software engineer turned AI trainer and automation consultant. 80+ live sessions teaching teams to build and own AI workflows, plus product engineering in React, Next.js and Python.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Skopje",
    addressCountry: "MK",
  },
  sameAs: [profile.linkedin],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Faculty of Computer Science and Engineering (FINKI), Ss. Cyril and Methodius University, Skopje",
  },
  knowsAbout: [
    "AI enablement",
    "AI training and facilitation",
    "Prompt engineering",
    "AI model output evaluation",
    "Workflow automation",
    "Make.com",
    "n8n",
    "Power Automate",
    "Zapier",
    "Claude",
    "Claude API",
    "React",
    "Next.js",
    "Python",
    "REST APIs",
    "Data pipelines and enrichment",
    "UX design and audits",
    "Go-to-market and outreach",
    "Fintech and equity research",
  ],
  subjectOf: {
    "@type": "DigitalDocument",
    name: "Petar Taneski CV",
    encodingFormat: "application/pdf",
    url: new URL(cvUrl, siteUrl).href,
  },
};
export function SiteChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <noscript>
        <style>{`.main-nav{display:flex!important;position:static!important;flex-wrap:wrap}.site-header{flex-wrap:wrap}.header-actions{display:none!important}.main-nav{width:100%}`}</style>
      </noscript>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <ScrollReveal />
      <AnalyticsConsent />
    </>
  );
}
