# Portfolio

## Changing the content

| To change | Edit |
|---|---|
| Any text or link on the home page | `src/content.ts` |
| A project's list entry (title, type, tech, links, published) | `projects` in `src/content.ts` |
| A project page | `content/projects/<slug>.mdx` |
| Resume | replace `public/resume.pdf` |
| Images | put them in `public/`, refer to them as `/name.png` |

Search the project for `Filler`, `TODO`, `20XX`, `example.com` and bare `github.com/` / `linkedin.com/`
links to find what still needs replacing. Once the repo is connected to Vercel, every push
redeploys the site, including edits made directly on github.com.

**Projects** are listed in order in `src/content.ts`. Each has a `type` (`"work"` or `"personal"`)
and a `published` flag:

- Published: the home-page row links to `/work/<slug>`.
- Not published: no page in production (404), but it still shows under `npm run dev` at
  `/work/<slug>`. A personal project with a `githubUrl` links its row to GitHub instead.

**Add a project:** add an entry to `projects`, then create `content/projects/<slug>.mdx` (copy one of
the same type). The page's `##` headings must be exactly these, in order, or the build fails:

- Personal: `What it does`, `Key decisions`, `Screenshot`
- Work: `Summary`, `Problem`, `Approach`, `What went wrong`, `Result`

The headings are numbered automatically. Two extras:

```mdx
<Pipeline steps="logs > parse > *llm* > review" />
<Screenshot src="/os-wallet.png" alt="What it shows" />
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
