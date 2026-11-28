"use client";
import { track } from "@/lib/analytics";
import { Fragment, useEffect, useRef, useState } from "react";
import type { Workflow } from "@/content/workflows";
import { ToolLogo } from "@/components/ui";
export function FlowVisual({
  kind,
}: {
  kind: Workflow["steps"][number]["visual"];
}) {
  return (
    <svg
      className="flow-visual"
      viewBox="0 0 100 68"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {kind === "invoice" ? (
        <>
          <rect className="accent" x="48" y="51" width="22" height="9" rx="2" />
          <rect x="27" y="3" width="46" height="62" rx="3" />
          <rect x="33" y="10" width="17" height="5" fill="currentColor" />
          <path d="M57 11h10M57 15h7M33 26h19M60 26h7M33 34h19M60 34h7M33 42h19M60 42h7M33 48h34" />
          <path d="M53 55.5h14" strokeWidth="3" />
          <circle cx="7" cy="26" r="2" fill="currentColor" />
          <circle cx="7" cy="34" r="2" fill="currentColor" />
          <circle cx="7" cy="42" r="2" fill="currentColor" />
          <path d="M11 26h11M11 34h11M11 42h11" strokeDasharray="2 3" />
        </>
      ) : kind === "thread" ? (
        <>
          <path d="M50 5v56" />
          <path d="M14 8h26a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H22l-5 4v-4h-3a4 4 0 0 1-4-4v-6a4 4 0 0 1 4-4z" />
          <path d="M60 24h26a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4h-3v4l-5-4H60a4 4 0 0 1-4-4v-6a4 4 0 0 1 4-4z" />
          <path d="M14 42h26a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4H14a4 4 0 0 1-4-4v-4a4 4 0 0 1 4-4z" />
          <circle cx="50" cy="15" r="2.5" fill="currentColor" />
          <circle cx="50" cy="31" r="2.5" fill="currentColor" />
          <circle cx="50" cy="48" r="2.5" fill="currentColor" />
          <circle className="accent-ring" cx="50" cy="62" r="4" />
        </>
      ) : kind === "followup" ? (
        <>
          <path d="M18 8h40a6 6 0 0 1 6 6v22a6 6 0 0 1-6 6H32l-12 10v-10h-2a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6z" />
          <circle cx="28" cy="25" r="2.5" fill="currentColor" />
          <circle cx="38" cy="25" r="2.5" fill="currentColor" />
          <circle cx="48" cy="25" r="2.5" fill="currentColor" />
          <circle className="accent-ring" cx="72" cy="46" r="15" />
          <path d="M72 38v8l6 4" strokeWidth="2" />
        </>
      ) : kind === "pipeline" ? (
        <>
          <rect x="7" y="6" width="26" height="56" rx="3" />
          <rect x="37" y="6" width="26" height="56" rx="3" />
          <rect x="67" y="6" width="26" height="56" rx="3" />
          <path d="M12 14h16M42 14h16M72 14h16" />
          <rect x="11" y="21" width="18" height="10" rx="2" />
          <rect x="11" y="35" width="18" height="10" rx="2" />
          <rect x="11" y="49" width="18" height="10" rx="2" />
          <rect x="41" y="21" width="18" height="10" rx="2" />
          <rect x="41" y="35" width="18" height="10" rx="2" />
          <rect
            className="accent"
            x="71"
            y="21"
            width="18"
            height="10"
            rx="2"
          />
          <rect x="71" y="21" width="18" height="10" rx="2" />
          <path d="m75 26 3 3 6-6" />
        </>
      ) : kind === "match" ? (
        <>
          <rect x="6" y="10" width="30" height="48" rx="3" />
          <path d="M12 18h10M12 26h18M12 38h18M12 50h18" />
          <path d="M64 10h21l9 9v39H64z M85 10v9h9" />
          <path d="M70 26h16M70 38h16" />
          <path d="M70 50c2-4 4-4 5 0s3 4 5 0 3-3 6-1" />
          <path
            d="M31 26c16 0 18 0 35 0M31 38c16 0 18 0 35 0"
            strokeDasharray="2 3"
          />
          <circle className="accent-ring" cx="50" cy="26" r="3" />
          <circle className="accent-ring" cx="50" cy="38" r="3" />
        </>
      ) : kind === "compare" ? (
        <>
          <rect className="accent" x="4" y="35" width="92" height="14" rx="3" />
          <path
            d="M12 14h24M12 28h24M12 42h24M12 56h24M62 14h24M62 28h24M62 42h13M62 56h24"
            strokeWidth="4"
          />
          <path d="M45 12h10M45 16h10M45 26h10M45 30h10M45 54h10M45 58h10M45 40h10M45 44h10M53 36l-6 12" />
        </>
      ) : kind === "report" ? (
        <>
          <rect x="24" y="8" width="52" height="57" rx="4" />
          <rect
            x="38"
            y="4"
            width="24"
            height="9"
            rx="2"
            fill="var(--color-paper)"
          />
          <path d="m30 25 3 3 6-6M30 39l3 3 6-6" strokeWidth="2" />
          <path d="M46 25h22M46 39h22M46 53h16" />
          <circle className="accent" cx="35" cy="53" r="5.5" />
          <path d="M35 50v3.2M35 56.2v.1" strokeWidth="2" />
        </>
      ) : kind === "companies" ? (
        <>
          <path d="M8 62V26h18v36M26 62V12h22v50M48 62V32h16v30M64 62V20h24v42M4 62h92" />
          <path d="M13 34h8M13 42h8M13 50h8M31 20h12M31 28h12M31 36h12M31 44h12M53 40h6M53 48h6M69 28h14M69 36h14M69 44h14" />
          <rect className="accent" x="31" y="52" width="12" height="10" />
          <path d="M31 62V52h12v10" />
        </>
      ) : kind === "enrich" ? (
        <>
          <rect x="10" y="8" width="54" height="52" rx="4" />
          <circle cx="24" cy="22" r="6" />
          <path d="M34 19h22M34 25h14M18 37h38M18 45h38M18 53h24" />
          <circle className="accent-ring" cx="74" cy="44" r="14" />
          <path d="M74 37v14M67 44h14" strokeWidth="2" />
        </>
      ) : kind === "research" ? (
        <>
          <rect x="6" y="8" width="70" height="50" rx="4" />
          <path d="M6 18h70" />
          <circle cx="12" cy="13" r="1.3" fill="currentColor" />
          <circle cx="17" cy="13" r="1.3" fill="currentColor" />
          <path d="M14 28h30M14 36h22M14 44h26" />
          <circle className="accent-ring" cx="70" cy="42" r="11" />
          <path d="m78 50 12 12" strokeWidth="3" />
        </>
      ) : kind === "score" ? (
        <>
          <rect className="accent" x="4" y="8" width="92" height="14" rx="3" />
          <path d="M10 15h4M10 31h4M10 47h4M10 61h4" strokeWidth="2" />
          <path d="M22 15h64M22 31h48M22 47h34M22 61h20" strokeWidth="5" />
        </>
      ) : kind === "sheet" ? (
        <>
          <rect x="12" y="8" width="76" height="52" rx="4" />
          <path d="M12 22h76M12 35h76M12 48h76M35 22v38M61 22v38" />
          <path d="M12 8h76v14H12z" fill="currentColor" opacity=".12" />
        </>
      ) : kind === "mail" ? (
        <>
          <rect x="12" y="13" width="76" height="46" rx="5" />
          <path d="m14 16 36 25 36-25" />
        </>
      ) : (
        <>
          <rect x="8" y="8" width="27" height="20" rx="3" />
          <rect x="8" y="40" width="27" height="20" rx="3" />
          <path d="M35 18h13v16h20M35 50h13V34m14-6 6 6-6 6" />
          <rect x="70" y="23" width="23" height="23" rx="4" />
        </>
      )}
    </svg>
  );
}
export function WorkflowLedger({ items }: { items: readonly Workflow[] }) {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (el) el.dataset.enhanced = "true";
    let frame = 0;
    const align = (target: HTMLElement) => {
      const html = document.documentElement;
      html.style.scrollBehavior = "auto";
      target.scrollIntoView({ block: "start" });
      requestAnimationFrame(() => html.style.removeProperty("scroll-behavior"));
    };
    const fromHash = () => {
      const hash = decodeURIComponent(location.hash.slice(1));
      const index = items.findIndex(
        (f) =>
          hash === `flow-${f.id}` ||
          (hash === "workflows" && f.id === "events"),
      );
      if (index >= 0) {
        setActive(index);
        // A shared workflow link should show the section heading and selected tab.
        return {
          target: document.getElementById("workflows") ?? el,
          workflow: true,
        };
      }
      return {
        target: hash ? document.getElementById(hash) : null,
        workflow: false,
      };
    };
    const jump = () => {
      const { target, workflow } = fromHash();
      // Collapsing inactive panels can also strand links to later sections.
      const afterLedger =
        el &&
        target &&
        (target === el ||
          Boolean(
            el.compareDocumentPosition(target) &
            Node.DOCUMENT_POSITION_FOLLOWING,
          ));
      if (!target || (!workflow && !afterLedger)) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => align(target));
    };
    jump();
    window.addEventListener("hashchange", jump);
    if (document.readyState !== "complete")
      window.addEventListener("load", jump, { once: true });
    return () => {
      window.removeEventListener("hashchange", jump);
      cancelAnimationFrame(frame);
      window.removeEventListener("load", jump);
      if (el) delete el.dataset.enhanced;
    };
  }, [items]);
  if (!items.length) return null;
  const activate = (index: number, focus = false) => {
    if (index !== active && items[index])
      track("workflow_selected", { workflow: items[index].id });
    setActive(index);
    if (focus)
      root.current
        ?.querySelector<HTMLButtonElement>(`#tab-${items[index]?.id}`)
        ?.focus();
  };
  return (
    <div ref={root} className="ledger" id="automation">
      <div
        role="tablist"
        aria-label="Workflow examples"
        className="ledger-tabs"
      >
        {items.map((flow, i) => (
          <button
            key={flow.id}
            id={`tab-${flow.id}`}
            role="tab"
            aria-controls={`flow-${flow.id}`}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => activate(i)}
            onPointerEnter={(e) => {
              if (
                e.pointerType === "mouse" &&
                !root.current
                  ?.querySelector("[role=tabpanel][data-active=true]")
                  ?.contains(document.activeElement)
              )
                activate(i);
            }}
            onKeyDown={(e) => {
              let next = i;
              if (e.key === "ArrowRight") next = (i + 1) % items.length;
              else if (e.key === "ArrowLeft")
                next = (i + items.length - 1) % items.length;
              else if (e.key === "Home") next = 0;
              else if (e.key === "End") next = items.length - 1;
              else return;
              e.preventDefault();
              activate(next, true);
            }}
          >
            <span className="tab-number" aria-hidden="true">
              0{i + 1}
            </span>
            {flow.label}
          </button>
        ))}
      </div>
      {items.map((flow, i) => (
        <div
          key={flow.id}
          className="ledger-panel"
          data-active={i === active}
          id={`flow-${flow.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${flow.id}`}
          tabIndex={0}
        >
          <div className="ledger-heading">
            <h3>{flow.title}</h3>
            <p>{flow.description}</p>
          </div>
          {flow.layout === "loop" ? (
            <div className="prompt-flow">
              {flow.steps
                .filter((step) => step.role === "start")
                .map((step) => (
                  <div key={step.phase} className="flow-step">
                    <h4>{step.title}</h4>
                    <p>{step.caption}</p>
                  </div>
                ))}
              <span className="flow-link" aria-hidden="true" />
              {flow.steps
                .filter((step) => step.role === "loop")
                .map((step, n) => (
                  <Fragment key={step.phase}>
                    {n === 1 && (
                      <div className="loop-link">
                        <svg viewBox="0 0 160 150" aria-hidden="true">
                          <defs>
                            <marker
                              id="loop-head"
                              viewBox="0 0 10 10"
                              refX="7"
                              refY="5"
                              markerWidth="8"
                              markerHeight="8"
                              orient="auto"
                            >
                              <path
                                d="M1 1 L8 5 L1 9"
                                fill="none"
                                stroke="#6f9161"
                                strokeWidth="1.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </marker>
                          </defs>
                          <path
                            d="M25.5 55.2 A58 58 0 0 1 134.5 55.2"
                            markerEnd="url(#loop-head)"
                          />
                          <path
                            d="M134.5 94.8 A58 58 0 0 1 25.5 94.8"
                            markerEnd="url(#loop-head)"
                          />
                        </svg>
                        <span className="loop-logos">
                          {flow.logos.map((logo) => (
                            <ToolLogo key={logo} file={logo} />
                          ))}
                        </span>
                      </div>
                    )}
                    <div className="flow-step">
                      <h4>{step.title}</h4>
                      <p>{step.caption}</p>
                    </div>
                  </Fragment>
                ))}
            </div>
          ) : (
            <ul
              className="workflow-steps ledger-tools"
              data-count={flow.steps.length}
            >
              {flow.steps.map((step) => (
                <li key={step.phase}>
                  <h4>{step.title}</h4>
                  <div className="step-art">
                    {step.logos.length > 0 ? (
                      <div className="flex items-center gap-3">
                        {step.logos.map((logo) => (
                          <ToolLogo key={logo} file={logo} />
                        ))}
                      </div>
                    ) : (
                      <FlowVisual kind={step.visual} />
                    )}
                  </div>
                  <p>{step.caption}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
