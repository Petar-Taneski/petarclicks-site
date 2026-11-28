import type { PostHog } from "posthog-js";
import {
  campaignProperties,
  cleanAnalyticsUrl,
  productionAnalyticsHost,
} from "./analytics-policy";

// Public write-only project token, not a personal/admin API key.
const PROJECT_TOKEN = "phc_pDnNZ3RSEjg3mAaujTH44Gewnq5Uyyo7NcnbUrUJiapk";
let client: PostHog | undefined;
let loading: Promise<void> | undefined;
let allowed = false;
export type SiteEvent =
  | "contact_opened"
  | "contact_submitted"
  | "contact_failed"
  | "feedback_opened"
  | "feedback_submitted"
  | "workflow_selected"
  | "project_preview_opened"
  | "cv_clicked"
  | "contact_link_clicked"
  | "outbound_clicked";
export function track(
  event: SiteEvent,
  properties: Record<string, string | number | boolean> = {},
) {
  if (allowed && client) client.capture(event, properties);
}
export function trackPage() {
  if (allowed && client)
    client.capture("$pageview", {
      $current_url: cleanAnalyticsUrl(location.href),
      $pathname: location.pathname,
      ...campaignProperties(location.search),
    });
}
export async function enableAnalytics(): Promise<void> {
  if (
    typeof window === "undefined" ||
    process.env.NODE_ENV !== "production" ||
    !productionAnalyticsHost(location.hostname)
  )
    return;
  allowed = true;
  if (client) {
    client.opt_in_capturing({ captureEventName: false });
    client.startSessionRecording();
    return;
  }
  if (!loading)
    loading = (async () => {
      const { default: posthog } = await import("posthog-js");
      if (!allowed) return;
      posthog.init(PROJECT_TOKEN, {
        api_host: "https://eu.i.posthog.com",
        ui_host: "https://eu.posthog.com",
        autocapture: false,
        capture_pageview: false,
        capture_pageleave: true,
        capture_exceptions: false,
        capture_heatmaps: true,
      capture_performance: false,
        disable_surveys: true,
        person_profiles: "never",
        persistence: "localStorage",
        opt_out_capturing_by_default: true,
        enable_recording_console_log: false,
        session_recording: {
          maskAllInputs: true,
          blockSelector: "dialog, form, [data-private], iframe",
          recordHeaders: false,
          recordBody: false,
        captureJsonLd: false,
        },
        before_send: (event) => {
          if (!allowed || !event) return null;
          for (const [key, value] of Object.entries(event.properties)) {
            if (typeof value !== "string") continue;
            if (key.includes("url") || key.includes("referrer")) {
              event.properties[key] = cleanAnalyticsUrl(value);
            } else if (
              key.includes("utm_") &&
              !/^[a-zA-Z0-9._-]{1,100}$/.test(value)
            ) {
              delete event.properties[key];
            }
          }
          return event;
        },
      });
      client = posthog;
      posthog.opt_in_capturing({ captureEventName: false });
      posthog.startSessionRecording();
    })().finally(() => {
      loading = undefined;
    });
  await loading;
}
export function disableAnalytics() {
  allowed = false;
  client?.stopSessionRecording();
  client?.opt_out_capturing();
}
