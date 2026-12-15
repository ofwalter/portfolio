"use client";

import { useSyncExternalStore } from "react";

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, 1000);
  return () => clearInterval(id);
}

/** Live local time. Empty on the server so hydration always matches. */
export function Clock({ timeZone }: { timeZone: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () => new Date().toLocaleTimeString("en-US", { timeZone }),
    () => "",
  );
  return <span className="tabular-nums">{time && ` · ${time}`}</span>;
}
