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
