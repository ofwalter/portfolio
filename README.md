# Owen Walter · Portfolio

Personal portfolio and case studies on applied AI, LLM pipelines and internal tools.

**[owenwalter.dev](https://www.owenwalter.dev)**

![Next.js](https://img.shields.io/badge/Next.js_16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?logo=tailwindcss&logoColor=white)

## Case studies

| Project | Summary |
| --- | --- |
| [Log Analysis Pipeline](content/projects/log-analysis-agent.mdx) | Self-hosted LLM pipeline that traces log errors back through microservice source code to find causes and fixes. |
| [Case Routing Engine](content/projects/case-routing-engine.mdx) | Uses a decision model to recommend the top three teams for a support case, each with a confidence score. |

## Architecture

- **Typed content:** site copy lives in one TypeScript module, separate from the components that render it.
- **MDX case studies:** each project page is an MDX file with custom components for pipeline diagrams and results. Its section structure is validated at build time.
- **Static generation:** project pages are pre-rendered and deployed on Vercel.
- **Canvas interactions:** the animated background and a small platformer game are hand-written, with no animation or game libraries. The background respects reduced-motion preferences.

```text
content/projects/   Case studies (MDX)
public/             Static assets
src/
├── app/            Routes, layouts and global styles
├── components/     UI and MDX components
├── lib/            Project loading and validation
└── content.ts      Site content and types
```

## Contact

[LinkedIn](https://www.linkedin.com/in/owenfwalter/) · [GitHub](https://github.com/ofwalter)
