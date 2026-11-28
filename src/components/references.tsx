"use client";
import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type MouseEvent,
} from "react";
import { references } from "@/content/site";
// Only approved references are ever shown; the strip hides itself until one exists.
const visible = references.filter((r) => r.status === "approved");
const CHAR_MS = 9;
const MAX_TYPE_MS = 2600;
const HOLD_MS = 7000;
const MOBILE = "(max-width: 700px)";
function subscribeMobile(listener: () => void) {
  const query = matchMedia(MOBILE);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}
const STILL = "(prefers-reduced-motion: reduce)";
function subscribeStill(listener: () => void) {
  const query = matchMedia(STILL);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}
export function References() {
  const section = useRef<HTMLElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const mobile = useSyncExternalStore(
    subscribeMobile,
    () => matchMedia(MOBILE).matches,
    () => false,
  );
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState({ index: 0, length: 0 });
  const [started, setStarted] = useState(false);
  const [auto, setAuto] = useState(true);
  const [hovering, setHovering] = useState(false);
  const still = useSyncExternalStore(
    subscribeStill,
    () => matchMedia(STILL).matches,
    () => false,
  );
  // Start typing only once the strip is on screen.
  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      setStarted(true);
      observer.disconnect();
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  // Clear to empty brackets, then type the active quote. The brackets follow the text.
  useEffect(() => {
    if (!started || still || mobile) return;
    const text = visible[active]?.quote ?? "";
    const typeMs = Math.min(MAX_TYPE_MS, text.length * CHAR_MS);
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const typed = Math.min(1, (now - start) / typeMs);
      setShown({ index: active, length: Math.round(text.length * typed) });
      if (typed >= 1) return;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, started, still, mobile]);
  // Without motion, the active quote simply appears in full.
  const index = still ? active : shown.index;
  const quote = visible[index]?.quote ?? "";
  const typed = still ? quote.length : shown.length;
  const done = index === active && typed === quote.length;
  useEffect(() => {
    if (!auto || still || mobile || hovering || !done || visible.length < 2) return;
    const id = setTimeout(
      () => setActive((i) => (i + 1) % visible.length),
      HOLD_MS,
    );
    return () => clearTimeout(id);
  }, [auto, still, mobile, hovering, done]);
  if (!visible.length) return null;
  const choose = (i: number) => {
    setAuto(false);
    setActive(i);
  };
  // A tap on an inactive person selects them; once active, links work as usual.
  const guard = (i: number) => (e: MouseEvent) => {
    if (i === active) return;
    e.preventDefault();
    choose(i);
  };
  return (
    <section
      ref={section}
      id="references"
      className="shell testimonials"
      aria-label="References"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
    >
      <div className="mobile-testimonial">
        <div
          className="mobile-testimonial-slide"
          aria-live="polite"
          aria-atomic="true"
          onTouchStart={(event) => {
            const touch = event.touches[0];
            touchStart.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
          }}
          onTouchCancel={() => { touchStart.current = null; }}
          onTouchEnd={(event) => {
            const start = touchStart.current;
            const end = event.changedTouches[0];
            touchStart.current = null;
            if (!start || !end) return;
            const dx = end.clientX - start.x;
            const dy = end.clientY - start.y;
            if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
              choose((active + (dx < 0 ? 1 : -1) + visible.length) % visible.length);
            }
          }}
        >
          <blockquote className="quote-box">“{visible[active]?.quote}”</blockquote>
          <div className="mobile-testimonial-author">
            <a href={visible[active]?.url} target="_blank" rel="noopener noreferrer">
              <img src={visible[active]?.logo} alt={visible[active]?.company} width={140} height={40} />
            </a>
            <div>
              <a href={visible[active]?.linkedin} target="_blank" rel="noopener noreferrer">
                <strong>{visible[active]?.name}</strong>
              </a>
              <span>{visible[active]?.role}</span>
            </div>
          </div>
        </div>
        {visible.length > 1 && (
          <div className="testimonial-controls" aria-label="Testimonial navigation">
            <button type="button" aria-label="Previous testimonial" onClick={() => choose((active - 1 + visible.length) % visible.length)}>←</button>
            <span aria-label={`Testimonial ${active + 1} of ${visible.length}`}>{active + 1} / {visible.length}</span>
            <button type="button" aria-label="Next testimonial" onClick={() => choose((active + 1) % visible.length)}>→</button>
          </div>
        )}
      </div>
      <div className="desktop-testimonials">
      <div className="quote-stage">
        {visible.map((r) => (
          <p key={r.company} className="quote-box quote-sizer" aria-hidden>
            “{r.quote}”
          </p>
        ))}
        <p className="quote-box quote-live" aria-hidden>
          {typed > 0 && "“"}
          {quote.slice(0, typed)}
          {done ? "”" : <i className="quote-caret" />}
        </p>
        <blockquote className="sr-only">{visible[active]?.quote}</blockquote>
      </div>
      <ul className="testimonial-strip">
        {visible.map((r, i) => (
          <li
            key={r.company}
            data-active={i === active}
            onMouseEnter={() => i !== active && choose(i)}
            onClick={() => choose(i)}
          >
            <a
              href={r.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={guard(i)}
              onFocus={() => i !== active && choose(i)}
            >
              <img src={r.logo} alt={r.company} width={140} height={40} />
            </a>
            <span>
              <a
                href={r.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${r.name} on LinkedIn`}
                onClick={guard(i)}
                onFocus={() => i !== active && choose(i)}
              >
                <strong>{r.name}</strong>
              </a>
              {r.role}
            </span>
          </li>
        ))}
      </ul>
      </div>
    </section>
  );
}
