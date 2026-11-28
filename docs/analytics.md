# Website analytics

PostHog EU project 312679. The public write-only token is in `src/lib/analytics.ts`.
No personal API key is used. Deployment does not require an analytics secret.

## Collection boundaries

- SDK is dynamically imported only after consent, in a production build served at
  `petarclicks.com` or `www.petarclicks.com`. Localhost and Vercel preview domains
  never initialize it, even when the banner is accepted.
- Rejecting or withdrawing stops replay and capture and clears SDK persistence.
- `person_profiles: never`; no identification calls. Custom events never include
  form fields, names, email addresses, error messages or external query strings.
- Replay masks text and inputs and blocks forms, dialogs and iframes. Console,
  headers and network body recording are disabled. Canvas replay is not enabled.
- Arbitrary URL queries/fragments are removed from event URL properties. Only
  slug-shaped UTM values are accepted; never put recipient names/emails in tags.
- No events are collected retroactively before consent. Unconsented visits will
  not be counted. Replays do not show the contents of embedded project sites.

## Events

`$pageview`, `$pageleave`, heatmap interactions, `workflow_selected` (workflow ID), `project_preview_opened` (project
name), `cv_clicked`, `contact_link_clicked`, `outbound_clicked` (domain only),
`contact_opened`, `contact_submitted`, `contact_failed`, `feedback_opened`,
`feedback_submitted`.

A successful contact event is emitted only after the endpoint returns success.
A CV event is a click, not confirmation that the PDF was read. Workflow changes
include hover/keyboard activation and should not be interpreted as reading.
There is no booking service connected, so no booking completion event is claimed.

## Dashboard setup after release

In PostHog create trends for pageviews/unique visitors and custom interaction
counts. Create a funnel `$pageview` → `contact_opened` → `contact_submitted`.
Break down by `utm_source`, `utm_campaign`, and device type. Compare engineering
and training page visits and workflow selections. Session Replay should be
available after consent; verify recording is enabled in project settings.

Use this launch link:
https://petarclicks.com/?utm_source=linkedin&utm_medium=organic_social&utm_campaign=website_launch&utm_content=launch_post

Keep the no-card free plan or set billing caps. Exclude your own production visits
by rejecting analytics; local testing is excluded automatically. The local tests
intercept vendor requests and never transmit synthetic events to the live project.

## Verification

`pnpm test` covers hostname gating, URL filtering, opt-in/out and consent races.
After `pnpm build`, run `pnpm preview --port 4174` and `pnpm test:e2e`.
The live dashboard and real replay delivery must be checked after deployment;
a public ingestion key does not grant permission to read or configure dashboards.
