import { projects, site } from "@/content";
import { LinkArrow } from "./ArrowUpRight";
import { Row, rowGrid, rowMeta } from "./Row";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section id="projects" label={site.sections.projects}>
      <ul>
        {projects.map((project, i) => {
          const href = project.caseStudy ? `/work/${project.caseStudy}` : project.href;
          return (
            <Row key={i} href={href}>
              <div className={rowGrid}>
                <h3
                  className={`font-serif text-2xl leading-tight transition-colors group-hover/link:text-white ${href ? "text-accent" : "text-heading"}`}
                >
                  {project.name}
                  {href && <LinkArrow href={href} className="ml-2 size-[0.7em]" />}
                </h3>
                <p className={rowMeta}>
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
