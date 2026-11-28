"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { TimelineItem } from "@/content/site";
import { Action, Eyebrow } from "@/components/ui";
const pad = (n: number) => String(n).padStart(2, "0");
export function CareerTimeline({
  id,
  eyebrow,
  heading,
  intro,
  items,
}: {
  id: string;
  eyebrow: string;
  heading: ReactNode;
  intro: string;
  items: readonly TimelineItem[];
}) {
  const list = useRef<HTMLOListElement>(null);
  const base = useRef<SVGPathElement>(null);
  const progress = useRef<SVGPathElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const el = list.current;
    const line = base.current;
    const fill = progress.current;
    if (!el || !line || !fill) return;
    const stops = Array.from(el.querySelectorAll<HTMLElement>(":scope > li"));
    let raf = 0;
    let length = 0;
    let current = -1;
    const update = () => {
      raf = 0;
      if (length) {
        // Fill the curve down to the reading line, found by bisecting the path by height.
        const target = innerHeight * 0.48 - el.getBoundingClientRect().top;
        let lo = 0;
        let hi = length;
        for (let i = 0; i < 16; i++) {
          const mid = (lo + hi) / 2;
          if (line.getPointAtLength(mid).y < target) lo = mid;
          else hi = mid;
        }
        fill.style.strokeDashoffset = String(length - lo);
      }
      let found = 0;
      stops.forEach((s, i) => {
        if (s.getBoundingClientRect().top <= innerHeight * 0.52) found = i;
      });
      if (found !== current) {
        current = found;
        setActive(found);
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const measure = () => {
      const r = el.getBoundingClientRect();
      const pts = stops.flatMap((s) => {
        const m = s.querySelector(".timeline-marker")?.getBoundingClientRect();
        return m
          ? [{ x: m.left - r.left + m.width / 2, y: m.top - r.top + m.height / 2 }]
          : [];
      });
      const first = pts[0];
      if (!first) return;
      let d = `M${first.x},${first.y}`;
      pts.slice(1).forEach((p, i) => {
        const prev = pts[i];
        if (!prev) return;
        const dy = (p.y - prev.y) / 2;
        d += ` C${prev.x},${prev.y + dy} ${p.x},${p.y - dy} ${p.x},${p.y}`;
      });
      line.setAttribute("d", d);
      fill.setAttribute("d", d);
      length = line.getTotalLength();
      fill.style.strokeDasharray = String(length);
      update();
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return (
    <section id={id} className="shell section career-section">
      <div className="career-sticky">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2>{heading}</h2>
        <p>{intro}</p>
        <div className="chapter" aria-hidden="true">
          <span>
            {pad(active + 1)} / {pad(items.length)}
          </span>
          <strong key={active} className="is-changing">
            {items[active]?.chapter}
          </strong>
        </div>
      </div>
      <ol ref={list} className="timeline">
        <svg className="timeline-line" aria-hidden="true">
          <path ref={base} />
          <path ref={progress} className="timeline-progress" />
        </svg>
        {items.map((m, i) => (
          <li
            key={m.title}
            className={
              i === active ? "is-current" : i < active ? "is-past" : undefined
            }
          >
            <span className="timeline-marker" aria-hidden="true" />
            <span className="eyebrow">{m.year}</span>
            <h3>
              {m.logo && (
                <img
                  className="inline-logo"
                  src={`/logos/${m.logo}`}
                  alt=""
                  width={24}
                  height={24}
                />
              )}
              {m.title}
            </h3>
            <p>{m.text}</p>
            {m.href && <Action href={m.href}>{m.action}</Action>}
          </li>
        ))}
      </ol>
    </section>
  );
}
