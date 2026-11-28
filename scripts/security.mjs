import { readFile, writeFile, readdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}
const hashes = new Set();
for (const file of await walk("out"))
  if (file.endsWith(".html")) {
    const html = await readFile(file, "utf8");
    for (const match of html.matchAll(
      /<script\b([^>]*)>([\s\S]*?)<\/script>/g,
    )) {
      if (!/\bsrc=/.test(match[1]) && match[2])
        hashes.add(
          `'sha256-${createHash("sha256").update(match[2]).digest("base64")}'`,
        );
    }
  }
const csp = [
  "default-src 'self'",
  `script-src 'self' https://eu-assets.i.posthog.com ${[...hashes].join(" ")}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self' https://eu.i.posthog.com https://eu-assets.i.posthog.com",
  "frame-src https://amalasolutions.com https://www.amalasolutions.com https://squeezecreative.co https://www.squeezecreative.co https://polygon-showcase.vercel.app https://research.tryredefinance.com",
  "frame-ancestors 'none'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
].join("; ");
const headers = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];
if (process.env.PUBLIC_RELEASE !== "true")
  headers.push({ key: "X-Robots-Tag", value: "noindex, nofollow" });
const cvUrl = "/downloads/Petar-Taneski-CV.pdf";
const redirects = ["index", "training", "engineering", "redefinance"].map(
  (p) => ({
    source: `/${p}.html`,
    destination: p === "index" ? "/" : `/${p}/`,
    permanent: true,
  }),
);
const campaignRedirect = {
  source: "/roast",
  destination: "/?utm_source=linkedin&utm_medium=social&utm_campaign=website_launch&utm_content=post_comment",
  permanent: false,
};
const config = {
  buildCommand: "pnpm build",
  outputDirectory: "out",
  trailingSlash: true,
  headers: [{ source: "/(.*)", headers }],
  redirects: [...redirects, campaignRedirect],
};
await writeFile(
  "security-headers.json",
  JSON.stringify(config, null, 2) + "\n",
);
// Vercel reads project configuration before its build. A prebuilt Build Output
// artifact carries the hashes generated from this exact deployment's HTML.
const { mkdir, cp, rm } = await import("node:fs/promises");
await rm(".vercel/output", { recursive: true, force: true });
await mkdir(".vercel/output", { recursive: true });
await cp("out", ".vercel/output/static", { recursive: true, force: true });
const fn = ".vercel/output/functions/api/contact.func";
await mkdir(fn, { recursive: true });
await cp("functions/contact.cjs", `${fn}/index.js`);
await writeFile(
  `${fn}/.vc-config.json`,
  JSON.stringify({
    runtime: "nodejs22.x",
    handler: "index.js",
    launcherType: "Nodejs",
    shouldAddHelpers: false,
  }),
);
await writeFile(
  ".vercel/output/config.json",
  JSON.stringify(
    {
      version: 3,
      routes: [
        {
          src: "^/roast/?$",
          status: 307,
          headers: { Location: campaignRedirect.destination },
        },
        {
          src: "^/cv(/|\\.html)?$",
          status: 308,
          headers: { Location: cvUrl },
        },
        ...redirects.map((r) => ({
          src: r.source.replace(".", "\\.") + "$",
          status: 308,
          headers: { Location: r.destination },
        })),
        {
          src: "/(.*)",
          headers: Object.fromEntries(headers.map((h) => [h.key, h.value])),
          continue: true,
        },
        { src: "^/$", dest: "/index.html" },
        ...["training", "engineering", "redefinance", "privacy"].map((p) => ({
          src: `^/${p}/?$`,
          dest: `/${p}/index.html`,
        })),
        { handle: "filesystem" },
        { src: "/(.*)", status: 404, dest: "/404.html" },
      ],
    },
    null,
    2,
  ),
);
console.log(
  `Security policy built from ${hashes.size} script hashes (${Buffer.byteLength(csp)} bytes). Prebuilt Vercel artifact ready.`,
);
