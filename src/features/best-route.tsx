"use client";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/lib/motion";
import { Eyebrow } from "@/components/ui";
export function BestRoute() {
  const root = useRef<HTMLDivElement>(null);
  const [path, setPath] = useState("");
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => {
      const r = el.getBoundingClientRect();
      const pins = Array.from(el.querySelectorAll(".best-pin")).map((n) => {
        const p = n.getBoundingClientRect();
        return {
          x: p.left - r.left + p.width / 2,
          y: p.top - r.top + p.height / 2,
        };
      });
      const a = pins[0],
        b = pins[1];
      if (!a || !b) return;
      const mid = (a.x + b.x) / 2;
      // Enter the first pin along the same direction the curve leaves it, from a flat start.
      const t = (a.x * 0.5) / (mid - a.x);
      const inY = a.y + t * 100;
      const startY = inY + 10;
      // Leave the second pin rising and keep rising to the edge.
      const outX = 2 * b.x - mid;
      const end = r.width - 6;
      setPath(
        `M0 ${startY} C${a.x * 0.25} ${startY} ${a.x * 0.5} ${inY} ${a.x} ${a.y} C${mid} ${a.y - 100} ${mid} ${b.y + 15} ${b.x} ${b.y} C${outX} ${b.y - 15} ${end - 90} ${b.y - 40} ${end} ${b.y - 70}`,
      );
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    measure();
    const observer = new IntersectionObserver((entries) =>
      setVisible(entries.some((e) => e.isIntersecting)),
    );
    observer.observe(el);
    return () => {
      ro.disconnect();
      observer.disconnect();
    };
  }, []);
  return (
    <div
      ref={root}
      className={`best-path ${visible && !reduced ? "route-visible" : ""}`}
    >
      <svg aria-hidden="true">
        <path d={path} />
        {visible && !reduced && (
          <circle r="3" fill="#20583e">
            <animateMotion dur="5s" repeatCount="indefinite" path={path} />
          </circle>
        )}
      </svg>
      <article>
        <span className="best-pin" />
        <Eyebrow>2021–2022</Eyebrow>
        <h3>PR Coordinator</h3>
        <p>
          Communication. Community.
          <br />
          Getting people involved.
        </p>
      </article>
      <article>
        <span className="best-pin" />
        <Eyebrow>2022–2023</Eyebrow>
        <h3>President</h3>
        <p>
          Leading a student organisation, organising events and facilitating
          discussions.
        </p>
      </article>
    </div>
  );
}
