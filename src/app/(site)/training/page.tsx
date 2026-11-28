import { SessionCounter } from "@/features/session-counter";
import { WorkflowLedger } from "@/features/workflow-ledger";
import { Workshop, BestJourney } from "@/features/workshop";
import { Action, Eyebrow, SectionHeading } from "@/components/ui";
import { workflows } from "@/content/workflows";
import { publicRelease } from "@/lib/config";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Training & automation",
  "Practical AI training and automation coaching that helps teams build and own their workflows, and spend the time they get back on work that needs them. 80+ one-to-one sessions delivered.",
  "/training/",
);
export default function Training() {
  const visible = workflows.filter(
    (w) => !publicRelease || w.status !== "pending",
  );
  return (
    <>
      <section id="top" className="shell training-hero">
        <div>
          <Eyebrow>AI training · Facilitation · Automation</Eyebrow>
          <h1>
            <span>Your team builds it.</span>
            <em>Your team keeps the time.</em>
          </h1>
          <p className="hero-description">
            Implementation coaching that helps your team hand repetitive work to
            AI, build it themselves, and spend the time on work that needs them.
          </p>
        </div>
        <SessionCounter />
        <nav className="hero-next" aria-label="On this page">
          <a
            className="hero-next-lead"
            href={visible.length ? "#automation" : "#bootcamp"}
          >
            {visible.length ? "Use cases" : "Workshop design"}
            <span className="hero-next-arrow" aria-hidden="true">
              ↓
            </span>
          </a>
          {visible.length > 0 && (
            <ul>
              {visible.map((w, i) => (
                <li key={w.id}>
                  <a href={`#flow-${w.id}`}>
                    <span aria-hidden="true">0{i + 1}</span>
                    {w.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </nav>
      </section>
      {visible.length > 0 && (
        <section className="shell section" id="workflows">
          <SectionHeading
            eyebrow="01 / People & process"
            description="Three workflows built with three different businesses. See what each step takes off someone’s plate, and what stays with the person."
          >
            Your work.
            <br />
            <em>More time for what matters.</em>
          </SectionHeading>
          <WorkflowLedger items={visible} />
        </section>
      )}
      <section className="shell section guided-section">
        <div className="guided-process">
          <Eyebrow>You build it. I make sure you can.</Eyebrow>
          {[
            {
              title: "Understand the task.",
              text: "Align on the inputs and the result.",
            },
            {
              title: "Build and test together.",
              text: "They share their screen. We work through each step.",
            },
            {
              title: "Explain the decisions.",
              text: "Make room to question, troubleshoot and try again.",
            },
          ].map((p, i) => (
            <article key={p.title}>
              <span className="eyebrow">0{i + 1}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </article>
          ))}
        </div>
      </section>
      <Workshop />
      <BestJourney />
      <aside className="shell section crosslink">
        <Eyebrow>My engineering background</Eyebrow>
        <h2>I build software, too.</h2>
        <p>Applications, dashboards, integrations and complete solutions.</p>
        <Action href="/engineering/">Explore engineering</Action>
      </aside>
    </>
  );
}
