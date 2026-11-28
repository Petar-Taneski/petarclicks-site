import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
const routes = ["/", "/training/", "/engineering/", "/redefinance/"];
for (const width of [320, 375, 768, 1024, 1440])
  for (const route of routes)
    test(`${route} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      await page.goto(route);
      await expect(page.locator("h1")).toBeVisible();
      await expect(page.locator("main")).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth + 1,
        ),
      ).toBeTruthy();
      await expect(
        page.getByRole("button", { name: "Start a conversation" }),
      ).toBeVisible();
      expect(errors).toEqual([]);
      const result = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze();
      expect(
        result.violations.map((v) => ({
          id: v.id,
          nodes: v.nodes.map((n) => n.target),
        })),
      ).toEqual([]);
    });
test("ledger keyboard navigation, mobile menu and route navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/training/");
  await page.getByRole("tab", { name: "Quote enquiries" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(
    page.getByRole("tab", { name: "Month-end revenue" }),
  ).toBeFocused();
  await expect(page.locator("#flow-variance")).toBeVisible();
  await expect(page.locator("#flow-knowledge")).toBeHidden();
  await page.getByRole("button", { name: "Menu" }).click();
  await page.getByRole("link", { name: "Engineering", exact: true }).click();
  await expect(page).toHaveURL(/engineering/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Software that works",
  );
});
for (const width of [320, 390, 768, 1440])
  test(`after-class workflow deep link at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/training/#workflows");
    await expect(
      page.getByRole("tab", { name: "After-class follow-up" }),
    ).toHaveAttribute("aria-selected", "true");
    await expect(
      page.getByRole("tab", { name: "After-class follow-up" }),
    ).toBeInViewport();
    await expect(page.locator("#flow-events")).toBeVisible();
    await expect
      .poll(() =>
        page.evaluate(() => {
          const section = document.getElementById("workflows");
          const header = document.querySelector(".site-header");
          if (!section || !header) return Number.POSITIVE_INFINITY;
          return Math.abs(
            section.getBoundingClientRect().top -
              header.getBoundingClientRect().height,
          );
        }),
      )
      .toBeLessThan(12);
  });
test("no JavaScript preserves content and all workflows", async ({
  browser,
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto("http://127.0.0.1:4174/training/");
  await expect(page.locator("#flow-knowledge")).toBeVisible();
  await expect(page.locator("#flow-variance")).toBeVisible();
  await expect(page.locator("#flow-events")).toBeVisible();
  await context.close();
});
test("counter ends at 80 and cancels animated leaves", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/training/");
  await expect(page.locator(".session-board")).toHaveAttribute(
    "data-counter-state",
    "complete",
  );
  await expect(page.locator(".flap-digit").nth(0)).toHaveAttribute(
    "data-digit",
    "8",
  );
  await expect(page.locator(".flap-digit").nth(1)).toHaveAttribute(
    "data-digit",
    "0",
  );
  await expect(page.locator(".flap-leaf")).toHaveCount(0);
});
test("security headers and PDF", async ({ request }) => {
  const response = await request.get("/");
  expect(response.headers()["content-security-policy"]).toContain(
    "frame-ancestors 'none'",
  );
  expect(response.headers()["content-security-policy"]).not.toContain(
    "script-src 'self' 'unsafe-inline'",
  );
  const pdf = await request.get("/downloads/Petar-Taneski-CV.pdf");
  expect(pdf.status()).toBe(200);
  expect((await pdf.body()).subarray(0, 4).toString()).toBe("%PDF");
});
