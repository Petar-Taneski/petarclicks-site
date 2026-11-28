import { chromium } from "@playwright/test";
import { writeFile } from "node:fs/promises";
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const observations = [];
for (const width of [320, 390, 1024, 1440]) {
  const page = await browser.newPage({
    viewport: { width, height: 900 },
    reducedMotion: "no-preference",
  });
  const errors = [];
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  for (const route of ["/", "/training/", "/engineering/"]) {
    await page.goto("http://127.0.0.1:4174" + route);
    await page.waitForTimeout(4500);
    const hero = await page.locator(".portrait-hero").count();
    if (hero)
      observations.push({
        width,
        route,
        animation: await page
          .locator(".portrait-hero")
          .getAttribute("data-animation"),
      });
    for (
      let y = 0;
      y < (await page.evaluate(() => document.body.scrollHeight));
      y += 700
    ) {
      await page.evaluate((y) => scrollTo(0, y), y);
      await page.waitForTimeout(70);
    }
    await page.evaluate(() => scrollTo(0, 0));
    await page.waitForTimeout(200);
    const images = await page
      .locator("img")
      .evaluateAll((images) =>
        images
          .filter((i) => !i.complete || !i.naturalWidth)
          .map((i) => i.getAttribute("src")),
      );
    observations.push({
      width,
      route,
      images,
      overflow: await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
    });
    if (width === 390 || width === 1440)
      await page.screenshot({
        path: `/tmp/review-${route.replaceAll("/", "") || "home"}-${width}.png`,
        fullPage: true,
      });
  }
  observations.push({ width, errors });
  await page.close();
}
await browser.close();
await writeFile(
  "docs/browser-review.json",
  JSON.stringify(observations, null, 2),
);
console.log(JSON.stringify(observations));
