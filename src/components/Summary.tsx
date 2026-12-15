import { profile, site } from "@/content";
import { Section } from "./Section";

export function Summary() {
  return (
    <Section id="summary" label={site.sections.summary}>
      <div className="grid gap-x-12 gap-y-4 md:grid-cols-2">
        {profile.summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </Section>
  );
}
