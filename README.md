# Portfolio

## Changing the content

| To change | Edit |
|---|---|
| Any text or link on the home page | `src/content.ts` |
| A case study | `content/case-studies/<name>.mdx` |
| Resume | replace `public/resume.pdf` |
| Images | put them in `public/`, refer to them as `/name.png` |

Search the project for `Filler`, `20XX`, `example.com` and bare `github.com/` / `linkedin.com/`
links to find what still needs replacing. Once the repo is connected to Vercel, every push
redeploys the site, including edits made directly on github.com.

**Add a case study:** copy a file in `content/case-studies/`, rename it (the file name becomes
the URL), then set `caseStudy: "<file name>"` on a project in `src/content.ts`.

Case studies are Markdown. `## Headings` are numbered automatically. Two extras:

```mdx
<Pipeline steps="logs > parse > *llm* > review" />
<Screenshot src="/lsca.png" alt="What it shows" />
```

`*Stars*` highlight a pipeline step. A `Screenshot` without `src` shows a placeholder box.

## Running it

```
npm install
npm run dev      # http://localhost:3000
npm run build    # same check Vercel runs
```

## Deploying

Push to GitHub and import the repo at vercel.com/new. No settings or environment variables needed.

**Temporary password:** set `SITE_PASSWORD` (in `.env.local` locally, and under Project →
Settings → Environment Variables on Vercel, then redeploy) and the whole site asks for it. Any
username works. Remove the variable to open the site again; delete `src/proxy.ts` once it's no
longer needed.
