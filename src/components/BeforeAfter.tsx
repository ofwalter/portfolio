import { Fragment, type ReactNode } from "react";
import { site } from "@/content";

/**
 * Two mono panels side by side (stacked when narrow).
 * `after` is one item per line; "Label: text" lines get the label in its own column.
 *
 * <BeforeAfter note="Illustrative example" before="ERROR …" after="Meaning: …
 * Check: …" />
 */
export function BeforeAfter({ note, before, after }: { note: string; before: string; after: string }) {
  const lines = after
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const match = line.match(/^([^:]{1,24}):\s*(.+)$/);
      return match ? { label: match[1], text: match[2] } : { label: "", text: line };
    });

  return (
    <figure className="wide @container my-2">
      <figcaption className="mb-3 font-mono text-[13px] text-muted">{note}</figcaption>
      <div className="grid gap-4 font-mono text-[13px] leading-[1.7] @xl:grid-cols-2">
        <Panel label={site.project.example.before}>
          <code className="block text-[13px] text-heading [overflow-wrap:anywhere]">{before}</code>
        </Panel>
        <Panel label={site.project.example.after}>
          <dl className="grid grid-cols-[max-content_minmax(0,1fr)] gap-x-3 gap-y-2">
            {lines.map(({ label, text }, i) => (
              <Fragment key={i}>
                <dt className="text-heading">{label && `${label}:`}</dt>
                <dd className="text-text-dim">{text}</dd>
              </Fragment>
            ))}
          </dl>
        </Panel>
      </div>
    </figure>
  );
}

function Panel({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="rounded-lg border border-border bg-surface p-4 sm:p-5">
      <p className="section-label mb-3 font-sans text-muted">{label}</p>
      {children}
    </div>
  );
}
