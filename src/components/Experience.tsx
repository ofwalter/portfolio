import { experience, site } from "@/content";
import { Row, rowGrid, rowMeta } from "./Row";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" label={site.sections.experience}>
      <ul>
        {experience.map((job, i) => (
          <Row key={i}>
            <div className={rowGrid}>
              <div>
                <h3 className="font-medium text-heading">{job.title}</h3>
                <p className="mt-0.5 text-[13px] text-muted">{job.company}</p>
              </div>
              <p className={rowMeta}>{job.dates}</p>
              <div className="space-y-2 text-[15px] text-text-dim sm:col-span-2 xl:col-span-1">
                {job.bullets.map((line, j) => (
                  <p key={j}>{line}</p>
                ))}
              </div>
            </div>
          </Row>
        ))}
      </ul>
    </Section>
  );
}
