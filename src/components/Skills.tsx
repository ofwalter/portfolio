import { site, skills } from "@/content";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" label={site.sections.skills}>
      <dl className="grid gap-x-12 gap-y-4 lg:grid-cols-2">
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="grid items-baseline gap-x-4 sm:grid-cols-[120px_minmax(0,1fr)]">
            <dt className="font-mono text-[13px] text-muted">{group}</dt>
            <dd className="text-heading">{items.join(", ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
