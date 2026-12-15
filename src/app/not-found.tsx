import Link from "next/link";
import { site } from "@/content";

export default function NotFound() {
  return (
    <main className="shell min-h-[60dvh] pt-[72px]">
      <h1 className="font-serif text-5xl leading-none text-heading">{site.notFound.title}</h1>
      <Link href="/" className="text-link mt-4 inline-flex min-h-11 items-center font-mono text-sm">
        ← {site.notFound.back}
      </Link>
    </main>
  );
}
