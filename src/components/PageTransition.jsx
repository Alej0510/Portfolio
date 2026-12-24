import { useEffect, useLayoutEffect, useState } from "react";
import { IMPACT_FRAMES } from "../data/impacts";
import { ROUTE_THEMES } from "../data/themes";
import "./PageTransition.css";

/**
 * Astro's ClientRouter fires `astro:after-swap` right after a client-side
 * navigation swaps in the new page DOM (before its islands hydrate). We use
 * that signal — instead of a mount order flag — to decide whether the 3-cut
 * impact should play, which keeps server-rendered output and cold-boot
 * hydration consistent (no impact) while still playing it on every in-site
 * navigation.
 */
let pendingImpact = false;

if (typeof document !== "undefined") {
  document.addEventListener("astro:after-swap", () => {
    pendingImpact = true;
  });
}

/** Total length of the 3-cut impact. Keep in sync with --pt-ms in the CSS. */
export const IMPACT_MS = 120;

const VIEW_W = 1600;
const VIEW_H = 900;

function makeRng(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function pointsToAttr(coords) {
  return coords.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
}

/**
 * Radial speedlines that burst out of a route's origin point. Because the
 * origin sits near a screen edge for most routes, the lines are long enough to
 * sweep across the whole viewport from there.
 */
function buildSpeedlines({
  count,
  seed,
  cx,
  cy,
  inner,
  outer,
  width,
  jitter = 0.5,
}) {
  const rng = makeRng(seed);
  const lines = [];
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + (rng() - 0.5) * jitter;
    const half = ((width[0] + rng() * (width[1] - width[0])) * Math.PI) / 180;
    const rIn = inner[0] + rng() * (inner[1] - inner[0]);
    const rOut = outer[0] + rng() * (outer[1] - outer[0]);
    const point = (a, r) => [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    lines.push(
      pointsToAttr([
        point(angle - half * 0.3, rIn),
        point(angle - half, rOut),
        point(angle + half, rOut),
        point(angle + half * 0.3, rIn),
      ]),
    );
  }
  return lines;
}

const FRAME_LINES = [
  [0, 740, 780, 0],
  [330, 900, 1600, 250],
  [0, 560, 1600, 60],
  [840, 900, 1600, 470],
];

const IMPACT_LINES = Object.fromEntries(
  Object.entries(IMPACT_FRAMES).map(([variant, entry]) => {
    const [originX, originY] = entry.origin
      .split(/\s+/)
      .map((v) => parseFloat(v) / 100);
    const cx = originX * VIEW_W;
    const cy = originY * VIEW_H;
    return [
      variant,
      {
        negative: buildSpeedlines({
          count: 20,
          seed: 11,
          cx,
          cy,
          inner: [190, 520],
          outer: [900, 1500],
          width: [0.22, 1],
        }),
        onebit: buildSpeedlines({
          count: 13,
          seed: 23,
          cx,
          cy,
          inner: [170, 460],
          outer: [820, 1400],
          width: [0.5, 1.7],
          jitter: 0.4,
        }),
        afterimage: buildSpeedlines({
          count: 12,
          seed: 37,
          cx,
          cy,
          inner: [210, 470],
          outer: [760, 1300],
          width: [0.7, 2.2],
        }),
      },
    ];
  }),
);

function ImpactLines({ tone, lines }) {
  return (
    <svg
      className={`pt-art pt-art--${tone}`}
      viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <g className="pt-wedges">
        {lines.map((points, i) => (
          <polygon
            key={i}
            points={points}
            className={`pt-wedge pt-wedge--${tone}`}
          />
        ))}
      </g>
      <g className="pt-lines">
        {FRAME_LINES.map(([x1, y1, x2, y2], i) => (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            className={`pt-line pt-line--${tone}-${i % 2}`}
          />
        ))}
      </g>
    </svg>
  );
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * 3-Cut Impact Transition (Enter-Only).
 * - Zero exit animation when returning to Main Menu.
 * - Skips initial cold boot so landing paints immediately.
 * - Plays 3 short cuts (~120ms) built from the destination page's own live
 *   background: B&W negative → high-contrast black & white → colour afterimage
 *   that eases back to the real page. Speedlines burst from the route's origin
 *   and every tone is driven by the route palette. No image/video assets load.
 */
export default function PageTransition({ children, variant = "default" }) {
  const entry = IMPACT_FRAMES[variant];
  const lines = IMPACT_LINES[variant];
  const bg = entry ? entry.bg : ROUTE_THEMES.menu.bg;
  const [showImpact, setShowImpact] = useState(false);

  // Only navigate (astro:after-swap), never cold boot. useLayoutEffect so the
  // overlay is committed before the browser paints the destination page.
  useLayoutEffect(() => {
    if (pendingImpact && entry && !prefersReducedMotion()) {
      pendingImpact = false;
      // Intentional pre-paint flush so the impact overlay covers the first
      // frame of the freshly swapped-in page.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShowImpact(true);
    }
  }, [entry]);

  useEffect(() => {
    if (!showImpact) return undefined;
    const t = setTimeout(() => setShowImpact(false), IMPACT_MS + 40);
    return () => clearTimeout(t);
  }, [showImpact]);

  const rootStyle = entry
    ? {
        "--pt-origin": entry.origin,
        "--pt-ink": entry.palette.ink,
        "--pt-paper": entry.palette.paper,
        "--pt-accent": entry.palette.accent,
        "--pt-accent2": entry.palette.accent2,
        background: bg,
      }
    : { background: bg };

  return (
    <div
      className={`pt-root${showImpact ? " is-impacting" : ""}`}
      style={rootStyle}
    >
      {showImpact && entry && lines && (
        <div className="pt-impact" aria-hidden="true">
          <div className="pt-cut pt-cut-1">
            <ImpactLines tone="negative" lines={lines.negative} />
          </div>
          <div className="pt-cut pt-cut-2">
            <ImpactLines tone="onebit" lines={lines.onebit} />
          </div>
          <div className="pt-cut pt-cut-3">
            <ImpactLines tone="afterimage" lines={lines.afterimage} />
          </div>
        </div>
      )}
      {children}
    </div>
  );
}
