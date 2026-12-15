"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** A quiet way into the game, hidden on the game page itself. */
export function PlayLink({ label }: { label: string }) {
  if (usePathname() === "/play") return null;
  return (
    <>
      {" · "}
      <Link href="/play" className="transition-colors hover:text-white active:text-white">
        {label}
      </Link>
    </>
  );
}
