/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE TEXT LIVES HERE. Edit, save, done.
 *
 *  - Text starting with "Filler" or "TODO" is waiting for you to replace it.
 *  - Add / remove / reorder items by editing the lists.
 *  - Leave any link as "" and it disappears from the site.
 *  - Project pages are separate: content/projects/<slug>.mdx
 * ─────────────────────────────────────────────────────────────
 */

export type Job = { title: string; company: string; dates: string; bullets: string[] };

export type ProjectType = "work" | "personal";

export type Project = {
  title: string;
  /** URL (/work/<slug>) and file name in content/projects, without ".mdx". */
  slug: string;
  type: ProjectType;
  description: string;
  tech: string[];
  /** Personal projects only. */
  githubUrl?: string;
  /** Personal projects only. */
  demoUrl?: string;
};

// ── You ──────────────────────────────────────────────────────

export const profile = {
  name: "Owen Walter",
  role: "Applied AI & Support Engineer",
  location: "San Diego, CA",
  timeZone: "America/Los_Angeles",
  email: "owen.ofw@gmail.com",
  links: {
    github: "https://github.com/ofwalter",
    linkedin: "https://www.linkedin.com/in/owenfwalter/",
    resume: "/resume.pdf", // replace public/resume.pdf
  },
  // One intro statement, about two lines on a laptop.
  summary:
    "I build AI agents, LLM pipelines and internal tools that turn messy support problems into something usable, currently on the technical support team at SAS.",
};

// ── Experience ───────────────────────────────────────────────

export const experience: Job[] = [
  {
    title: "Associate Technical Support Engineer",
    company: "SAS",
    dates: "2026 – present",
    bullets: [
      "Solving complex SAS Viya issues and building internal AI tools."
    ],
  },
  {
    title: "Technical Support Intern",
    company: "SAS",
    dates: "2025 – 2026",
    bullets: [
      "Automated scheduling and case routing for the support team."
    ],
  },
];

// ── Projects ─────────────────────────────────────────────────

export const projects: Project[] = [
  {
    title: "Log Analysis Pipeline",
    slug: "log-analysis-agent",
    type: "work",
    description:
      "Self-hosted LLM pipeline that traces log errors back through microservice source code to find causes and fixes.",
    tech: ["python", "gemma", "k8s"],
  },
  {
    title: "Case Routing Engine",
    slug: "case-routing-engine",
    type: "work",
    description:
      "Uses a decision model to recommend the top three teams for a support case, each with a confidence score.",
    tech: ["python", "jev", "api"],
  },
  {
    title: "OS Wallet",
    slug: "os-wallet",
    type: "personal",
    description: "TODO: one sentence on what this does and who it helps.",
    tech: ["next.js", "plaid", "postgres"],
    // TODO: githubUrl: "https://github.com/ofwalter/<repo>",
    // TODO: demoUrl: "https://…",
  },
  {
    title: "CRM + MCP",
    slug: "crm-mcp",
    type: "personal",
    description: "TODO: one sentence on what this does and who it helps.",
    tech: ["next.js", "mcp"],
    // TODO: githubUrl: "https://github.com/ofwalter/<repo>",
    // TODO: demoUrl: "https://…",
  },
];

// ── Skills ───────────────────────────────────────────────────

export const skills: Record<string, string[]> = {
  "ai / llm": ["RAG", "MCP servers", "Anthropic SDK", "Claude Code", "self-hosted Gemma"],
  languages: ["Python", "PHP", "TypeScript (learning)"],
  infra: ["Kubernetes", "Next.js", "Vercel", "Postgres"],
  platforms: ["SAS Viya", "Enterprise Miner", "Forecast Server"],
};

// ── Education ────────────────────────────────────────────────

export const education = {
  school: "San Diego State University",
  degree: "B.S., Management Information Systems",
  year: "2026",
};

// ── Labels and small print (rarely changes) ──────────────────

export const site = {
  // Shown by Google and in link previews.
  description: "Filler: one sentence about you for search results and link previews.",
  quickLinks: { resume: "resume", github: "github", linkedin: "linkedin", contact: "get in touch" },
  sections: {
    summary: "Summary",
    experience: "Experience",
    projects: "Projects",
    skills: "Skills",
    education: "Education",
  },
  contact: "Let's talk",
  footer: "built with next.js · deployed on vercel",
  project: {
    back: "projects",
    next: "Next project",
    links: { github: "github", demo: "demo" },
    workNote: "Built internally at SAS, so the code isn't public.",
    screenshotPlaceholder: "screenshot goes here",
    // <PipelineDiagram> labels. All but no and yes are read by screen readers only.
    pipeline: {
      no: "no",
      yes: "yes",
      backTo: "back to",
      continueTo: "continue to",
      receives: "receives",
      alsoReceives: "also receives",
      returns: "returns",
    },
    // <BeforeAfter> panel labels.
    example: { before: "Before", after: "After" },
  },
  notFound: { title: "Page Not Found", back: "back home" },
  game: {
    link: "play game",
    title: "Skate to the Top",
    back: "back home",
    hint: "← → move · space jump · jump again in the air · r restart",
    canvasLabel: "A platformer: an orange skateboarder climbing platforms to reach the flag at the top.",
    controls: { left: "move left", right: "move right", jump: "jump" },
    win: "You made it",
    stats: { time: "time", best: "best" },
    again: "play again",
  },
};
