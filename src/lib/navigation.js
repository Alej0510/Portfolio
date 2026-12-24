/**
 * Navigation helpers shared by all page views.
 * `astro:transitions/client`'s navigate() drives the ClientRouter view
 * transitions, exactly like the old react-router `useNavigate()`.
 */
import { navigate } from "astro:transitions/client";

/**
 * Go back to the previous page (P3R "ESC / BACK" behavior).
 * Uses real browser history so the ClientRouter plays the transition on
 * popstate; falls back to the main menu when there is no in-site history
 * (e.g. landing directly on a route URL).
 */
export function goBack(fallback = "/") {
  if (typeof window === "undefined") return;
  if (typeof fallback !== "string") fallback = "/";
  // Astro's ClientRouter stamps an index into history.state on every page.
  if (window.history.state?.index > 0) {
    window.history.back();
  } else {
    navigate(fallback);
  }
}
