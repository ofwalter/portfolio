import type { ReactNode } from "react";
import { SmartLink } from "./SmartLink";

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
