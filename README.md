# petarclicks.com

Source of my portfolio site, live at **[petarclicks.com](https://petarclicks.com)**.

This is a read-only showcase copy of the production code. The live site deploys from a private repository, so this one isn't updated on every change and some private pages are left out. Issues and pull requests aren't monitored.

## Stack

- Next.js (App Router), React, strict TypeScript, Tailwind CSS v4
- Statically generated pages: home, training, engineering, Redefinance, privacy
- Deployed on Vercel through the Build Output API, with a small serverless function for the contact form (Resend)
- PostHog analytics, loaded only after cookie consent and only on the production domain

## What's worth a look

- **`scripts/security.mjs`:** builds the Content Security Policy from the exact inline scripts in the exported HTML (SHA-256 hashes, no `unsafe-inline` for scripts), then writes the Vercel output with routes, redirects and security headers.
- **`scripts/validate.ts`:** checks content at build time (workflow data against a Zod schema, missing logos, release settings) so a bad edit fails the build instead of shipping.
- **`src/features/`:** the interactive pieces: the career timeline, workflow ledger, workshop flow, project previews and the flip counter. All of them respect reduced motion and stay readable without JavaScript.
- **`functions/contact.cjs`:** the contact form handler, with input validation and Reply-To set to the visitor.
- **`tests/`:** Vitest unit tests and Playwright end-to-end tests covering viewport widths, accessibility (axe), keyboard navigation, no-JavaScript fallbacks and the CSP.

## Run it locally

```sh
pnpm install --frozen-lockfile
pnpm dev          # http://localhost:3000
```

Checks:

```sh
pnpm typecheck && pnpm lint && pnpm test && pnpm build
pnpm preview      # exported site with its production CSP, http://127.0.0.1:4174
pnpm test:e2e     # with the preview running
```

The contact form needs `RESEND_API_KEY`, `CONTACT_TO` and `CONTACT_FROM` (see `.env.example`). Without them the rest of the site works.

## License

The code is here to read. All rights reserved for the content, images, logos and portrait. Fonts are under their own licenses in `public/fonts/`.
