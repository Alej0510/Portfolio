import { useEffect } from "react";
import { useClickSound } from "../hooks/useClickSound";

/**
 * Persistent global shell behaviors, split out of the old App.jsx.
 * Rendered in Layout.astro with `transition:persist` so the WebAudio click
 * buffer, the shared AudioContext, and the double-click selection guard all
 * survive Astro client-side navigations without re-initializing.
 */
export default function GlobalEffects() {
  useClickSound();

  // Prevent accidental double/triple-click text & image highlighting while keeping click-drag copy intact
  useEffect(() => {
    const preventDblClickSelect = (e) => {
      if (e.detail > 1) e.preventDefault();
    };
    document.addEventListener("mousedown", preventDblClickSelect);
    return () => document.removeEventListener("mousedown", preventDblClickSelect);
  }, []);

  return null;
}
