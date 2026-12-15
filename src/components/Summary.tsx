import { profile, site } from "@/content";
import { Section } from "./Section";

export function Summary() {
  return (
    <Section id="summary" label={site.sections.summary}>
      <p className="text-[20px] font-normal leading-[1.5] text-[#B9B9BE]">{profile.summary}</p>
    </Section>
  );
}
