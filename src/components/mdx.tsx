import Image from "next/image";
import { Fragment, type ComponentProps } from "react";
import { site } from "@/content";
import { BeforeAfter } from "./BeforeAfter";
import { PipelineDiagram, Step } from "./PipelineDiagram";
import { ResultCard } from "./ResultCard";
import { SmartLink } from "./SmartLink";

/** <Pipeline steps="logs > parse > *llm* > review" />  (*stars* = highlighted) */
function Pipeline({ steps }: { steps: string }) {
  return (
    <div className="wide my-2 flex flex-wrap items-center gap-2 font-mono text-[13px]">
      {steps.split(">").map((raw, i) => {
        const step = raw.trim();
        const key = /^\*.+\*$/.test(step);
        return (
          <Fragment key={i}>
            {i > 0 && <span className="text-muted">→</span>}
            <span
              className={`rounded-[6px] border px-3 py-1.5 ${key ? "border-accent text-heading" : "border-[#34343a]"}`}
            >
              {key ? step.slice(1, -1) : step}
            </span>
          </Fragment>
        );
      })}
    </div>
  );
}

/** <Screenshot src="/os-wallet.png" alt="What it shows" />  (no src = placeholder box) */
function Screenshot({ src, alt }: { src?: string; alt: string }) {
  return (
    <div className="wide relative my-2 aspect-video overflow-hidden rounded-lg border border-border bg-surface">
      {src ? (
        <Image src={src} alt={alt} fill sizes="(min-width: 1280px) 916px, 100vw" className="object-cover" />
      ) : (
        <span className="absolute inset-0 grid place-items-center font-mono text-[13px] text-muted">
          {site.project.screenshotPlaceholder}
        </span>
      )}
    </div>
  );
}

export const mdxComponents = {
  BeforeAfter,
  Pipeline,
  PipelineDiagram,
  ResultCard,
  Step,
  Screenshot,
  a: ({ href = "", ...props }: ComponentProps<"a">) => <SmartLink href={href} {...props} />,
};
