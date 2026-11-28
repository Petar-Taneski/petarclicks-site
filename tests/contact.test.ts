import { afterEach, describe, expect, it, vi } from "vitest";
import { createRequire } from "node:module";
import { Readable } from "node:stream";
const require = createRequire(import.meta.url);
const handler = require("../functions/contact.cjs") as (
  req: Readable & { method: string; headers: Record<string, string> },
  res: {
    statusCode: number;
    setHeader: () => void;
    end: (body: string) => void;
  },
) => Promise<void>;
let requestNumber = 0;
async function submit(website?: string, extra: Record<string, string> = {}) {
  const req = Object.assign(
    Readable.from([
      Buffer.from(
        JSON.stringify({
          firstName: "Test",
          email: "test@example.com",
          about: "I want to automate a task.",
          elapsed: 5000,
          ...(website === undefined ? {} : { website }),
          ...extra,
        }),
      ),
    ]),
    {
      method: "POST",
      headers: {
        host: "localhost",
        "x-forwarded-for": `test-${++requestNumber}`,
      },
    },
  );
  let body = "";
  const res = {
    statusCode: 0,
    setHeader() {},
    end(value: string) {
      body = value;
    },
  };
  await handler(req, res);
  return { status: res.statusCode, body };
}
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});
describe("contact email subject", () => {
  function stubDelivery() {
    vi.stubEnv("RESEND_API_KEY", "test-key");
    vi.stubEnv("CONTACT_TO", "owner@example.com");
    vi.stubEnv("CONTACT_FROM", "site@example.com");
    const fetch = vi
      .fn<(url: string, init: RequestInit) => Promise<{ ok: boolean }>>()
      .mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetch);
    return fetch;
  }
  it("marks requests from the Gems guide, with no reply address", async () => {
    const fetch = stubDelivery();
    await submit(undefined, {
      kind: "gems-offer",
      problem: "Our reports take a day.",
      honeContact: "Alex\nInjected",
    });
    const payload = JSON.parse(fetch.mock.calls[0]?.[1].body as string) as {
      subject: string;
      text: string;
      reply_to?: string;
    };
    expect(payload.subject).toBe(
      "[Gems masterclass] Request via Hone contact: Alex Injected",
    );
    expect(payload.text).toContain("Our reports take a day.");
    expect(payload.reply_to).toBeUndefined();
  });
  it("needs both the problem and the Hone contact", async () => {
    const fetch = stubDelivery();
    const result = await submit(undefined, {
      kind: "gems-offer",
      problem: "Our reports take a day.",
    });
    expect(result.status).toBe(400);
    expect(fetch).not.toHaveBeenCalled();
  });
  it("keeps the normal subject for the site form", async () => {
    const fetch = stubDelivery();
    await submit();
    expect(
      (
        JSON.parse(fetch.mock.calls[0]?.[1].body as string) as {
          subject: string;
        }
      ).subject,
    ).toBe("Test via petarclicks.com");
  });
});
describe("contact website field", () => {
  it.each([undefined, "", "https://example.com/about"])(
    "delivers valid optional website %s",
    async (website) => {
      vi.stubEnv("RESEND_API_KEY", "test-key");
      vi.stubEnv("CONTACT_TO", "owner@example.com");
      vi.stubEnv("CONTACT_FROM", "site@example.com");
      const fetch = vi.fn<(url: string, init: RequestInit) => Promise<{ ok: boolean }>>().mockResolvedValue({ ok: true });
      vi.stubGlobal("fetch", fetch);
      expect((await submit(website)).status).toBe(200);
      const payload = JSON.parse(fetch.mock.calls[0]?.[1].body as string) as {
        text: string;
        to: string[];
      };
      expect(payload.text).toContain("Desired outcome");
      expect(payload.text).toContain(`Website: ${website || "Not provided"}`);
      expect(payload.to).toEqual(["owner@example.com"]);
    },
  );
  it.each([
    "javascript:alert(1)",
    "ftp://example.com",
    "https://user:password@example.com",
    "not-a-url",
    "https://example.com\nInjected text",
  ])(
    "rejects unsafe or malformed website %s before delivery",
    async (website) => {
      const fetch = vi.fn();
      vi.stubGlobal("fetch", fetch);
      expect((await submit(website)).status).toBe(400);
      expect(fetch).not.toHaveBeenCalled();
    },
  );
});
