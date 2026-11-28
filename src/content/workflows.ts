import { z } from "zod";
const stepSchema = z.object({
  title: z.string(),
  caption: z.string(),
  phase: z.string(),
  logos: z.array(z.string()),
  role: z.enum(["start", "loop"]).optional(),
  visual: z.enum([
    "sources",
    "sheet",
    "mail",
    "invoice",
    "thread",
    "followup",
    "pipeline",
    "match",
    "compare",
    "report",
    "companies",
    "enrich",
    "research",
    "score",
  ]),
});
export const workflowSchema = z.object({
  id: z.string(),
  label: z.string(),
  title: z.string(),
  description: z.string(),
  tool: z.string(),
  logos: z.array(z.string()),
  status: z.enum(["pending", "approved", "illustrative"]),
  layout: z.enum(["chain", "loop"]).optional(),
  steps: z.array(stepSchema).min(2).max(6),
});
export type Workflow = z.infer<typeof workflowSchema>;
export const workflows: Workflow[] = [
  {
    id: "knowledge",
    label: "Quote enquiries",
    title: "“Every enquiry needs three emails before we can quote.”",
    description:
      "For a facilities maintenance company handling quote requests.",
    tool: "Power Automate + Copilot Studio + SharePoint + Outlook",
    logos: ["sharepoint.svg"],
    status: "approved",
    steps: [
      {
        phase: "trigger",
        title: "Power Automate",
        caption:
          "Picked up each new enquiry from the shared inbox.",
        logos: [],
        visual: "pipeline",
      },
      {
        phase: "reference",
        title: "SharePoint",
        caption:
          "Held their service areas and what an estimate needs.",
        logos: ["sharepoint.svg"],
        visual: "research",
      },
      {
        phase: "reason",
        title: "Copilot Studio",
        caption:
          "Drafted a reply asking only for the missing details.",
        logos: [],
        visual: "thread",
      },
      {
        phase: "review",
        title: "Outlook",
        caption:
          "The estimator reviewed and sent it. Pricing stayed with them.",
        logos: [],
        visual: "mail",
      },
    ],
  },
  {
    id: "variance",
    label: "Month-end revenue",
    title: "“Every month-end, I rebuild revenue by hand.”",
    description:
      "For a finance lead combining sales, refunds and contract data in Excel.",
    tool: "Claude in Excel",
    logos: ["claude.svg", "excel.svg"],
    status: "approved",
    layout: "loop",
    steps: [
      {
        phase: "map",
        title: "Map it",
        caption: "Agree the process and the sheet structure.",
        logos: [],
        role: "start",
        visual: "sheet",
      },
      {
        phase: "use",
        title: "Use it",
        caption: "Run it on real months and spot what breaks.",
        logos: [],
        role: "loop",
        visual: "compare",
      },
      {
        phase: "fix",
        title: "Fix the source",
        caption: "Trace why it broke, tighten the prompt, run again.",
        logos: [],
        role: "loop",
        visual: "report",
      },
    ],
  },
  {
    id: "events",
    label: "After-class follow-up",
    title: "“The class is over. I still owe everyone notes and resources.”",
    description:
      "For a training provider running recurring classes.",
    tool: "Google Drive + Make + Claude API + Gmail",
    logos: ["make.svg", "claude.svg", "gmail.svg"],
    status: "approved",
    steps: [
      {
        phase: "materials",
        title: "Google Drive",
        caption:
          "Held each lesson’s transcript and resources.",
        logos: [],
        visual: "sources",
      },
      {
        phase: "coordinate",
        title: "Make",
        caption:
          "Started the follow-up as soon as a transcript landed.",
        logos: ["make.svg"],
        visual: "pipeline",
      },
      {
        phase: "compose",
        title: "Claude API",
        caption:
          "Wrote the recap, the Q&A and picked the right resources.",
        logos: ["claude.svg"],
        visual: "report",
      },
      {
        phase: "send",
        title: "Gmail",
        caption:
          "The trainer checked the draft and sent it to the class.",
        logos: ["gmail.svg"],
        visual: "mail",
      },
    ],
  },
] satisfies Workflow[];
