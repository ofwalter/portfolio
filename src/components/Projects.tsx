import { projects, site } from "@/content";
import { projectHref } from "@/lib/projects";
import { LinkArrow } from "./ArrowUpRight";
import { Row, rowGrid, rowMeta } from "./Row";
import { Section } from "./Section";
import { TypeTag } from "./TypeTag";

export function Projects() {
  return (
    <Section id="projects" label={site.sections.projects}>
      <ul>
        {projects.map((project) => {
          const href = projectHref(project);
          return (
            <Row key={project.slug} href={href}>
              <div className={rowGrid}>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3
                    className={`font-serif text-2xl leading-tight transition-colors group-hover/link:text-white ${href ? "text-accent" : "text-heading"}`}
                  >
                    {project.title}
                    {href && <LinkArrow href={href} className="ml-2 size-[0.7em]" />}
                  </h3>
                  <TypeTag type={project.type} />
                </div>
                <p className={rowMeta}>{project.tech.join(" · ")}</p>
                <p className="text-[15px] text-text-dim sm:col-span-2 xl:col-span-1">{project.description}</p>
              </div>
            </Row>
          );
        })}
      </ul>
    </Section>
  );
}
