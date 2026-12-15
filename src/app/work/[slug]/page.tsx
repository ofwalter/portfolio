import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { mdxComponents } from "@/components/mdx";
import { site } from "@/content";
import { getCaseStudies } from "@/lib/case-studies";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getCaseStudies().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudies().find((s) => s.slug === slug);
  return { title: study?.title, description: study?.summary };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const studies = getCaseStudies();
  const index = studies.findIndex((s) => s.slug === slug);
  if (index === -1) notFound();

  const study = studies[index];
  const next = studies.length > 1 ? studies[(index + 1) % studies.length] : null;

  return (
    <main className="shell pt-8 pb-20 sm:pt-12">
      <Link
        href="/#projects"
        className="inline-flex min-h-11 items-center font-mono text-sm text-muted transition-colors hover:text-white active:text-white"
      >
        ← {site.caseStudy.back}
      </Link>
      <h1 className="mt-6 font-serif text-[40px] leading-[1.05] text-heading sm:text-5xl">{study.title}</h1>
      <p className="mt-4 max-w-[680px] text-lg">{study.summary}</p>

      <dl className="mt-10 grid grid-cols-2 gap-x-6 gap-y-5 border-y border-border py-5 md:grid-cols-4">
        {(["role", "when", "stack", "status"] as const).map((key) => (
          <div key={key} className="min-w-0">
            <dt className="font-mono text-[13px] text-muted">{site.caseStudy.meta[key]}</dt>
            <dd className="text-[15px] text-heading">{study[key]}</dd>
          </div>
        ))}
      </dl>

      <article className="case-study mt-4">
        <MDXRemote source={study.body} components={mdxComponents} />
      </article>

      {next && (
        <Link
          href={`/work/${next.slug}`}
          className="group mt-20 flex flex-wrap justify-between gap-x-8 gap-y-1 border-y border-border py-5 active:bg-white/[0.03]"
        >
          <span className="text-text-dim">{site.caseStudy.next}</span>
          <span className="font-medium text-heading transition-colors group-hover:text-white">
            {next.title} →
          </span>
        </Link>
      )}
    </main>
  );
}
