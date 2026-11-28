import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  workers: 2,
  use: {
    baseURL: "http://127.0.0.1:4174",
    launchOptions:
      process.env.PLAYWRIGHT_BUNDLED === "true"
        ? {}
        : {
            executablePath:
              process.env.CHROME_PATH ??
              "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
          },
    reducedMotion: "reduce",
  },
  reporter: "list",
});
