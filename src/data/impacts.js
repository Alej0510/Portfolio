import { ROUTE_THEMES } from "./themes";

const IMPACT_VARIANTS = ["about", "resume", "github", "sideproj", "socials"];

/**
 * Pure CSS/SVG impact transition metadata — zero image or video downloads.
 * Each route entry anchors its 3-cut abstract flash to the route's palette and
 * origin point (the spot where the kinetic burst expands from).
 */
export const IMPACT_FRAMES = Object.fromEntries(
  IMPACT_VARIANTS.map((variant) => {
    const theme = ROUTE_THEMES[variant];
    return [
      variant,
      {
        bg: theme.bg,
        origin: theme.origin,
        palette: theme.palette,
      },
    ];
  }),
);
