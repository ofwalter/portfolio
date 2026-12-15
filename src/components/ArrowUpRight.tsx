import { isExternal } from "./SmartLink";

/** Drawn as SVG because phones can render the "↗" character as an emoji. */
export function ArrowUpRight({ className = "size-[0.7em]" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      className={`inline-block shrink-0 ${className}`}
    >
      <path d="M2 10 10 2M3.5 2H10v6.5" />
    </svg>
  );
}

/** Same stroke as ArrowUpRight, pointing right: for pages on this site. */
export function ArrowRight({ className = "size-[0.7em]" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.1"
      className={`inline-block shrink-0 ${className}`}
    >
      <path d="M1 6h10M6.5 1.5 11 6l-4.5 4.5" />
    </svg>
  );
}

/** ↗ for links that leave the site or open a file, → for pages on it. */
export function LinkArrow({ href, className }: { href: string; className?: string }) {
  return isExternal(href) ? <ArrowUpRight className={className} /> : <ArrowRight className={className} />;
}
