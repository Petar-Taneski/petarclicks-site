import { test, expect } from "@playwright/test";
// PostHog deliberately filters HeadlessChrome as a bot; emulate a regular browser.
test.use({
  userAgent:
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36",
});
test("consent is optional, remembered, and can be changed without local tracking", async ({
  page,
}) => {
  const requests: string[] = [];
  page.on("request", (request) => {
    if (request.url().includes("posthog.com")) requests.push(request.url());
  });
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  const banner = page.getByRole("complementary", {
    name: "Analytics preferences",
  });
  await expect(banner).toBeVisible();
  await page
    .getByRole("button", { name: "Reject analytics", exact: true })
    .click();
  await expect(banner).toHaveCount(0);
  await page.reload();
  await expect(banner).toHaveCount(0);
  await page
    .getByRole("button", { name: "Analytics preferences", exact: true })
    .click();
  await expect(banner).toBeVisible();
  await page
    .getByRole("button", { name: "Accept analytics", exact: true })
    .click();
  await page.reload();
  await expect(banner).toHaveCount(0);
  expect(requests).toEqual([]);
  await page.getByRole("link", { name: "Privacy", exact: true }).click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Your privacy.",
  );
});

test("production host loads PostHog only after consent and stops sending after rejection", async ({
  page,
}) => {
  const analyticsRequests: string[] = [];
  // Also remove automation signals in this isolated test only; keep real bot
  // filtering enabled in the shipped SDK configuration.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "webdriver", { get: () => false });
    Object.defineProperty(navigator, "userAgentData", { get: () => undefined });
  });

  // Exercise the real production hostname gate, but serve our local build and
  // intercept every vendor request: this test sends no data to PostHog.
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (url.hostname.endsWith("posthog.com")) {
      analyticsRequests.push(url.pathname);

      await route.fulfill({
        status: 200,
        contentType: url.pathname.endsWith(".js")
          ? "application/javascript"
          : "application/json",
        body: url.pathname.endsWith(".js")
          ? "/* replay/config scripts stubbed in this isolated test */"
          : JSON.stringify({
              status: 1,
              featureFlags: {},
              sessionRecording: false,
            }),
      });
    } else if (url.hostname === "petarclicks.com") {
      const response = await route.fetch({
        url: `http://127.0.0.1:4174${url.pathname}${url.search}`,
      });
      await route.fulfill({ response });
    } else await route.abort();
  });
  await page.goto("https://petarclicks.com/");
  await expect(
    page.getByRole("button", { name: "Accept analytics", exact: true }),
  ).toBeVisible();
  expect(analyticsRequests).toEqual([]);
  await page
    .getByRole("button", { name: "Accept analytics", exact: true })
    .click();
  await expect
    .poll(() =>
      analyticsRequests.some(
        (path) => path.includes("/e/") || path.includes("/batch"),
      ),
    )
    .toBe(true);
  await page
    .getByRole("button", { name: "Analytics preferences", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Reject analytics", exact: true })
    .click();
  analyticsRequests.length = 0;
  await page.reload();
  await page
    .getByRole("button", { name: "Start a conversation", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toBeVisible();
  expect(analyticsRequests).toEqual([]);
});
