import fs from "node:fs";
import path from "node:path";
import type { Project, ProjectType } from "@/content";

/** The `## Headings` each project page must have, in order. */
export const SECTIONS: Record<ProjectType, string[]> = {
  personal: ["What it does", "Key decisions", "Screenshot"],
  work: ["Summary", "Problem", "Approach", "What went wrong", "Result"],
};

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
