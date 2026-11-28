"use client";
import { track } from "@/lib/analytics";
import { useEffect, useRef, useState } from "react";
import { EngineeringChapter } from "@/components/engineering-chapter";
import { Picture } from "@/components/ui";
const sites = {
  amala: {
    url: "https://amalasolutions.com/",
    domain: "amalasolutions.com",
    name: "Amala Solutions",
  },
  squeeze: {
    url: "https://squeezecreative.co/",
    domain: "squeezecreative.co",
    name: "Squeeze Creative",
  },
  vista: {
    url: "https://polygon-showcase.vercel.app/",
    domain: "polygon-showcase.vercel.app",
    name: "Amala Vista",
  },
} as const;
export function ProjectPreview({ project }: { project: keyof typeof sites }) {
  const site = sites[project];
  const [open, setOpen] = useState(false),
    [loaded, setLoaded] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);
  return (
    <div className="project-window">
      <div className="window-bar">
        <span className="window-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{site.domain}</span>
        <a
          href={site.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${site.name}`}
        >
          ↗
        </a>
      </div>
      <div className="project-screen">
        <Picture
          name={project}
          alt={`${site.name} website screenshot`}
          sizes={
            project === "vista"
              ? "(max-width: 700px) 90vw, (max-width: 1300px) 85vw, 1100px"
              : "(max-width: 700px) 92vw, 50vw"
          }
        />
        {open && (
          <iframe
            title={`${site.name} live website`}
            src={site.url}
            sandbox="allow-scripts allow-same-origin"
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
          />
        )}
      </div>
      <div className="window-footer">
        <span>
          {open
            ? loaded
              ? "Live preview"
              : "Loading preview…"
            : "Actual website"}
        </span>
        <button
          ref={button}
          className="preview-toggle"
          aria-expanded={open}
          onClick={() => {
            setLoaded(false);
            setOpen(!open);
            if (!open) track("project_preview_opened", { project: site.name });
          }}
        >
          {open ? "Close preview" : "Explore live"}
        </button>
        <a
          className="mobile-site-link"
          href={site.url}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open website ↗
        </a>
      </div>
      {open && (
        <p className="embed-fallback">
          Preview not appearing?{" "}
          <a href={site.url} target="_blank" rel="noopener noreferrer">
            Open {site.name} in a new tab.
          </a>
        </p>
      )}
    </div>
  );
}
export function ClientWebsites() {
  return (
    <section className="shell section engineering-gallery" id="websites">
      <EngineeringChapter number="04" title="Interface craft">
        <span className="chapter-project">
          Two websites, coded from scratch
        </span>
      </EngineeringChapter>
      <div className="engineering-gallery-grid">
        <article data-reveal>
          <ProjectPreview project="amala" />
          <div className="gallery-caption">
            <a
              className="eyebrow gallery-link"
              href={sites.amala.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Amala Solutions <span aria-hidden="true">↗</span>
            </a>
            <h3>
              A little atmosphere.
              <br />
              <em>A lot of engineering.</em>
            </h3>
            <p>
              Coded from scratch, with the visual design developed alongside a
              design collaborator. The particle and wave hero was my own concept
              and build.
            </p>
          </div>
        </article>
        <article data-reveal>
          <ProjectPreview project="squeeze" />
          <div className="gallery-caption">
            <a
              className="eyebrow gallery-link"
              href={sites.squeeze.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              Squeeze Creative <span aria-hidden="true">↗</span>
            </a>
            <h3>
              Every transition
              <br />
              <em>has a job.</em>
            </h3>
            <p>
              Custom code, animation and scroll interactions, implemented from
              scratch to bring a designer’s visual and motion direction to life.
            </p>
          </div>
        </article>
      </div>
    </section>
  );
}
