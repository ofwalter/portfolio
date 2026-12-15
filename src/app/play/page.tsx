import type { Metadata } from "next";
import Link from "next/link";
import { SkateGame } from "@/components/SkateGame";
import { site } from "@/content";

export const metadata: Metadata = { title: site.game.title, robots: { index: false } };

export default function PlayPage() {
  return (
    <main className="shell pt-8 pb-16 sm:pt-12">
      <div className="mx-auto max-w-[520px]">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-mono text-sm text-muted transition-colors hover:text-white active:text-white"
        >
          ← {site.game.back}
        </Link>
        <h1 className="mt-6 font-serif text-[40px] leading-[1.05] text-heading sm:text-5xl">{site.game.title}</h1>
        <p className="mt-3 font-mono text-[13px] text-muted pointer-coarse:hidden">{site.game.hint}</p>
        <div className="mt-8">
          <SkateGame copy={site.game} />
        </div>
      </div>
    </main>
  );
}
