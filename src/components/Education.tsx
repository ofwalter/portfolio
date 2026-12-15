import { education, site } from "@/content";
import { Row } from "./Row";
import { Section } from "./Section";

export function Education() {
  return (
    <Section id="education" label={site.sections.education}>
      <ul>
        <Row>
          <div className="grid gap-x-12 gap-y-1 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline lg:grid-cols-[300px_minmax(0,1fr)_auto]">
            <h3 className="font-medium text-heading">{education.school}</h3>
            <p className="text-[15px] text-text-dim sm:row-start-2 lg:row-start-auto">{education.degree}</p>
            <p className="font-mono text-[13px] text-muted">{education.year}</p>
          </div>
        </Row>
      </ul>
    </Section>
  );
}
