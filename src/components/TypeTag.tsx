import type { ProjectType } from "@/content";

/** "work" or "personal": plain muted mono text, never a badge. */
export function TypeTag({ type }: { type: ProjectType }) {
  return <span className="font-mono text-[13px] leading-none text-muted">{type}</span>;
}
