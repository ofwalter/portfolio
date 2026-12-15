import Link from "next/link";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string };

/** Pages and anchors use next/link. Other sites and files open in a new tab. */
export function SmartLink({ href, ...props }: Props) {
  if (/^https?:/.test(href) || /\.\w+$/.test(href)) {
    return <a href={href} target="_blank" rel="noopener" {...props} />;
  }
  return <Link href={href} {...props} />;
}
