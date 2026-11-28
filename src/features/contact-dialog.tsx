"use client";
import { useRef, useState, type FormEvent } from "react";
import { ActionContent } from "@/components/ui";
import { track } from "@/lib/analytics";
import { profile } from "@/content/site";
type Status =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "sent"; email: string }
  | { kind: "error"; message: string };
export function ContactDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const opened = useRef(0);
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const open = () => {
    if (status.kind !== "sending") setStatus({ kind: "idle" });
    opened.current = Date.now();
    dialog.current?.showModal();
    track("contact_opened");
    dialog.current
      ?.querySelector<HTMLInputElement>("[name=firstName]")
      ?.focus();
  };
  const close = () => dialog.current?.close();
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data = Object.fromEntries(form.entries());
    setStatus({ kind: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          elapsed: Date.now() - opened.current,
        }),
      });
      const body = (await response.json().catch(() => ({}))) as {
        error?: string;
      };
      if (!response.ok) throw Error(body.error ?? "Couldn’t send right now.");
      track("contact_submitted");
      setStatus({
        kind: "sent",
        email: typeof data.email === "string" ? data.email : "",
      });
    } catch (err) {
      track("contact_failed");
      setStatus({
        kind: "error",
        message:
          err instanceof Error && err.message !== "Failed to fetch"
            ? err.message
            : "Couldn’t send right now.",
      });
    }
  }
  return (
    <>
      <button className="action action-primary" onClick={open}>
        <ActionContent icon="→">Start a conversation</ActionContent>
      </button>
      <dialog
        ref={dialog}
        className="contact-dialog"
        aria-labelledby="contact-dialog-title"
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        <div className="contact-dialog-inner">
          <button
            className="contact-close"
            onClick={close}
            aria-label="Close"
            type="button"
          >
            ×
          </button>
          {status.kind === "sent" ? (
            <div className="contact-sent" role="status">
              <span className="contact-sent-mark" aria-hidden="true">
                ✓
              </span>
              <h2 id="contact-dialog-title">Message sent.</h2>
              <p>
                I’ll reply to you at <strong>{status.email}</strong>, usually
                within a couple of days.
              </p>
              <button className="action" onClick={close} type="button">
                <ActionContent icon="→">Back to the site</ActionContent>
              </button>
            </div>
          ) : (
            <form onSubmit={(e) => void submit(e)}>
              <p className="eyebrow">Start a conversation</p>
              <h2 id="contact-dialog-title">
                What would a great <em>outcome look like?</em>
              </h2>
              <div className="contact-row">
                <label>
                  First name
                  <input
                    name="firstName"
                    required
                    maxLength={80}
                    autoComplete="given-name"
                  />
                </label>
                <label>
                  <span>
                    Last name <small>(optional)</small>
                  </span>
                  <input
                    name="lastName"
                    maxLength={80}
                    autoComplete="family-name"
                  />
                </label>
              </div>
              <label>
                Email
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={254}
                  autoComplete="email"
                />
              </label>
              <label>
                What would you like to accomplish through our collaboration?
                <textarea
                  name="about"
                  required
                  minLength={2}
                  maxLength={1500}
                  rows={4}
                  placeholder="What would you like to build, improve, or learn? A few sentences are enough."
                />
              </label>
              <label>
                <span>
                  Personal or company website <small>(optional)</small>
                </span>
                <input
                  name="website"
                  type="url"
                  maxLength={500}
                  autoComplete="url"
                  placeholder="https://example.com"
                />
              </label>
              <div className="contact-trap" aria-hidden="true">
                <label>
                  Company
                  <input name="company" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              {status.kind === "error" && (
                <p className="contact-error" role="alert">
                  {status.message} You can also email me at{" "}
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>.
                </p>
              )}
              <button
                className="action action-primary"
                type="submit"
                disabled={status.kind === "sending"}
              >
                <ActionContent icon="→">
                  {status.kind === "sending" ? "Sending…" : "Send message"}
                </ActionContent>
              </button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
