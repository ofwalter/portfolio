/**
 * ─────────────────────────────────────────────────────────────
 *  ALL SITE TEXT LIVES HERE. Edit, save, done.
 *
 *  - Text starting with "Filler" is waiting for you to replace it.
 *  - Add / remove / reorder items by editing the lists.
 *  - Leave any link as "" and it disappears from the site.
 *  - Case studies are separate: content/case-studies/*.mdx
 * ─────────────────────────────────────────────────────────────
 */

export type Job = { title: string; company: string; dates: string; bullets: string[] };

export type Project = {
  name: string;
  stack: string[];
  blurb: string;
  /** GitHub or live demo URL. Ignored when `caseStudy` is set. */
  href?: string;
  /** File name in content/case-studies, without ".mdx". */
  caseStudy?: string;
};

// ── You ──────────────────────────────────────────────────────

export const profile = {
  name: "Owen Walter",
  role: "Support engineer building applied AI tools",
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
      "Supporting the Viya platform suite.",
      "Building internal AI tooling.",
      "Working on the AI enablement initiative.",
    ],
  },
  {
    title: "Technical Support Intern",
    company: "SAS",
    dates: "2025 – 2026",
    bullets: [
      "Built a 500+ user scheduling system, replacing legacy.",
      "Learned about and supported SAS customers through problems.",
    ],
  },
];

// ── Projects ─────────────────────────────────────────────────

export const projects: Project[] = [
  {
    name: "LSCA · Log Knowledge Base",
    stack: ["python", "gemma", "k8s"],
    blurb: "Filler: one sentence on what this does and who it helps.",
    caseStudy: "lsca",
  },
  {
    name: "Case Routing Agent",
    stack: ["python", "rag"],
    blurb: "Filler: one sentence on what this does and who it helps.",
    caseStudy: "case-routing-agent",
  },
  {
    name: "OS Wallet",
    stack: ["next.js", "plaid", "postgres"],
    blurb: "Filler: one sentence on what this does and who it helps.",
    href: "https://github.com/",
  },
  {
    name: "CRM + MCP",
    stack: ["next.js", "mcp"],
    blurb: "Filler: one sentence on what this does and who it helps.",
    href: "https://github.com/",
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
  caseStudy: {
    back: "case studies",
    next: "Next case study",
    meta: { role: "role", when: "when", stack: "stack", status: "status" },
    screenshotPlaceholder: "screenshot goes here",
  },
  notFound: { title: "Page Not Found", back: "back home" },
  game: {
    link: "play game",
    title: "Skate to the Top",
    back: "back home",
    hint: "← → move · space jump · jump again to kickflip · r restart",
    canvasLabel: "A platformer: an orange skateboarder climbing platforms to reach the flag at the top.",
    controls: { left: "move left", right: "move right", jump: "jump" },
    popup: "kickflip!",
    win: "You made it",
    stats: { time: "time", flips: "kickflips", best: "best" },
    again: "play again",
  },
};
