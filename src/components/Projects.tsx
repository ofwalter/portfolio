import { projects, site } from "@/content";
import { LinkArrow } from "./ArrowUpRight";
import { Row, rowGrid, rowMeta } from "./Row";
import { Section } from "./Section";
import { TypeTag } from "./TypeTag";

export function Projects() {
  return (
    <Section id="projects" label={site.sections.projects}>
      <ul>
        {projects.map((project) => {
          const href = `/work/${project.slug}`;
          const words = project.title.split(" ");
          const last = words.pop();
          const rest = words.join(" ");
          return (
            <Row key={project.slug} href={href}>
              <div className={rowGrid}>
                <div>
                  <h3 className="font-serif text-2xl leading-tight text-accent transition-colors group-hover/link:text-white">
                    {rest && `${rest} `}
                    {/* The arrow stays on the line with the title's last word. */}
                    <span className="whitespace-nowrap">
                      {last}
                      <LinkArrow href={href} className="ml-2 size-[0.7em]" />
                    </span>
                  </h3>
                  <TypeTag type={project.type} className="mt-1 block" />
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
