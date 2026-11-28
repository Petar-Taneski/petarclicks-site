import { webkit, firefox } from "@playwright/test";
import { writeFile } from "node:fs/promises";
const results = [];
for (const [name, engine] of [
  ["WebKit", webkit],
  ["Firefox", firefox],
]) {
  const browser = await engine.launch();
  for (const width of [390, 1440]) {
    const page = await browser.newPage({
      viewport: { width, height: 844 },
      reducedMotion: "reduce",
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    for (const path of [
      "/",
      "/training/",
      "/engineering/",
      "/redefinance/",
    ]) {
      await page.goto("http://127.0.0.1:4174" + path);
      await page.waitForTimeout(150);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth + 1,
      );
      const title = await page.locator("h1").innerText();
      if (overflow || !title)
        throw Error(`${name} ${width} ${path} layout failure`);
      results.push({ browser: name, width, path, overflow });
    }
    await page.goto("http://127.0.0.1:4174/training/");
    await page.getByRole("tab", { name: "Fundraising tracking" }).click();
    if (!(await page.locator("#flow-fundraising").isVisible()))
      throw Error("Tabs failed");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.reload();
    await page.locator(".session-board[data-counter-state=complete]").waitFor();
    await page.goto("http://127.0.0.1:4174/engineering/");
    await page.locator(".portrait-hero[data-animation=settled]").waitFor();
    results.push({ browser: name, width, errors });
    if (errors.length) throw Error(errors.join("\n"));
    await page.close();
  }
  await browser.close();
}
await writeFile("docs/cross-browser.json", JSON.stringify(results, null, 2));
console.log(
  "WebKit and Firefox: all five pages at phone/desktop sizes; tabs, counter and binary hero passed.",
);
