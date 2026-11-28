"use client";
import { useState } from "react";
import { Picture } from "@/components/ui";
import { redefinanceLinks } from "@/content/site";
// Set to true to bring back the embedded live report once Redefinance allows framing.
const SHOW_LIVE_REPORT = false;
export function VenturePreview() {
  const { app } = redefinanceLinks;
  const report = SHOW_LIVE_REPORT ? redefinanceLinks.report : null;
  const [interactive, setInteractive] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const href = report ?? app;
  return (
    <div className="project-window venture-preview">
      <div className="window-bar">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>research.tryredefinance.com</span>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Open Redefinance research"
        >
          ↗
        </a>
      </div>
      <div className="project-screen">
        {report ? (
          <>
            {!loaded && <p className="report-loading">Loading the report…</p>}
            <iframe
              src={report}
              title="Redefinance equity research report"
              loading="lazy"
              sandbox="allow-scripts allow-same-origin allow-popups"
              referrerPolicy="no-referrer"
              className={loaded ? "is-loaded" : undefined}
              onLoad={() => setLoaded(true)}
            />
            {!interactive && (
              <button
                className="report-overlay"
                onClick={() => setInteractive(true)}
              >
                <span className="report-overlay-label">
                  <span aria-hidden="true" />
                  Click to interact
                </span>
              </button>
            )}
          </>
        ) : (
          <a
            className="research-shot"
            href={app}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Open Redefinance research in a new tab"
          >
            <Picture
              name="research"
              alt="Redefinance research app home page"
              priority
            />
          </a>
        )}
      </div>
      <div className="window-footer">
        <span>{report ? "Live report" : "Proof of concept"}</span>
        <a href={href} target="_blank" rel="noopener noreferrer">
          {report ? "Open the report" : "Open the tool"}{" "}
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </div>
  );
}
