import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowUpRight } from "@/components/ArrowUpRight";
import { mdxComponents } from "@/components/mdx";
import { TypeTag } from "@/components/TypeTag";
import { site } from "@/content";
import { getProjectBody, viewableProjects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

/** Unpublished slugs aren't generated, so production serves a 404 for them. */
export const dynamicParams = false;

export function generateStaticParams() {
  return viewableProjects().map(({ slug }) => ({ slug }));
}

function findProject(slug: string) {
  return viewableProjects().find((p) => p.slug === slug);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject((await params).slug);
  return project ? { title: project.title, description: project.description } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = findProject(slug);
  if (!project) notFound();

  const body = getProjectBody(project);
  const viewable = viewableProjects();
  const index = viewable.indexOf(project);
  const next = viewable.length > 1 ? viewable[(index + 1) % viewable.length] : null;

  const links =
    project.type === "personal"
      ? [
          { label: site.project.links.github, href: project.githubUrl },
          { label: site.project.links.demo, href: project.demoUrl },
        ].filter((link): link is { label: string; href: string } => Boolean(link.href))
      : [];

  return (
    <main className="shell pt-8 pb-20 sm:pt-12">
      <Link
        href="/#projects"
        className="inline-flex min-h-11 items-center font-mono text-sm text-muted transition-colors hover:text-white active:text-white"
      >
        ← {site.project.back}
      </Link>

      <div className="mt-6 flex flex-wrap items-baseline gap-x-4 gap-y-2">
        <h1 className="font-serif text-[40px] leading-[1.05] text-heading sm:text-5xl">{project.title}</h1>
        <TypeTag type={project.type} />
      </div>
      <p className="mt-3 font-mono text-[13px] text-text-dim">{project.tech.join(" · ")}</p>
      <p className="mt-4 max-w-[680px] text-lg">{project.description}</p>

      {project.type === "work" ? (
        <p className="mt-10 border-y border-border py-5 text-[15px] text-muted">{site.project.workNote}</p>
      ) : (
        links.length > 0 && (
          <ul className="mt-10 flex flex-wrap gap-x-6 border-y border-border py-3">
            {links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener"
                  className="text-link inline-flex min-h-11 items-center gap-1.5 font-mono text-sm"
                >
                  {link.label}
                  <ArrowUpRight />
                </a>
              </li>
            ))}
          </ul>
        )
      )}

      <article className="case-study mt-4">
        <MDXRemote source={body} components={mdxComponents} />
      </article>

      {next && (
        <Link
          href={`/work/${next.slug}`}
          className="group mt-20 flex flex-wrap justify-between gap-x-8 gap-y-1 border-y border-border py-5 active:bg-white/[0.03]"
        >
          <span className="text-text-dim">{site.project.next}</span>
          <span className="font-medium text-heading transition-colors group-hover:text-white">
            {next.title} →
          </span>
        </Link>
      )}
    </main>
  );
}
