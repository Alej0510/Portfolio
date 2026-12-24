import { useSyncExternalStore } from "react";

/**
 * Matches the site-wide mobile breakpoint (768px), shared by P3Menu and
 * MusicPlayer. Hydration-safe: useSyncExternalStore returns the server
 * snapshot (false) during hydration — so the first client render always
 * matches the server HTML — then switches to the real media-query value
 * and keeps updating on changes.
 */
const QUERY = "(max-width: 768px)";
const mq = typeof window !== "undefined" ? window.matchMedia(QUERY) : null;

function subscribe(callback) {
  mq?.addEventListener("change", callback);
  return () => mq?.removeEventListener("change", callback);
}

export function useIsMobile() {
  return useSyncExternalStore(subscribe, () => mq?.matches ?? false, () => false);
}
