import { chromium } from "@playwright/test";
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
for (const width of [390, 1440]) {
  const page = await browser.newPage({
    viewport: { width, height: 1000 },
    reducedMotion: "reduce",
  });
  for (const route of [
    "",
    "training/",
    "engineering/",
    "redefinance/",
    "cv/",
  ]) {
    await page.goto(`http://127.0.0.1:4174/${route}`);
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: `/tmp/site-${route.replace("/", "") || "home"}-${width}.png`,
      fullPage: true,
    });
  }
  await page.close();
}
await browser.close();
