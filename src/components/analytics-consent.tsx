"use client";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { CONSENT_KEY, type Consent } from "@/lib/analytics-policy";
import {
  disableAnalytics,
  enableAnalytics,
  track,
  trackPage,
} from "@/lib/analytics";

let memoryConsent: Consent | null = null;
function readConsent() {
  try {
    const saved = localStorage.getItem(CONSENT_KEY);
    return saved === "accepted" || saved === "rejected" ? saved : memoryConsent;
  } catch {
    return memoryConsent;
  }
}
function subscribeConsent(listener: () => void) {
  window.addEventListener("storage", listener);
  window.addEventListener("analytics-consent-changed", listener);
  return () => {
    window.removeEventListener("storage", listener);
    window.removeEventListener("analytics-consent-changed", listener);
  };
}
export function AnalyticsConsent() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const consent = useSyncExternalStore(
    subscribeConsent,
    readConsent,
    () => "pending" as const,
  );
  useEffect(() => {
    let active = true;
    if (consent === "accepted") {
      void enableAnalytics()
        .then(() => {
          if (active) trackPage();
        })
        .catch(() => {
          /* Analytics must never break the site. */
        });
    } else {
      disableAnalytics();
    }
    return () => {
      active = false;
    };
  }, [pathname, consent]);
  useEffect(() => {
    const open = () => setVisible(true);
    const sync = (event: StorageEvent) => {
      if (event.key !== CONSENT_KEY) return;
      if (event.newValue !== "accepted") disableAnalytics();
    };
    const click = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const anchor = event.target.closest("a");
      if (!anchor) return;
      const url = new URL(anchor.href, location.href);
      if (url.pathname.endsWith(".pdf")) track("cv_clicked");
      else if (url.protocol === "mailto:" || url.hash === "#contact")
        track("contact_link_clicked");
      else if (url.origin !== location.origin && url.protocol === "https:") {
        // Only the destination domain, never mail addresses or external query strings.
        track("outbound_clicked", { destination: url.hostname });
      }
    };
    window.addEventListener("analytics-preferences", open);
    window.addEventListener("storage", sync);
    document.addEventListener("click", click);
    return () => {
      window.removeEventListener("analytics-preferences", open);
      window.removeEventListener("storage", sync);
      document.removeEventListener("click", click);
    };
  }, []);
  function choose(consent: Consent) {
    memoryConsent = consent;
    try {
      localStorage.setItem(CONSENT_KEY, consent);
    } catch {
      /* Choice still applies for this page. */
    }
    window.dispatchEvent(new Event("analytics-consent-changed"));
    setVisible(false);
    if (consent === "rejected") disableAnalytics();
  }
  if (!visible && consent !== null) return null;
  return (
    <aside className="analytics-consent" aria-label="Analytics preferences">
      <div>
        <strong>Help me make this site more useful.</strong>
        <p>
          With your permission, I use PostHog to understand visits and replay
          interactions. Form contents are excluded.{" "}
          <Link href="/privacy/">Privacy details</Link>
        </p>
      </div>
      <div className="analytics-consent-actions">
        <button type="button" onClick={() => void choose("rejected")}>
          Reject analytics
        </button>
        <button type="button" onClick={() => void choose("accepted")}>
          Accept analytics
        </button>
      </div>
    </aside>
  );
}
export function AnalyticsPreferences() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("analytics-preferences"))}
    >
      Analytics preferences
    </button>
  );
}
