import { Fragment } from "react";

type Line = { label: string; text: string };

/** "Label: text" lines, one per line. */
function parse(lines: string): Line[] {
  return lines
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const match = line.match(/^([^:]{1,24}):\s*(.+)$/);
      return match ? { label: match[1], text: match[2] } : { label: "", text: line };
    });
}

/**
 * A mock tool result: the input, the fields it filled in, and ranked options as bars.
 * `bars` is "Name: percent" per line; the first bar is highlighted.
 *
 * <ResultCard note="Illustrative example" inputLabel="Case" input="…"
 *   fields="Product: …" barsLabel="Teams" bars="A: 71
 * B: 18" barsNote="…" />
 */
export function ResultCard({
  note,
  inputLabel,
  input,
  fields,
  barsLabel,
  bars,
  barsNote,
}: {
  note: string;
  inputLabel: string;
  input: string;
  fields: string;
  barsLabel: string;
  bars: string;
  barsNote?: string;
}) {
  const options = parse(bars).map(({ label, text }) => ({ name: label, value: Number.parseFloat(text) }));

  return (
    <figure className="wide my-2">
      <figcaption className="mb-3 font-mono text-[13px] text-muted">{note}</figcaption>
      <div className="max-w-[680px] rounded-lg border border-border bg-surface p-4 font-mono text-[13px] leading-[1.7] sm:p-5">
        <p className="section-label mb-2 font-sans text-muted">{inputLabel}</p>
        <p className="text-heading">“{input}”</p>

        <dl className="mt-5 grid grid-cols-[max-content_minmax(0,1fr)] gap-x-3 gap-y-1 border-t border-border pt-4">
          {parse(fields).map(({ label, text }, i) => (
            <Fragment key={i}>
              <dt className="text-heading">{label && `${label}:`}</dt>
              <dd className="text-text-dim">{text}</dd>
            </Fragment>
          ))}
        </dl>

        <div className="mt-5 border-t border-border pt-4">
          <p className="section-label mb-3 font-sans text-muted">{barsLabel}</p>
          <ol className="grid list-none gap-3 p-0">
            {options.map(({ name, value }, i) => (
              <li key={name} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1.5">
                <span className={i === 0 ? "text-heading" : "text-text-dim"}>{name}</span>
                <span className="text-heading tabular-nums">{value}%</span>
                <span aria-hidden="true" className="col-span-2 block h-1.5 rounded-full bg-border">
                  <span
                    className={`block h-full rounded-full ${i === 0 ? "bg-accent" : "bg-muted"}`}
                    style={{ width: `${value}%` }}
                  />
                </span>
              </li>
            ))}
          </ol>
          {barsNote && <p className="mt-4 text-[12px] text-muted">{barsNote}</p>}
        </div>
      </div>
    </figure>
  );
}
