export const CONSENT_KEY = "petar-analytics-consent-v1";
export type Consent = "accepted" | "rejected";
export function productionAnalyticsHost(hostname: string): boolean {
  return hostname === "petarclicks.com" || hostname === "www.petarclicks.com";
}
// No arbitrary query strings, fragments, emails or form contents in event URLs.
export function cleanAnalyticsUrl(value: string): string {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:"
      ? `${url.origin}${url.pathname}`
      : "";
  } catch {
    return "";
  }
}
export function campaignProperties(search: string): Record<string, string> {
  const params = new URLSearchParams(search);
  const result: Record<string, string> = {};
  for (const key of [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
  ]) {
    const value = params.get(key);
    if (value && /^[a-zA-Z0-9._-]{1,100}$/.test(value)) result[key] = value;
  }
  return result;
}
