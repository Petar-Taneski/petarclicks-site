"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { track } from "@/lib/analytics";
import { ActionContent } from "@/components/ui";
const KEY = "feedback-nudge";
type Status = "idle" | "sending" | "sent" | "error";
function remembered() {
  try {
    return localStorage.getItem(KEY) !== null;
  } catch {
    return false;
  }
}
function remember(value: string) {
  try {
    localStorage.setItem(KEY, value);
  } catch {
    // Storage can be blocked; the nudge then simply shows again next visit.
  }
}
export function FeedbackNudge() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opened = useRef(0);
  const [visible, setVisible] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  useEffect(() => {
    if (remembered()) return;
    const check = () => {
      const half = document.documentElement.scrollHeight / 2;
      if (scrollY + innerHeight > half) {
        setVisible(true);
        removeEventListener("scroll", check);
      }
    };
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, []);
  const [optOut, setOptOut] = useState(false);
  const closed = () => {
    if (!optOut) return;
    remember("dismissed");
    setVisible(false);
  };
  const open = () => {
    opened.current = Date.now();
    setStatus("idle");
    dialog.current?.showModal();
    track("feedback_opened");
    dialog.current
      ?.querySelector<HTMLTextAreaElement>("[name=message]")
      ?.focus();
  };
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          kind: "feedback",
          elapsed: Date.now() - opened.current,
        }),
      });
      const body = (await response.json().catch(() => ({}))) as {
        error?: string;
      };
      if (!response.ok) throw Error(body.error ?? "Couldn’t send right now.");
      track("feedback_submitted");
      remember("sent");
      setStatus("sent");
      setVisible(false);
    } catch (err) {
      setError(
        err instanceof Error && err.message !== "Failed to fetch"
          ? err.message
          : "Couldn’t send right now.",
      );
      setStatus("error");
    }
  }
  return (
    <>
      {visible && (
        <div className="feedback-nudge" role="complementary">
          <button className="feedback-open" onClick={open} type="button">
            Feedback on the site?
            <span aria-hidden="true">→</span>
          </button>
        </div>
      )}
      <dialog
        ref={dialog}
        className="contact-dialog feedback-dialog"
        aria-labelledby="feedback-title"
        onClose={closed}
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
      >
        <div className="contact-dialog-inner">
          <button
            className="contact-close"
            onClick={() => dialog.current?.close()}
            aria-label="Close"
            type="button"
          >
            ×
          </button>
          {status === "sent" ? (
            <div className="contact-sent" role="status">
              <span className="contact-sent-mark" aria-hidden="true">
                ✓
              </span>
              <h2 id="feedback-title">Thank you.</h2>
              <p>It goes straight to me, and I read every one.</p>
            </div>
          ) : (
            <form onSubmit={(e) => void submit(e)}>
              <h2 id="feedback-title">
                What would you <em>change?</em>
              </h2>
              <label>
                Your feedback
                <textarea
                  name="message"
                  required
                  minLength={2}
                  maxLength={2000}
                  rows={4}
                  placeholder="Anything that confused you, felt off or worked well."
                />
              </label>
              <label>
                <span>
                  Who can I thank for this? <small>(optional)</small>
                </span>
                <input
                  name="who"
                  maxLength={200}
                  placeholder="Name, email or however to reach you"
                />
              </label>
              <div className="contact-trap" aria-hidden="true">
                <label>
                  Company
                  <input name="company" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <label className="feedback-optout">
                <input
                  type="checkbox"
                  checked={optOut}
                  onChange={(e) => setOptOut(e.target.checked)}
                />
                Don’t ask me for feedback again
              </label>
              {status === "error" && (
                <p className="contact-error" role="alert">
                  {error}
                </p>
              )}
              <button
                className="action action-primary"
                type="submit"
                disabled={status === "sending"}
              >
                <ActionContent icon="→">
                  {status === "sending" ? "Sending…" : "Send feedback"}
                </ActionContent>
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
