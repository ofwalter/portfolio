import { experience, site } from "@/content";
import { Row } from "./Row";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" label={site.sections.experience}>
      <ul>
        {experience.map((job, i) => (
          <Row key={i}>
            <div className="grid gap-x-12 gap-y-3 lg:grid-cols-[300px_minmax(0,1fr)]">
              <div className="flex flex-col gap-x-6 gap-y-1 sm:flex-row sm:items-baseline sm:justify-between lg:flex-col lg:justify-start">
                <h3 className="font-medium text-heading">
                  {job.title} · {job.company}
                </h3>
                <p className="shrink-0 font-mono text-[13px] text-muted">{job.dates}</p>
              </div>
              <ul className="list-disc space-y-2 pl-[18px] text-[15px] text-text-dim marker:text-muted">
                {job.bullets.map((bullet, j) => (
                  <li key={j}>{bullet}</li>
                ))}
              </ul>
            </div>
          </Row>
        ))}
      </ul>
    </Section>
  );
}
