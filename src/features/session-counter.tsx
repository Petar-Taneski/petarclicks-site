"use client";
import { useEffect, useRef } from "react";
import { profile } from "@/content/site";
const finalDigits = String(profile.sessions).split("");
import { useReducedMotion } from "@/lib/motion";
export const digitSequence = (flips: number) =>
  Array.from({ length: flips }, (_, i) => String((i + 1) % 10));
export function SessionCounter() {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  useEffect(() => {
    const board = root.current;
    if (!board) return;
    const digits = Array.from(
      board.querySelectorAll<HTMLElement>(".flap-digit"),
    );
    let cancelled = false,
      started = false;
    const set = (el: HTMLElement, value: string) => {
      el.dataset.digit = value;
      el.querySelectorAll(":scope > .flap-half > span").forEach((n) => {
        n.textContent = value;
      });
    };
    const finish = () => {
      cancelled = true;
      digits.forEach((el, i) => {
        el.getAnimations({ subtree: true }).forEach((a) => a.cancel());
        el.querySelectorAll(".flap-leaf").forEach((n) => n.remove());
        set(el, finalDigits[i] ?? "0");
      });
      board.dataset.counterState = "complete";
    };
    async function flip(el: HTMLElement, next: string, duration: number) {
      const leaf = document.createElement("span");
      leaf.className = "flap-leaf";
      for (const [cls, value] of [
        ["flap-top leaf-front", el.dataset.digit ?? "0"],
        ["flap-bottom leaf-back", next],
      ]) {
        const face = document.createElement("span"),
          number = document.createElement("span");
        face.className = `flap-half ${cls}`;
        number.textContent = value ?? "";
        face.append(number);
        leaf.append(face);
      }
      const top = el.querySelector(".flap-top > span");
      if (top) top.textContent = next;
      el.append(leaf);
      try {
        await leaf.animate(
          [
            { transform: "rotateX(0deg)", offset: 0 },
            {
              transform: "rotateX(0deg)",
              offset: 0.08,
              easing: "cubic-bezier(.55,.02,.85,.55)",
            },
            {
              transform: "rotateX(-90deg)",
              offset: 0.48,
              easing: "cubic-bezier(.12,.55,.3,1)",
            },
            { transform: "rotateX(-180deg)", offset: 0.86 },
            { transform: "rotateX(-177deg)", offset: 0.94 },
            { transform: "rotateX(-180deg)", offset: 1 },
          ],
          { duration, fill: "forwards" },
        ).finished;
        if (!cancelled) set(el, next);
      } catch {
        /* Cancellation is expected when leaving the page. */
      } finally {
        leaf.remove();
      }
    }
    async function run() {
      if (started) return;
      started = true;
      if (reduced) {
        finish();
        return;
      }
      if (board) board.dataset.counterState = "counting";
      digits.forEach((el) => set(el, "0"));
      const start = performance.now();
      await Promise.all(
        digits.map(async (el, i) => {
          const seq = digitSequence(Number(finalDigits[i]) || 10);
          for (const [step, next] of seq.entries()) {
            if (cancelled) break;
            await flip(
              el,
              next,
              Math.max(
                1,
                start + (1400 * (step + 1)) / seq.length - performance.now(),
              ),
            );
          }
        }),
      );
      finish();
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          observer.disconnect();
          void run();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(board);
    return () => {
      observer.disconnect();
      finish();
    };
  }, [reduced]);
  return (
    <div
      ref={root}
      className="session-board"
      role="img"
      aria-label={`${profile.sessions} plus one-to-one sessions delivered, and counting`}
    >
      <p className="eyebrow">Real work. Real people.</p>
      <div className="flap-display" aria-hidden="true">
        {finalDigits.map((n, i) => (
          <span className="flap-digit" data-digit={n} key={i}>
            <span className="flap-half flap-top">
              <span>{n}</span>
            </span>
            <span className="flap-half flap-bottom">
              <span>{n}</span>
            </span>
            <span className="flap-hinge" />
          </span>
        ))}
        <span className="flap-plus">+</span>
      </div>
      <h2>
        One-to-one sessions
        <br />
        delivered.
      </h2>
      <p>And counting.</p>
    </div>
  );
}
