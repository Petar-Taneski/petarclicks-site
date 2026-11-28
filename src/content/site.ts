export const routes = [
  { href: "/", label: "Home" },
  { href: "/training/", label: "Training & automation" },
  { href: "/engineering/", label: "Engineering" },
  { href: "/redefinance/", label: "Startup journey" },
] as const;
export const cvUrl = "/downloads/Petar-Taneski-CV.pdf";
export type SiteRoute = (typeof routes)[number]["href"];
export const profile = {
  name: "Petar Taneski",
  email: "taneski001@gmail.com",
  location: "Skopje, Macedonia",
  linkedin: "https://www.linkedin.com/in/taneski-petar",
  sessions: 80,
} as const;
export const milestones = [
  {
    year: "2019",
    title: "Computer science",
    chapter: "Learning to build",
    text: "Information Science & Computer Engineering at FINKI, Skopje.",
  },
  {
    year: "2021–2023",
    title: "Leading a community",
    chapter: "Leading people",
    text: "From PR Coordinator to President at BEST.",
  },
  {
    year: "2023",
    title: "Software engineering",
    chapter: "Building software",
    text: "Building websites, applications and complete solutions.",
    href: "/engineering/",
    action: "Explore engineering",
  },
  {
    year: "2025",
    title: "Redefinance",
    chapter: "Testing an idea",
    text: "A financial research proof of concept, and the experience of taking an idea into startup programmes.",
    href: "/redefinance/",
    action: "Explore Redefinance",
    logo: "redefinance-icon.svg",
  },
  {
    year: "2025 →",
    title: "AI training & automation",
    chapter: "Teaching the tools",
    text: `Teaching through real work. ${profile.sessions}+ one-to-one sessions delivered, and counting.`,
    href: "/training/",
    action: "Explore training",
  },
  {
    year: "Today",
    title: "Building. Teaching. Still learning.",
    chapter: "Bringing it together",
    text: "Software engineering, automation and facilitation are all part of my work.",
  },
] satisfies readonly (TimelineItem & { href?: SiteRoute })[];
export type TimelineItem = {
  year: string;
  title: string;
  chapter: string;
  text: string;
  href?: string;
  action?: string;
  logo?: string;
};
export const cofounder = {
  name: "Marija Maneva",
  firstName: "Marija",
} as const;
export const redefinanceLinks = {
  app: "https://research.tryredefinance.com/",
  // Public share link (research.tryredefinance.com/report/shared/<token>). Null until one exists.
  report:
    "https://research.tryredefinance.com/report/shared/8487e80d-ca0e-442f-85bf-f03c1ec27efa" as
      string | null,
};
export const venture = {
  status: ["Proof of concept", "2025–2026", "Paused"],
  facts: [
    { label: "Stage", value: "Proof of concept" },
    { label: "Co-founders", value: "Petar Taneski and Marija Maneva" },
    { label: "Built with", value: "Python, FastAPI, React and Postgres" },
    { label: "Status", value: "Paused. The site and tool are still live." },
  ],
  programmes: ["Startup Revolution 2025", "ImamIdeja3 · StartupClub Skopje"],
  story: [
    {
      year: "2025",
      title: "The idea",
      text: "Marija’s chatbot for the Macedonian Stock Exchange.",
    },
    {
      title: "The pivot",
      text: "The real problem was research itself, so the chatbot became an equity research tool.",
      key: true,
    },
    {
      title: "The programmes",
      text: "We applied to Startup Revolution 2025 and got into ImamIdeja3 (“I have an idea 3”).",
    },
    {
      title: "The proof of concept",
      text: "We built it together: live filing data, ratios and a DCF valuation, AI analysis, and a report where every number is sourced.",
    },
    {
      year: "2026",
      title: "The pause",
      text: "We couldn’t prove it was something research teams or their clients needed, so we put it on hold and moved on to other work.",
      key: true,
    },
  ],
  pause: {
    text: "A proof of concept shows the tool can work. What we couldn’t show was that research teams, or their clients, needed it enough to change how they work. Building further without that would have been guesswork.",
    restart: "An equity research professional who wants to shape it with us.",
  },
  partnership: [
    { when: "BEST", text: "On the board together" },
    {
      when: "2025",
      text: "Co-founded Redefinance",
      logo: "redefinance-icon.svg",
    },
    { when: "2026", text: "Designed and taught the Women in Tech bootcamp" },
  ],
} as const;
export const principles = [
  {
    title:
      "You know where the time goes, even if you don’t know what to build yet.",
  },
  {
    title:
      "You want it built and explained, so your team can run it without me.",
  },
  { title: "You’re open to questioning the approach." },
] as const;
export type Reference =
  | {
      status: "approved";
      company: string;
      name: string;
      role: string;
      quote: string;
      logo: string;
      url: string;
      linkedin: string;
    }
  | { status: "pending"; company: string; area: string };
export const references: readonly Reference[] = [
  {
    status: "approved",
    company: "Women in Tech",
    name: "Monika Rizovska",
    role: "Global Community Director, Women in Tech®",
    quote:
      "Patient, clear and easy to work with. Petar makes technical steps approachable without losing sight of what people are trying to accomplish.",
    logo: "/logos/women-in-tech.png",
    url: "https://women-in-tech.org/",
    linkedin: "https://www.linkedin.com/in/monikarizovska/",
  },
  {
    status: "pending",
    company: "TeamLift",
    area: "AI training & facilitation",
  },
  {
    status: "approved",
    company: "Amala Solutions",
    name: "Borce Djikovski",
    role: "CEO, Amala Solutions",
    quote:
      "Amazing professional and an even more amazing human being. Was lucky to have him!",
    logo: "/logos/amala.svg",
    url: "https://amalasolutions.com/",
    linkedin: "https://www.linkedin.com/in/borche-djikovski-3b7779252/",
  },
];
