import { projects, site } from "@/content";
import { LinkArrow } from "./ArrowUpRight";
import { Row } from "./Row";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section id="projects" label={site.sections.projects}>
      <ul>
        {projects.map((project, i) => {
          const href = project.caseStudy ? `/work/${project.caseStudy}` : project.href;
          return (
            <Row key={i} href={href}>
              {/* Phone: stacked. Tablet: title | tags, then blurb. Wide: title | blurb | tags. */}
              <div className="grid gap-x-12 gap-y-1 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline xl:grid-cols-[250px_minmax(0,1fr)_210px] xl:gap-x-10">
                <h3
                  className={`font-serif text-2xl leading-tight transition-colors group-hover/link:text-white ${href ? "text-accent" : "text-heading"}`}
                >
                  {project.name}
                  {href && <LinkArrow href={href} className="ml-2 size-[0.7em]" />}
                </h3>
                <p className="font-mono text-[13px] text-text-dim sm:text-right xl:order-last">
                  {project.stack.join(" · ")}
                </p>
                <p className="text-[15px] text-text-dim sm:col-span-2 xl:col-span-1">{project.blurb}</p>
              </div>
            </Row>
          );
        })}
      </ul>
    </Section>
  );
}
