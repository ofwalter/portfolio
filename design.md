# design.md — Owen Walter portfolio

Single-page portfolio plus case-study pages. Dark, quiet and typographic.
The serif name and an orange accent carry the personality; everything else stays out of the way.

> The visual reference is `/design/Main.dc.html` plus screenshots. Treat it as a picture, not code to port:
> ignore `<x-dc>`, `{{holes}}` and the `DCLogic` script.

---

## 1. Stack

| Concern | Choice |
|---|---|
| Framework | Next.js (App Router) + TypeScript |
| Styling | Tailwind, tokens below set in the theme |
| Fonts | `next/font/google`: Instrument Serif, Inter, JetBrains Mono |
| Content | `src/content.ts` (typed) + MDX for project pages. **No CMS.** |
| Hosting | Vercel |
| Dependencies | No animation libs, UI kits or state management |

---

## 2. Design tokens

### Color

| Token | Hex | Use |
|---|---|---|
| `bg` | `#161618` | Page background |
| `surface` | `#1b1b1e` | Cards (case-study page only) |
| `border` | `#2a2a2e` | Row dividers, section rules |
| `text` | `#d4d4d8` | Body |
| `text-dim` | `#b6b6bc` | Descriptions, bullets |
| `heading` | `#ececef` | Titles, job/project names |
| `muted` | `#9d9da4` | Section labels, dates, tags, footer |
| `link` | `#d6d6da` → `#ffffff` on hover | All links |
| `accent` | `#E08A64` | Name, linked project titles, "Let's talk" glow, case-study section labels |

Accent is used in **three places max** per page. Don't spread it.

### Typography

| Role | Font | Size / weight | Case |
|---|---|---|---|
| Name (h1) | Instrument Serif | 72px / 400, line-height 1, accent color | Title Case |
| "Let's talk" | Instrument Serif | 96px / 400 | Sentence case |
| Role line | Inter | 19px / 500, `heading` | Title Case |
| Section label (h2) | Inter | 13px / 500, uppercase, tracking 0.08em, `muted` | UPPERCASE |
| Item title | Inter | 16px / 500, `heading` | Title Case |
| Project title | Instrument Serif | 24px / 400, accent when linked | Title Case |
| Body | Inter | 16px / 400, line-height 1.65 | Sentence case |
| Description / bullets | Inter | 15px, `text-dim` | Sentence case |
| Meta (tags, dates, footer, quick links) | JetBrains Mono | 13–14px, `muted` | **lowercase** |

**Casing rule:** proper names, titles and headings are capitalized. Small mono metadata (stack tags, quick links, footer) is lowercase.

### Spacing and layout

- Content column: `max-width: 720px`, centered, `padding-inline: 32px`.
- Contact and footer: wider, `max-width: 1120px`.
- Gap between sections: `80px`. Top of main: `72px`.
- Rows: `16–20px` vertical padding, `1px border` top (last row also bottom).
- Background: dot grid on the page wrapper:
  `radial-gradient(rgba(255,255,255,0.13) 1px, transparent 1px)`, size `28px 28px`.

### Responsive

- Under ~640px: name drops to 48px, "Let's talk" to 56px, and two-column rows (title | tag/date) stack.
- No horizontal scroll at 375px wide.

---

## 3. Page structure (home)

```
Hero
Summary
Projects
Experience
Skills
Education
Contact ("Let's talk")
Footer
```

### Hero
- `Owen Walter`: serif, 72px, accent.
- Role line: `Technical Support Engineer → Forward Deployed · Applied AI`.
- Quick links (mono, lowercase): `↗ resume  ↗ github  ↗ linkedin  ↗ get in touch` (the last one goes to `#contact`).

### Summary
- Section label + one intro statement spanning the full column: 22px on phones, 24px from `sm`, line-height 1.4, `heading`. About two lines on a laptop. No card or border.

### Experience
- One row per role. Header line: **Title · Company** (left), date range in mono (right, wraps under on mobile).
- 2–3 bullets each, 15px `text-dim`, leading with outcomes and numbers.

### Projects
- One row per project. Whole row is a link. Grid: `title ↗` | `stack tags` on line 1, description spanning line 2.
- Linked titles are serif in accent so they read as clickable. Hover: title goes to white. No cards, no thumbnails.
- Projects with a case study link to `/work/[slug]`; others link to GitHub or a live demo.

### Skills
- Two-column grid: mono lowercase group label (120px) | comma list in `heading`.
- Groups: `ai / llm`, `languages`, `infra`, `platforms`.

### Education
- One row: school + degree (left), year in mono (right).

### Contact
- Full-width block (1120px), `360px` tall (300px on phones), top border, `64px` space above (48px on phones).
- Whole block is one `mailto:` link.
- Centered `Let's talk ↗` in serif, `#e4e4e7` → white on hover.
- Behind it, offset slightly left of center: an orange glow (`radial-gradient` of accent at 45% → 12% → transparent, `blur(14px)`, ~460×340px ellipse) with a faint diagonal stripe overlay (`repeating-linear-gradient(170deg, …)`). Both `aria-hidden`.

### Footer
- Mono 13px `muted`, space-between, wraps.
- Left: `built with next.js · deployed on vercel`.
- Right: `San Diego, CA · 10:01:30 PM` showing **live Pacific time** (client component, `setInterval` 1s, `toLocaleTimeString('en-US', { timeZone: 'America/Los_Angeles' })`). Render an empty string on the server to avoid a hydration mismatch.

---

## 4. Case-study page (`/work/[slug]`)

Same colors and fonts. Column `max-width: 680px`.

```
← case studies          (mono, muted)
Title                   (Instrument Serif, 48px, heading color)
One-line summary        (18px)
Meta strip              role · when · stack · status  (4-col grid, top+bottom border)
01 · Problem
02 · Constraints        (bulleted)
03 · What I built       (+ pipeline chips + screenshot)
04 · What went wrong
05 · Outcome            (numbers)
Next case study →       (bordered row at the bottom)
```

- Section labels: `01 · PROBLEM` style, 13px uppercase, **accent color**.
- Pipeline chips: mono 13px, `1px #34343a` border, 6px radius, `→` between them; highlight the key stage with an accent border.
- Screenshots: 16:9, 8px radius, `1px border`.
- Each case study is one MDX file with frontmatter: `title, summary, role, when, stack, status, order`.

---

## 5. Content model (`src/content.ts`)

```ts
export const profile = {
  name: "Owen Walter",
  role: "Technical Support Engineer → Forward Deployed · Applied AI",
  location: "San Diego, CA",
  email: "",
  links: { github: "", linkedin: "", resume: "/resume.pdf" },
  summary: "I build AI agents, LLM pipelines and internal tools … currently on the technical support team at SAS.",
};

export type Job = { title: string; company: string; dates: string; bullets: string[] };
export const experience: Job[] = [
  { title: "Associate Technical Support Engineer", company: "SAS", dates: "2026 – present", bullets: [ /* … */ ] },
  { title: "Technical Support Intern", company: "SAS", dates: "", bullets: [ /* … */ ] },
];

export type Project = {
  title: string; slug: string; type: "work" | "personal"; description: string; tech: string[];
  published: boolean; githubUrl?: string; demoUrl?: string;
};
export const projects: Project[] = [
  { title: "OS Wallet", slug: "os-wallet", type: "personal", /* … */ },
  { title: "CRM + MCP", slug: "crm-mcp", type: "personal", /* … */ },
  { title: "Microservice Log Analysis Agent", slug: "log-analysis-agent", type: "work", /* … */ },
  { title: "Case Routing Agent", slug: "case-routing-agent", type: "work", /* … */ },
];

export const skills: Record<string, string[]> = {
  "ai / llm": ["RAG", "MCP servers", "Anthropic SDK", "Claude Code", "self-hosted Gemma"],
  languages: ["Python", "PHP", "TypeScript (learning)"],
  infra: ["Kubernetes", "Next.js", "Vercel", "Postgres"],
  platforms: ["SAS Viya", "Enterprise Miner", "Forecast Server"],
};

export const education = { school: "San Diego State University", degree: "B.S., Management Information Systems", year: "" };
```

Components only render data. **No copy is hardcoded in components.**

---

## 6. File structure

```
src/
  app/
    layout.tsx          fonts, metadata, dot-grid body
    page.tsx            home: composes the sections
    work/[slug]/page.tsx
  components/
    Hero.tsx  Summary.tsx  Experience.tsx  Projects.tsx
    Skills.tsx  Education.tsx  Contact.tsx  Footer.tsx  Clock.tsx ("use client")
    SectionLabel.tsx  Row.tsx
  content.ts
content/projects/<slug>.mdx
public/resume.pdf
```

---

## 7. Interaction and accessibility

- Dot grid (`DotGrid.tsx`): canvas redraw of the CSS grid that is never quite still. A slow swell sways the rows, a droplet ripple lands every few seconds (and on click or tap) and spreads out, briefly brightening and enlarging dots at its crest, and the mouse nudges nearby dots aside. Off for `prefers-reduced-motion`, which keeps the static CSS grid.
- Otherwise hover states only: link color brightens, row titles go white, "Let's talk" goes white. No scroll animations.
- Real `<a>` elements for everything clickable; external links use `target="_blank" rel="noopener"`.
- Decorative glow and stripes are `aria-hidden`.
- All text passes 4.5:1 on `#161618` (`muted` #9d9da4 is the floor; don't go dimmer).
- Smooth scroll for anchor links (`scroll-behavior: smooth`), off when `prefers-reduced-motion` is set.

---

## 8. Build order

1. Tokens + fonts + layout (dot grid, column widths).
2. `content.ts` with real data.
3. Hero → Summary → Projects → Experience → Skills → Education.
4. Contact block + Footer clock.
5. Mobile pass at 375px.
6. Project page route (`/work/[slug]`) + `content/projects/*.mdx`.
7. Deploy to Vercel, add domain.

---

## 9. Open items

- [ ] Internship dates, graduation year, exact degree name
- [ ] One customer-facing result bullet for the SAS role
- [ ] Links for each project (GitHub/demo) and email address
- [ ] Resume PDF in `/public`
- [ ] Log analysis agent case-study numbers (entries written, repos covered, time saved)
