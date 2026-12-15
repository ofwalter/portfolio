import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const DIR = path.join(process.cwd(), "content/case-studies");
const FIELDS = ["title", "summary", "role", "when", "stack", "status", "order"] as const;

export type CaseStudy = Record<Exclude<(typeof FIELDS)[number], "order">, string> & {
  slug: string;
  order: number;
  body: string;
};

/** Every .mdx file in content/case-studies, sorted by its `order` field. */
export function getCaseStudies(): CaseStudy[] {
  return fs
    .readdirSync(DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(DIR, file), "utf8"));
      const missing = FIELDS.filter((field) => data[field] == null || data[field] === "");
      if (missing.length > 0) {
        throw new Error(`content/case-studies/${file} is missing: ${missing.join(", ")}`);
      }
      return {
        slug: file.replace(/\.mdx$/, ""),
        title: String(data.title),
        summary: String(data.summary),
        role: String(data.role),
        when: String(data.when),
        stack: String(data.stack),
        status: String(data.status),
        order: Number(data.order),
        body: content,
      };
    })
    .sort((a, b) => a.order - b.order);
}
