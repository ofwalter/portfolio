import { profile, site } from "@/content";
import { ArrowUpRight } from "./ArrowUpRight";

const glowBox =
  "absolute top-1/2 left-[46%] -z-10 h-[280px] w-[320px] -translate-x-1/2 -translate-y-1/2 sm:h-[340px] sm:w-[460px]";

export function Contact() {
  if (!profile.email) return null;

  return (
    <section id="contact" className="shell mt-20 sm:mt-[120px]">
      <a
        href={`mailto:${profile.email}`}
        className="relative isolate flex h-[340px] items-center justify-center overflow-hidden border-t border-border text-[#e4e4e7] transition-colors hover:text-white active:text-white sm:h-[420px]"
      >
        <span
          aria-hidden
          className={`${glowBox} blur-[14px]`}
          style={{
            background:
              "radial-gradient(closest-side, rgb(224 138 100 / 0.45), rgb(224 138 100 / 0.12) 60%, transparent)",
          }}
        />
        <span
          aria-hidden
          className={glowBox}
          style={{
            background:
              "repeating-linear-gradient(170deg, rgb(22 22 24 / 0.35) 0 2px, transparent 2px 9px)",
            maskImage: "radial-gradient(closest-side, #000 50%, transparent)",
          }}
        />
        <span className="inline-flex items-baseline gap-[0.18em] font-serif text-[56px] leading-none sm:text-8xl">
          {site.contact}
          <ArrowUpRight className="size-[0.5em]" />
        </span>
      </a>
    </section>
  );
}
