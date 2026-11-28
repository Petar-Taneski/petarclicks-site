// Usage: node scripts/screenshots.mjs [route] [label]
import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";

const route = process.argv[2] ?? "/redefinance/";
const label = process.argv[3] ?? "current";
const base = process.env.BASE_URL ?? "http://127.0.0.1:3000";
const widths = [375, 540, 768, 912, 1024, 1180, 1320, 1440];
const dir = `screenshots/${label}`;
await mkdir(dir, { recursive: true });

const browser = await chromium.launch({
  executablePath:
    process.env.CHROME_PATH ??
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
const slug = route.replace(/\//g, "") || "home";
for (const width of widths) {
  const page = await browser.newPage({
    viewport: { width, height: 900 },
    reducedMotion: "reduce",
  });
  await page.goto(base + route, { waitUntil: "networkidle" });
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.screenshot({ path: `${dir}/${slug}-${width}.png`, fullPage: true });
  console.log(`${width}px  horizontal overflow: ${overflow}px`);
  await page.close();
}
await browser.close();
