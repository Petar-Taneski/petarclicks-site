"use client";
import { useEffect, useRef, useState } from "react";
import { ToolLogo, Eyebrow } from "@/components/ui";
import { useReducedMotion } from "@/lib/motion";

const nodes = [
  {
    id: "receive",
    tool: "Lovable",
    logo: "lovable.svg",
    phase: "01 / Receive",
    text: "An application is submitted.",
  },
  {
    id: "route",
    tool: "Make",
    logo: "make.svg",
    phase: "02 / Connect",
    text: "Route the submission.",
  },
  {
    id: "track",
    tool: "Google Sheets",
    logo: "google-sheets.svg",
    phase: "Track & measure",
    text: "Full application tracking and metrics.",
  },
  {
    id: "reply",
    tool: "Gmail",
    logo: "gmail.svg",
    phase: "Respond",
    text: "Send an automatic reply.",
  },
  {
    id: "notify",
    tool: "Telegram",
    logo: "telegram.svg",
    phase: "Optional extension",
    text: "Send a notification.",
  },
] as const;
type Point = { x: number; y: number };
type Wires = { trunk: string; branches: string[] };

export function WorkshopFlow() {
  const root = useRef<HTMLDivElement>(null);
  const [wires, setWires] = useState<Wires>({ trunk: "", branches: [] });
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => {
      const box = el.getBoundingClientRect();
      const mobile = window.matchMedia("(max-width: 750px)").matches;
      const point = (id: string, side: "in" | "out"): Point | null => {
        const pin = el.querySelector(`[data-node="${id}"] .flow-pin-${side}`);
        if (!pin) return null;
        const rect = pin.getBoundingClientRect();
        return {
          x: rect.left - box.left + rect.width / 2,
          y: rect.top - box.top + rect.height / 2,
        };
      };
      const curve = (a: Point, b: Point) => {
        const mid = (a.x + b.x) / 2;
        return `M${a.x},${a.y} C${mid},${a.y} ${mid},${b.y} ${b.x},${b.y}`;
      };
      const start = point("receive", "out");
      const hub = point("route", "in");
      const source = point("route", "out");
      if (!start || !hub || !source) return;
      const trunk = mobile
        ? `M${start.x},${start.y} C${start.x - 20},${start.y + 25} ${hub.x - 20},${hub.y - 25} ${hub.x},${hub.y}`
        : curve(start, hub);
      const branches = nodes.slice(2).map((n, i) => {
        const end = point(n.id, "in");
        if (!end) return "";
        if (!mobile) return curve(source, end);
        const lane = 12 + i * 9;
        return `M${source.x},${source.y} C${lane},${source.y + 16} ${lane},${source.y + 36} ${lane},${source.y + 54} L${lane},${end.y - 26} Q${lane},${end.y} ${end.x},${end.y}`;
      });
      setWires({ trunk, branches });
    };
    const resize = new ResizeObserver(measure);
    resize.observe(el);
    el.querySelectorAll("li").forEach((node) => resize.observe(node));
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry?.isIntersecting ?? false),
    );
    observer.observe(el);
    measure();
    return () => {
      resize.disconnect();
      observer.disconnect();
    };
  }, []);
  return (
    <div
      ref={root}
      className="workshop-branching"
      aria-label="Lovable sends an application to Make, which routes it to Google Sheets, Gmail and optional Telegram notifications."
    >
      <svg className="workshop-connectors" aria-hidden="true">
        <path d={wires.trunk} />
        {wires.branches.map((d, i) => (
          <path key={i} d={d} className={i === 2 ? "optional" : undefined} />
        ))}
        {visible && !reduced && wires.trunk && (
          <>
            <circle r="3">
              <animateMotion
                dur="5s"
                repeatCount="indefinite"
                path={wires.trunk}
                keyTimes="0;0.3;1"
                keyPoints="0;1;1"
                calcMode="linear"
              />
            </circle>
            {wires.branches.map((d, i) => (
              <circle key={i} r="3">
                <animateMotion
                  dur="5s"
                  repeatCount="indefinite"
                  path={d}
                  keyTimes="0;0.3;0.9;1"
                  keyPoints="0;0;1;1"
                  calcMode="linear"
                />
              </circle>
            ))}
          </>
        )}
      </svg>
      <ol>
        {nodes.map((n) => (
          <li key={n.id} data-node={n.id}>
            <span className="flow-pin flow-pin-in" aria-hidden="true" />
            <span className="flow-pin flow-pin-out" aria-hidden="true" />
            <ToolLogo file={n.logo} />
            <Eyebrow>{n.phase}</Eyebrow>
            <h3>{n.tool}</h3>
            <p>{n.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
