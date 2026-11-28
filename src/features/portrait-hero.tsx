"use client";
import { useEffect, useRef, type ReactNode } from "react";
import outlines from "@/content/outlines.json";
import { clamp, smooth, useReducedMotion } from "@/lib/motion";
import { Action, Eyebrow } from "@/components/ui";

type Point = { x: number; y: number; seed: number };
export function PortraitHero({
  mode,
  next,
}: {
  mode: "home" | "engineering";
  next?: ReactNode;
}) {
  const section = useRef<HTMLElement>(null),
    img = useRef<HTMLImageElement>(null),
    canvas = useRef<HTMLCanvasElement>(null),
    trigger = useRef<HTMLButtonElement>(null);
  const replay = useRef<() => void>(() => {});
  const reduced = useReducedMotion();
  const binary = mode === "engineering";
  useEffect(() => {
    const root = section.current,
      image = img.current,
      surface = canvas.current,
      button = trigger.current;
    if (!root || !image || !surface || !button) return;
    const ctx = surface.getContext("2d");
    if (!ctx) return;
    let raf = 0,
      timer: ReturnType<typeof setTimeout> | undefined,
      disposed = false,
      running = false,
      initialized = false,
      start = 0;
    const raw = binary ? outlines.laptop : outlines.portrait;
    const points: Point[] = raw.flatMap((p, i) => {
      const x = p[0],
        y = p[1];
      return x === undefined || y === undefined
        ? []
        : [{ x, y, seed: ((i * 37) % 101) / 101 }];
    });
    let width = 0,
      height = 0,
      box = { x: 0, y: 0, w: 0, h: 0 },
      origin = { x: 0, y: 0 };
    function measure() {
      if (!root || !image || !surface || !ctx || !button) return;
      const r = root.getBoundingClientRect(),
        ir = image.getBoundingClientRect(),
        br = button.getBoundingClientRect();
      width = r.width;
      height = r.height;
      const dpr = Math.min(devicePixelRatio || 1, 1.5);
      surface.width = Math.round(width * dpr);
      surface.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      box = {
        x: ir.left - r.left,
        y: ir.top - r.top,
        w: ir.width,
        h: ir.height,
      };
      origin = {
        x: br.left - r.left + br.width * 0.6,
        y: br.top - r.top + br.height * 0.5,
      };
    }
    function finish() {
      running = false;
      cancelAnimationFrame(raf);
      if (timer) clearTimeout(timer);
      root?.style.setProperty("--portrait-opacity", "1");
      if (root) root.dataset.animation = "settled";
      ctx?.clearRect(0, 0, width, height);
    }
    function frame(now: number) {
      if (disposed || !running || !ctx || !root) return;
      const duration =
        width < 700 ? (binary ? 2300 : 1200) : binary ? 3400 : 1900;
      const t = clamp((now - start) / duration),
        reveal = smooth((t - (binary ? 0.84 : 0.7)) / (binary ? 0.16 : 0.3));
      root.style.setProperty("--portrait-opacity", String(reveal));
      ctx.clearRect(0, 0, width, height);
      // The typed binary listing is drawn larger than the dots it becomes.
      const scale = width < 700 ? 1.2 : 1.8;
      const cols = Math.max(8, Math.floor(width / (11 * scale)));
      const typed = Math.floor(clamp(t / 0.32) * points.length);
      points.forEach((p, i) => {
        const endX = box.x + p.x * box.w,
          endY = box.y + p.y * box.h;
        let x: number, y: number, size: number;
        if (binary) {
          if (i >= typed) return;
          const rowX = (i % cols) * (width / cols),
            rowY = 16 * scale + Math.floor(i / cols) * 16 * scale;
          const release =
              0.34 + ((i % cols) / cols) * 0.045 + Math.floor(i / cols) * 0.008,
            travel = clamp((t - release) / 0.41),
            u = smooth(travel),
            m = 1 - u;
          const dx = endX - rowX,
            dy = endY - rowY,
            bow = Math.sin(i * 0.37) * 18;
          x =
            m * m * m * rowX +
            3 * m * m * u * (rowX + dx * 0.24 + bow) +
            3 * m * u * u * (endX - dx * 0.18 + bow * 0.5) +
            u * u * u * endX;
          y =
            m * m * m * rowY +
            3 * m * m * u * (rowY + dy * 0.12 - 24) +
            3 * m * u * u * (endY - dy * 0.22) +
            u * u * u * endY;
          size =
            (9 + p.seed * 2) * scale * (1 - u) +
            (5 + p.seed * 3) * u +
            Math.sin(Math.PI * travel) ** 2 * (10 + p.seed * 5);
        } else {
          const u = smooth((t - p.seed * 0.15) / 0.72),
            m = 1 - u,
            angle = p.seed * Math.PI * 2,
            spread = width < 700 ? 65 : 160;
          const c1x = origin.x + Math.cos(angle) * spread,
            c1y = origin.y + Math.sin(angle) * spread,
            c2x = endX + (p.seed - 0.5) * box.w * 0.7,
            c2y = endY - box.h * 0.18;
          x =
            m * m * m * origin.x +
            3 * m * m * u * c1x +
            3 * m * u * u * c2x +
            u * u * u * endX;
          y =
            m * m * m * origin.y +
            3 * m * m * u * c1y +
            3 * m * u * u * c2y +
            u * u * u * endY;
          size = 0.8 + p.seed * 1.1;
          if (t < 0.8) {
            ctx.fillStyle = `rgba(32,88,62,${0.2 * (1 - reveal)})`;
            ctx.fillRect(endX, endY, 1, 1);
          }
        }
        ctx.fillStyle =
          i % 4 === 0
            ? `rgba(110,153,61,${0.85 * (1 - reveal)})`
            : `rgba(32,88,62,${0.8 * (1 - reveal)})`;
        if (binary) {
          ctx.font = `${size}px monospace`;
          ctx.fillText(i % 2 ? "1" : "0", x, y);
        } else {
          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      if (t >= 1) finish();
      else raf = requestAnimationFrame(frame);
    }
    function play() {
      if (disposed || reduced) {
        finish();
        return;
      }
      finish();
      measure();
      root?.style.setProperty("--portrait-opacity", "0");
      if (root) root.dataset.animation = "running";
      running = true;
      start = performance.now();
      raf = requestAnimationFrame(frame);
    }
    function ready() {
      if (disposed || initialized) return;
      initialized = true;
      measure();
      if (reduced) {
        finish();
        return;
      }
      root?.style.setProperty("--portrait-opacity", "0");
      timer = setTimeout(play, 450);
    }
    replay.current = play;
    const resize = new ResizeObserver(() => {
      measure();
      if (running) finish();
    });
    resize.observe(root);
    const visibility = () => {
      if (document.hidden) finish();
    };
    document.addEventListener("visibilitychange", visibility);
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((e) => !e.isIntersecting) && running) finish();
    });
    observer.observe(root);
    image.addEventListener("error", finish);
    image.addEventListener("load", ready);
    if (image.complete && image.naturalWidth) ready();
    return () => {
      disposed = true;
      finish();
      resize.disconnect();
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      image.removeEventListener("load", ready);
      image.removeEventListener("error", finish);
      replay.current = () => {};
    };
  }, [binary, reduced]);
  const name = binary ? "laptop" : "portrait";
  return (
    <section
      ref={section}
      id="top"
      className={`portrait-hero ${binary ? "engineering-hero" : "home-hero"}`}
    >
      <div className="hero-grid" aria-hidden="true" />
      <div className="shell hero-layout">
        <div className="hero-text">
          <Eyebrow>
            {binary
              ? "Petar Taneski / Software engineer"
              : "AI ENABLEMENT & AUTOMATION · SOFTWARE ENGINEER"}
          </Eyebrow>
          <h1>
            {binary ? (
              <>
                Software that works.
                <br />
                <em>
                  Details that{" "}
                  <button
                    ref={trigger}
                    onClick={() => replay.current()}
                    aria-label="Replay the binary portrait animation"
                  >
                    move.
                  </button>
                </em>
              </>
            ) : (
              <>
                Make it
                <br />
                <button
                  ref={trigger}
                  className="click-word"
                  onClick={() => replay.current()}
                  aria-label="Replay Petar’s portrait animation"
                >
                  click<span aria-hidden="true">.</span>
                </button>
              </>
            )}
          </h1>
          <p className="hero-description">
            {binary
              ? "I build software that turns complex tasks into usable tools, from dashboards and product interfaces to data pipelines and automation."
              : "I’m Petar. Engineers say I’m good with people. People say I’m good with computers. Both are right."}
          </p>
          {!binary && (
            <>
              <Action href="#contact">Let’s talk about your goals</Action>
            </>
          )}
        </div>
        <div className="hero-portrait">
          <img
            ref={img}
            src={`/images/${name}-960.webp`}
            srcSet={`/images/${name}-480.webp 480w, /images/${name}-960.webp 960w, /images/${name}-1440.webp 1440w`}
            sizes="(max-width: 700px) 85vw, 46vw"
            width={1024}
            height={1536}
            alt={
              binary
                ? "Illustration of Petar working at his laptop"
                : "Illustrated portrait of Petar looking toward the headline"
            }
            fetchPriority="high"
          />
        </div>
      </div>
      <canvas ref={canvas} className="hero-canvas" aria-hidden="true" />
      {next && <div className="shell">{next}</div>}
      {!binary && (
        <div className="shell hero-foot">
          <a href="#references">
            Don’t take my word for it <span aria-hidden="true">↓</span>
          </a>
          <span>Software. AI. People.</span>
        </div>
      )}
    </section>
  );
}
