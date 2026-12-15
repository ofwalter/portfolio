import { Children, isValidElement, type CSSProperties, type ReactNode } from "react";
import { site } from "@/content";

type StepProps = {
  name: string;
  /** What runs the step, e.g. "code" or "gemma". */
  tag: string;
  text: string;
  /** Orange border. */
  highlight?: boolean;
  /** A loop shown under the step: "a > b > c > question?". The last item is the yes/no check. */
  loop?: string;
};

/** One step of <PipelineDiagram>. It renders nothing itself: the diagram reads its props. */
export function Step(_props: StepProps) {
  return null;
}

/**
 * Numbered steps joined by arrows: across on wide containers, down on narrow ones.
 *
 * <PipelineDiagram>
 *   <Step name="Fetch" tag="code" text="Pulls a repo." />
 *   <Step name="Investigate" tag="gemma" text="…" highlight loop="read > check?" />
 * </PipelineDiagram>
 */
export function PipelineDiagram({ children }: { children: ReactNode }) {
  const steps = Children.toArray(children)
    .filter(isValidElement<StepProps>)
    .map((child) => child.props);

  return (
    <div className="wide pipeline">
      <ol className="pipeline-steps" style={{ "--steps": steps.length } as CSSProperties}>
        {steps.map((step, i) => {
          const loop = step.loop
            ?.split(">")
            .map((s) => s.trim())
            .filter(Boolean);
          const next = steps[i + 1];
          // On wide layouts a loop also takes the next step's column, so it has room.
          const span = loop && next ? 2 : 1;
          return (
            <li
              key={step.name}
              className="pipeline-step"
              style={{ "--col": i + 1, "--span": span } as CSSProperties}
            >
              <div className="pipeline-card" data-highlight={step.highlight ? "" : undefined}>
                <span className="pipeline-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="pipeline-name">{step.name}</span>
                <span className="pipeline-tag">{step.tag}</span>
                <span className="pipeline-text">{step.text}</span>
              </div>
              {loop && loop.length > 0 && <Loop steps={loop} next={next?.name} />}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Loop({ steps, next }: { steps: string[]; next?: string }) {
  const { no, yes, backTo, continueTo } = site.project.pipeline;
  return (
    <div className="pipeline-loop">
      <div className="pipeline-loop-body">
        <span className="pipeline-loop-no" aria-hidden="true">
          {no}
        </span>
        <ol>
          {steps.map((s, i) => (
            <li key={s} data-check={i === steps.length - 1 ? "" : undefined}>
              {s}
            </li>
          ))}
        </ol>
      </div>
      <p className="sr-only">
        {no}: {backTo} {steps[0]}.
      </p>
      {next && (
        <p className="pipeline-loop-yes">
          {yes} <span aria-hidden="true">→</span>
          <span className="sr-only">: {continueTo}</span> <span className="text-heading">{next}</span>
        </p>
      )}
    </div>
  );
}
