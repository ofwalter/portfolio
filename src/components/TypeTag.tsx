import type { ProjectType } from "@/content";

/** "work" or "personal": plain muted mono text, never a badge. */
export function TypeTag({ type, className = "" }: { type: ProjectType; className?: string }) {
  return <span className={`font-mono text-[13px] text-muted ${className}`}>{type}</span>;
}
