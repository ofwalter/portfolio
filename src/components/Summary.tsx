import { profile, site } from "@/content";
import { Section } from "./Section";

export function Summary() {
  return (
    <Section id="summary" label={site.sections.summary}>
      <p className="text-[22px] leading-[1.4] text-heading sm:text-2xl">{profile.summary}</p>
    </Section>
  );
}
