import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: no-preference)";

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
};

/** False on the server and for visitors who prefer reduced motion, so the still version is the default. */
export const useMotionAllowed = () =>
  useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false
  );
