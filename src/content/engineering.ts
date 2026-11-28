import type { Workflow } from "@/content/workflows";
type Visual = Workflow["steps"][number]["visual"];
export const capabilities = [
  { label: "Full-stack systems", href: "#redefinance", note: "01" },
  { label: "Product interfaces", href: "#vista", note: "02" },
  { label: "Data pipelines", href: "#pipeline", note: "03" },
  { label: "Interface craft", href: "#websites", note: "04" },
] as const;
export const vista = {
  columns: [
    {
      label: "The problem",
      text: "Developers often pre-sell apartments before a building is finished, with little more than floor plans.",
    },
    {
      label: "What I did",
      text: "Owned the full cycle: the idea and the problem, the solution, building it in React, Next.js and Tailwind, deploying it, and the enrichment and outreach behind it.",
    },
    {
      label: "The outcome",
      text: "Outreach across the Balkans, Turkey and Spain found some interest, but no company committed to moving forward.",
    },
  ],
} as const;
export const redefinanceSystem = {
  sources: ["SEC EDGAR filings", "FMP market data", "FRED Treasury yield", "Claude"],
  pipeline: [
    "Resolve the ticker",
    "Fetch every source in parallel",
    "Extract the financial statements",
    "Ratios and a DCF valuation",
    "AI thesis and insights",
    "Assemble a fully sourced report",
  ],
  app: [
    "Live progress while it generates",
    "Tabbed report viewer",
    "Accounts, guest reports and share links",
    "Admin dashboard",
  ],
  database: ["Reports and profiles", "Row-level security", "Two-tier cache"],
  decisions: [
    {
      title: "Every value carries its source",
      text: "Each number is a sourced value: a link to the filing, the market-data source, or the formula and inputs behind a calculation.",
    },
    {
      title: "Filings change their tags",
      text: "Companies rename XBRL concepts between years. Extraction checks every candidate tag and keeps the one with the most recent data.",
    },
    {
      title: "Access rules live in the database",
      text: "Row-level security keeps reports private to their owner, lets share links read one report, and reads roles fresh on every request.",
    },
    {
      title: "Repeat tickers are nearly free",
      text: "A shared cache with per-source expiry brings a repeat report down from about 13 market-data calls to between zero and two.",
    },
  ],
} as const;
export const pipeline = {
  steps: [
    {
      phase: "Input",
      title: "Company lists",
      caption: "Raw lists of companies across the region.",
      visual: "companies",
    },
    {
      phase: "Enrich",
      title: "Extruct API",
      caption: "Fill in the company data the lists were missing.",
      visual: "enrich",
    },
    {
      phase: "Research",
      title: "Claude Code CLI",
      caption: "Scrape and read each company’s website.",
      visual: "research",
    },
    {
      phase: "Score",
      title: "ICP scoring in Python",
      caption: "Rank every company against the ideal customer profile.",
      visual: "score",
    },
  ] satisfies { phase: string; title: string; caption: string; visual: Visual }[],
} as const;
