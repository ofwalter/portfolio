import { Children, isValidElement, type CSSProperties, type ReactNode } from "react";
import { site } from "@/content";

type StepProps = {
  name: string;
  /** What runs the step, e.g. "code" or "gemma". */
  tag?: string;
  text: string;
  /** Orange border. */
  highlight?: boolean;
  /** A loop shown under the step: "a > b > c > question?". The last item is the yes/no check. */
  loop?: string;
  /** Context the step receives, shown as chips under it: "case + product". The last chip is the newest. */
  context?: string;
  /** An extra input that joins from the side, e.g. "team descriptions". */
  input?: string;
  /** What comes out of the step, shown after it with an arrow. */
  output?: string;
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
 *   <Step name="Assign" text="…" context="case + product" input="docs" output="top 3" />
 * </PipelineDiagram>
 */
export function PipelineDiagram({ children }: { children: ReactNode }) {
  const steps = Children.toArray(children)
    .filter(isValidElement<StepProps>)
    .map((child) => child.props);
  const { receives, alsoReceives, returns } = site.project.pipeline;
  const hasInput = steps.some((s) => s.input);
  const hasOutput = steps.some((s) => s.output);

  return (
    <div className="wide pipeline">
      <ol
        className="pipeline-steps"
        data-input={hasInput ? "" : undefined}
        style={{ "--steps": steps.length + (hasOutput ? 1 : 0) } as CSSProperties}
      >
        {steps.map((step, i) => {
          const loop = step.loop
            ?.split(">")
            .map((s) => s.trim())
            .filter(Boolean);
          const context = step.context
            ?.split("+")
            .map((s) => s.trim())
            .filter(Boolean);
          const next = steps[i + 1];
          // On wide layouts a loop also takes the next step's column, so it has room,
          // and an output takes the column after the last step.
          const span = (loop && next) || (step.output && !next) ? 2 : 1;
          return (
            <li
              key={step.name}
              className="pipeline-step"
              style={{ "--col": i + 1, "--span": span } as CSSProperties}
            >
              {step.input && (
                <p className="pipeline-input">
                  <span className="sr-only">{alsoReceives}: </span>
                  {step.input}
                </p>
              )}
              <div
                className="pipeline-card"
                data-highlight={step.highlight ? "" : undefined}
                data-output={step.output ? "" : undefined}
              >
                <span className="pipeline-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="pipeline-name">{step.name}</span>
                {step.tag && <span className="pipeline-tag">{step.tag}</span>}
                <span className="pipeline-text">{step.text}</span>
              </div>
              {context && context.length > 0 && (
                <div className="pipeline-context">
                  <span className="sr-only">{receives}: </span>
                  <ul>
                    {context.map((c, j) => (
                      <li key={c} data-new={j === context.length - 1 ? "" : undefined}>
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {loop && loop.length > 0 && <Loop steps={loop} next={next?.name} />}
              {step.output && (
                <p className="pipeline-output">
                  <span className="sr-only">{returns}: </span>
                  {step.output}
                </p>
              )}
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
