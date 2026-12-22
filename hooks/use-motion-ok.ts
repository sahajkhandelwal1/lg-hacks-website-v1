"use client";

import { useSyncExternalStore } from "react";

const query = "(prefers-reduced-motion: no-preference)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/**
 * True when the visitor hasn't asked for reduced motion.
 *
 * The server can't know, so it renders the scroll scenes (what most visitors
 * get). Visitors who prefer reduced motion switch to the static layouts right
 * after hydration, before anything has moved. useSyncExternalStore makes that
 * switch without a hydration mismatch.
 */
export function useMotionOk() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => true,
  );
}
