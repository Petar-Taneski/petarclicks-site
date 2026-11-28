import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  campaignProperties,
  cleanAnalyticsUrl,
  productionAnalyticsHost,
} from "../src/lib/analytics-policy";
const sdk = vi.hoisted(() => ({
  init: vi.fn(),
  capture: vi.fn(),
  opt_in_capturing: vi.fn(),
  opt_out_capturing: vi.fn(),
  startSessionRecording: vi.fn(),
  stopSessionRecording: vi.fn(),
}));
vi.mock("posthog-js", () => ({ default: sdk }));
beforeEach(() => {
  vi.resetModules();
  vi.clearAllMocks();
  vi.stubEnv("NODE_ENV", "production");
  vi.stubGlobal("window", {});
  vi.stubGlobal("location", {
    hostname: "petarclicks.com",
    href: "https://petarclicks.com/training/?email=private@example.com#secret",
    pathname: "/training/",
    search: "?utm_source=linkedin&email=private@example.com",
  });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
describe("analytics privacy boundaries", () => {
  it("only permits exact production hosts", () => {
    expect(productionAnalyticsHost("petarclicks.com")).toBe(true);
    expect(productionAnalyticsHost("www.petarclicks.com")).toBe(true);
    for (const host of [
      "localhost",
      "127.0.0.1",
      "preview.vercel.app",
      "petarclicks.com.evil.com",
    ])
      expect(productionAnalyticsHost(host)).toBe(false);
  });
  it("strips arbitrary URL data and accepts only campaign slugs", () => {
    expect(
      cleanAnalyticsUrl("https://petarclicks.com/?email=a@b.com#private"),
    ).toBe("https://petarclicks.com/");
    expect(cleanAnalyticsUrl("mailto:a@b.com")).toBe("");
    expect(
      campaignProperties(
        "?utm_source=linkedin&utm_content=a%40b.com&name=private&utm_campaign=website_launch",
      ),
    ).toEqual({ utm_source: "linkedin", utm_campaign: "website_launch" });
    expect(campaignProperties("?utm_source=chatgpt.com")).toEqual({
      utm_source: "chatgpt.com",
    });
  });
  it("sends nothing until enabled, records explicit events, then stops on withdrawal", async () => {
    const a = await import("../src/lib/analytics");
    a.track("contact_opened");
    expect(sdk.capture).not.toHaveBeenCalled();
    await a.enableAnalytics();
    expect(sdk.init).toHaveBeenCalledTimes(1);
    expect(sdk.init.mock.calls[0]?.[1]).toMatchObject({
      autocapture: false,
      person_profiles: "never",
      session_recording: {
        maskAllInputs: true,
        blockSelector: "dialog, form, [data-private], iframe",
        recordBody: false,
      },
    });
    a.trackPage();
    expect(sdk.capture).toHaveBeenCalledWith("$pageview", {
      $current_url: "https://petarclicks.com/training/",
      $pathname: "/training/",
      utm_source: "linkedin",
    });
    a.track("contact_submitted");
    a.disableAnalytics();
    expect(sdk.stopSessionRecording).toHaveBeenCalled();
    expect(sdk.opt_out_capturing).toHaveBeenCalled();
    sdk.capture.mockClear();
    a.track("contact_opened");
    a.trackPage();
    expect(sdk.capture).not.toHaveBeenCalled();
  });
  it("does not initialize on localhost", async () => {
    vi.stubGlobal("location", { hostname: "127.0.0.1" });
    const a = await import("../src/lib/analytics");
    await a.enableAnalytics();
    expect(sdk.init).not.toHaveBeenCalled();
  });
  it("honours rejection while the SDK is loading", async () => {
    const a = await import("../src/lib/analytics");
    const pending = a.enableAnalytics();
    a.disableAnalytics();
    await pending;
    expect(sdk.init).not.toHaveBeenCalled();
  });
});
