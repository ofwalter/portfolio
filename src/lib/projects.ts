import fs from "node:fs";
import path from "node:path";
import { projects, type Project, type ProjectType } from "@/content";

/** The `## Headings` each project page must have, in order. */
export const SECTIONS: Record<ProjectType, string[]> = {
  personal: ["What it does", "Key decisions", "Screenshot"],
  work: ["Summary", "Problem", "Approach", "What went wrong", "Result"],
};

/** Published pages everywhere; unpublished ones too under `npm run dev`. */
export function isViewable(project: Project) {
  return project.published || process.env.NODE_ENV === "development";
}

export function viewableProjects() {
  return projects.filter(isViewable);
}

/** Where a home-page row links: its page if published, else GitHub for personal projects, else nowhere. */
export function projectHref(project: Project): string | undefined {
  if (project.published) return `/work/${project.slug}`;
  if (project.type === "personal" && project.githubUrl) return project.githubUrl;
  return undefined;
}

/** The MDX body in content/projects/<slug>.mdx. Throws if its headings don't match SECTIONS. */
export function getProjectBody(project: Project): string {
  const file = `content/projects/${project.slug}.mdx`;
  const body = fs.readFileSync(path.join(process.cwd(), file), "utf8");
  const headings = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());
  const expected = SECTIONS[project.type];
  if (headings.join("|") !== expected.join("|")) {
    throw new Error(`${file} needs these ## headings, in order: ${expected.join(", ")}`);
  }
  return body;
}
