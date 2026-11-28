import { chromium } from "@playwright/test";
import { mkdir } from "node:fs/promises";
const dir = "screenshots/engineering-review";
await mkdir(dir, { recursive: true });
const browser = await chromium.launch({
  executablePath:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
});
try {
  for (const width of [320, 390, 768, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: 1000 },
      reducedMotion: "reduce",
    });
    await page.goto("http://127.0.0.1:4174/engineering/");
    await page.evaluate(() => document.fonts.ready);
    for (const id of ["redefinance", "vista", "pipeline", "websites"]) {
      const section = page.locator(`#${id}`);
      await section.scrollIntoViewIfNeeded();
      await section
        .locator("img")
        .evaluateAll(async (imgs) =>
          Promise.all(imgs.map((img) => img.decode().catch(() => {}))),
        );
      if (width === 390 || width === 1440)
        await section.screenshot({ path: `${dir}/${id}-${width}.png` });
    }
    const metrics = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > innerWidth,
      chapters: [...document.querySelectorAll(".engineering-chapter h2")].map(
        (e) => getComputedStyle(e).fontSize,
      ),
      brokenImages: [...document.images]
        .filter((i) => i.complete && !i.naturalWidth)
        .map((i) => i.src),
    }));
    if (metrics.overflow || metrics.brokenImages.length)
      throw new Error(JSON.stringify({ width, ...metrics }));
    console.log({ width, ...metrics });
    await page.close();
  }
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
    reducedMotion: "no-preference",
  });
  await page.goto("http://127.0.0.1:4174/engineering/");
  await page.locator("#pipeline").scrollIntoViewIfNeeded();
  await page.waitForFunction(() =>
    document
      .querySelector("#pipeline [data-reveal]")
      ?.classList.contains("is-revealed"),
  );
  await page.locator(".motion-button").click();
  await page.waitForFunction(
    () => !document.documentElement.classList.contains("reveal-ready"),
  );
  console.log("Entrance reveal and site-wide pause passed.");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator("#websites").scrollIntoViewIfNeeded();
  if (
    (await page
      .locator("#websites article")
      .first()
      .evaluate((e) => getComputedStyle(e).opacity)) !== "1"
  )
    throw new Error("Reduced motion hides content");
  const noJs = await browser.newPage({ javaScriptEnabled: false });
  await noJs.goto("http://127.0.0.1:4174/engineering/");
  if ((await noJs.locator(".engineering-chapter").count()) !== 5)
    throw new Error("Missing no-JS chapters");
  console.log("Reduced motion and no-JavaScript content passed.");
} finally {
  await browser.close();
}
