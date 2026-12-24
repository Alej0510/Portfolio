/**
 * Path helpers shared by the persisted shell components.
 * Astro's static build emits directory routes (`/about/`), while the old
 * HashRouter paths had no trailing slash — normalize so route-keyed theme
 * lookups (e.g. MusicPlayer's ROUTE_THEMES) keep working unchanged.
 */
export function normalizePath(pathname) {
  if (typeof pathname !== "string") return "/";
  const cleaned = pathname.replace(/\/+$/, "");
  return cleaned === "" ? "/" : cleaned;
}
