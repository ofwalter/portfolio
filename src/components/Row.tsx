import type { ReactNode } from "react";
import { SmartLink } from "./SmartLink";

/** Phone: stacked. Tablet: main | meta, then body. Wide: main | body | meta. Meta comes second in the markup. */
export const rowGrid =
  "grid gap-x-12 gap-y-1 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline xl:grid-cols-[250px_minmax(0,1fr)_210px] xl:gap-x-10";

/** Right-hand mono line in a row grid: tech tags, dates. */
export const rowMeta = "font-mono text-[13px] text-text-dim sm:text-right xl:order-last";

const base = "block border-t border-border py-5 group-last/row:border-b";

/** Ruled list row. Becomes a full-width link when `href` is given. */
export function Row({ href, children }: { href?: string; children: ReactNode }) {
  return (
    <li className="group/row">
      {href ? (
        <SmartLink href={href} className={`${base} group/link active:bg-white/[0.03]`}>
          {children}
        </SmartLink>
      ) : (
        <div className={base}>{children}</div>
      )}
    </li>
  );
}
