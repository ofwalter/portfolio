import type { ReactNode } from "react";
import { SectionLabel } from "./SectionLabel";

/** Label above the content on small screens, in a left column on laptops. */
export function Section({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section id={id} className="grid scroll-mt-8 gap-5 lg:grid-cols-[160px_minmax(0,1fr)] lg:gap-12">
      <SectionLabel>{label}</SectionLabel>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
