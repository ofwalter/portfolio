import Link from "next/link";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string };

/** Other sites and files (they open in a new tab), as opposed to pages and anchors here. */
export function isExternal(href: string) {
  return /^https?:/.test(href) || /\.\w+$/.test(href);
}

/** Pages and anchors use next/link. Other sites and files open in a new tab. */
export function SmartLink({ href, ...props }: Props) {
  if (isExternal(href)) {
    return <a href={href} target="_blank" rel="noopener" {...props} />;
  }
  return <Link href={href} {...props} />;
}
