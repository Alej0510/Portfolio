import { memo, useEffect, useRef, useSyncExternalStore } from "react";
import { createBackgroundScene } from "./backgroundScenes";
import "./AbstractBackground.css";

function MenuLayers() {
  return (
    <div className="ab-fx ab-fx--menu">
      <div className="ab-menu-halo" />
      <div className="ab-menu-caustics ab-menu-caustics--a" />
      <div className="ab-menu-caustics ab-menu-caustics--b" />
      <div className="ab-menu-caustics ab-menu-caustics--c" />
      <svg
        className="ab-menu-net"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <g fill="none" strokeLinecap="round">
          <path
            d="M110 650 C 250 520, 330 700, 470 590 S 720 470, 850 610 S 1120 720, 1340 540"
            className="ab-net-line ab-net-line--a"
          />
          <path
            d="M70 430 C 260 340, 400 470, 560 360 S 860 230, 1020 380 S 1280 470, 1430 300"
            className="ab-net-line ab-net-line--b"
          />
          <path
            d="M170 810 C 360 700, 520 840, 700 720 S 1000 620, 1180 760 S 1370 780, 1470 650"
            className="ab-net-line ab-net-line--c"
          />
          <path
            d="M420 20 C 520 160, 680 80, 800 200 S 1020 320, 1160 180 S 1320 60, 1460 160"
            className="ab-net-line ab-net-line--a"
          />
          <path
            d="M600 500 C 690 430, 780 540, 860 470 S 1010 380, 1110 500"
            className="ab-net-line ab-net-line--b"
          />
        </g>
      </svg>
      <div className="ab-menu-beam" />
      <div className="ab-menu-slash ab-menu-slash--1" />
      <div className="ab-menu-slash ab-menu-slash--2" />
      <div className="ab-menu-slash ab-menu-slash--3" />
      <div className="ab-menu-slash ab-menu-slash--4" />
      <div className="ab-menu-slash ab-menu-slash--5" />
    </div>
  );
}

function AboutLayers() {
  return (
    <div className="ab-fx ab-fx--about">
      <div className="ab-about-grid" />
      <div className="ab-about-grid-sheen" />
      <div className="ab-about-panel ab-about-panel--1" />
      <div className="ab-about-panel ab-about-panel--2" />
      <div className="ab-about-panel ab-about-panel--3" />
      <div className="ab-about-panel ab-about-panel--4" />
      <div className="ab-about-redbar ab-about-redbar--1" />
      <div className="ab-about-redbar ab-about-redbar--2" />
      <div className="ab-about-rings ab-about-rings--1" />
      <div className="ab-about-rings ab-about-rings--2" />
      <div className="ab-about-rings ab-about-rings--3" />
      <div className="ab-about-rings ab-about-rings--4" />
      <div className="ab-about-diamond ab-about-diamond--1" />
      <div className="ab-about-diamond ab-about-diamond--2" />
      <div className="ab-about-slash" />
    </div>
  );
}

function ResumeLayers() {
  return (
    <div className="ab-fx ab-fx--resume">
      <div className="ab-resume-halftone" />
      <div className="ab-resume-halftone ab-resume-halftone--red" />
      <div className="ab-resume-slab ab-resume-slab--1" />
      <div className="ab-resume-slab ab-resume-slab--2" />
      <div className="ab-resume-slash ab-resume-slash--1" />
      <div className="ab-resume-slash ab-resume-slash--2" />
      <div className="ab-resume-slash ab-resume-slash--3" />
      <div className="ab-resume-slash ab-resume-slash--4" />
      <div className="ab-resume-slash ab-resume-slash--5" />
      <div className="ab-resume-slash ab-resume-slash--6" />
      <div className="ab-resume-shard ab-resume-shard--1" />
      <div className="ab-resume-shard ab-resume-shard--2" />
      <div className="ab-resume-shard ab-resume-shard--3" />
      <div className="ab-resume-scan" />
    </div>
  );
}

function GitHubLayers() {
  return (
    <div className="ab-fx ab-fx--github">
      <div className="ab-gh-glow" />
      <div className="ab-gh-ripple ab-gh-ripple--1" />
      <div className="ab-gh-ripple ab-gh-ripple--2" />
      <div className="ab-gh-ripple ab-gh-ripple--3" />
      <div className="ab-gh-halo ab-gh-halo--1" />
      <div className="ab-gh-halo ab-gh-halo--2" />
      <div className="ab-gh-halo ab-gh-halo--3" />
      <div className="ab-gh-halo ab-gh-halo--4" />
      <div className="ab-gh-streak ab-gh-streak--1" />
      <div className="ab-gh-streak ab-gh-streak--2" />
      <div className="ab-gh-streak ab-gh-streak--3" />
      <div className="ab-gh-streak ab-gh-streak--4" />
      <div className="ab-gh-slash ab-gh-slash--1" />
      <div className="ab-gh-slash ab-gh-slash--2" />
    </div>
  );
}

function ProjectsLayers() {
  return (
    <div className="ab-fx ab-fx--proj">
      <svg
        className="ab-proj-ribbons"
        viewBox="0 0 1600 900"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="abProjGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#e6c84f" stopOpacity="0" />
            <stop offset="0.35" stopColor="#e6c84f" stopOpacity="0.65" />
            <stop offset="0.68" stopColor="#ffdf8a" stopOpacity="0.85" />
            <stop offset="1" stopColor="#e6c84f" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="abProjCrimson" x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0" stopColor="#d92136" stopOpacity="0" />
            <stop offset="0.4" stopColor="#d92136" stopOpacity="0.75" />
            <stop offset="0.72" stopColor="#ff6d7d" stopOpacity="0.55" />
            <stop offset="1" stopColor="#d92136" stopOpacity="0" />
          </linearGradient>
        </defs>
        <g className="ab-proj-ribbon-group ab-proj-ribbon-group--a" fill="none">
          <path
            d="M-80 610 C 260 370, 460 780, 830 540 S 1310 250, 1700 470"
            stroke="url(#abProjGold)"
            strokeWidth="34"
            opacity="0.12"
          />
          <path
            d="M-80 610 C 260 370, 460 780, 830 540 S 1310 250, 1700 470"
            stroke="url(#abProjGold)"
            strokeWidth="2.6"
            opacity="0.82"
          />
          <path
            d="M-80 575 C 260 335, 460 745, 830 505 S 1310 215, 1700 435"
            stroke="url(#abProjGold)"
            strokeWidth="1.2"
            opacity="0.45"
          />
        </g>
        <g className="ab-proj-ribbon-group ab-proj-ribbon-group--b" fill="none">
          <path
            d="M-120 250 L 270 70 L 610 260 L 980 60 L 1320 280 L 1720 110"
            stroke="url(#abProjCrimson)"
            strokeWidth="20"
            opacity="0.14"
            strokeLinejoin="miter"
          />
          <path
            d="M-120 250 L 270 70 L 610 260 L 980 60 L 1320 280 L 1720 110"
            stroke="url(#abProjCrimson)"
            strokeWidth="2"
            opacity="0.72"
            strokeLinejoin="miter"
          />
        </g>
        <g className="ab-proj-ribbon-group ab-proj-ribbon-group--c" fill="none">
          <path
            d="M-100 770 L 240 690 L 520 830 L 880 720 L 1220 850 L 1700 740"
            stroke="url(#abProjGold)"
            strokeWidth="12"
            opacity="0.16"
          />
          <path
            d="M-100 770 L 240 690 L 520 830 L 880 720 L 1220 850 L 1700 740"
            stroke="url(#abProjGold)"
            strokeWidth="1.4"
            opacity="0.55"
          />
        </g>
      </svg>
      <div className="ab-proj-frame ab-proj-frame--tl" />
      <div className="ab-proj-frame ab-proj-frame--tr" />
      <div className="ab-proj-frame ab-proj-frame--bl" />
      <div className="ab-proj-frame ab-proj-frame--br" />
      <div className="ab-proj-frame-line ab-proj-frame-line--top" />
      <div className="ab-proj-frame-line ab-proj-frame-line--bottom" />
      <div className="ab-proj-slash ab-proj-slash--gold" />
      <div className="ab-proj-slash ab-proj-slash--red" />
      <div className="ab-proj-diamond ab-proj-diamond--1" />
      <div className="ab-proj-diamond ab-proj-diamond--2" />
      <div className="ab-proj-diamond ab-proj-diamond--3" />
    </div>
  );
}

function SocialsLayers() {
  return (
    <div className="ab-fx ab-fx--socials">
      <div className="ab-soc-glow" />
      <div className="ab-soc-burst ab-soc-burst--yellow" />
      <div className="ab-soc-burst ab-soc-burst--red" />
      <div className="ab-soc-speedlines ab-soc-speedlines--a" />
      <div className="ab-soc-speedlines ab-soc-speedlines--b" />
      <div className="ab-soc-ring ab-soc-ring--1" />
      <div className="ab-soc-ring ab-soc-ring--2" />
      <div className="ab-soc-ring ab-soc-ring--3" />
      <div className="ab-soc-ring ab-soc-ring--4" />
      <div className="ab-soc-slash ab-soc-slash--yellow" />
      <div className="ab-soc-slash ab-soc-slash--red" />
      <div className="ab-soc-slash ab-soc-slash--thin" />
    </div>
  );
}

const LAYERS = {
  menu: MenuLayers,
  about: AboutLayers,
  resume: ResumeLayers,
  github: GitHubLayers,
  sideproj: ProjectsLayers,
  socials: SocialsLayers,
};

/**
 * Character-free, zero-download animated route background.
 * CSS + SVG geometry handle the crisp, GPU-composited structural layers while a
 * lightweight Canvas adds ambient particles (bubbles, motes, shards, triangles,
 * sparks, speed motes). Canvas work pauses on tab hide and reduced motion.
 */
const AbstractBackground = memo(function AbstractBackground({ variant = "menu" }) {
  const resolved = LAYERS[variant] ? variant : "menu";
  const Layers = LAYERS[resolved];
  const canvasRef = useRef(null);
  // Hydration-safe visibility: server snapshot is always "visible", so the
  // first client render matches the prerendered HTML even in hidden tabs.
  const paused = useSyncExternalStore(
    (cb) => {
      document.addEventListener("visibilitychange", cb);
      return () => document.removeEventListener("visibilitychange", cb);
    },
    () => document.hidden,
    () => false,
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return undefined;

    const scene = createBackgroundScene(resolved);
    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let running = false;
    let lastTime = 0;
    let elapsed = 2.2;

    const drawFrame = (time) => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      scene.draw(ctx, width, height, time);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const nextW = Math.max(1, Math.round(rect.width));
      const nextH = Math.max(1, Math.round(rect.height));
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      if (nextW === width && nextH === height && nextDpr === dpr) return;
      width = nextW;
      height = nextH;
      dpr = nextDpr;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!running) drawFrame(elapsed);
    };

    const frame = (now) => {
      rafId = 0;
      if (!running) return;
      if (document.hidden) {
        running = false;
        return;
      }
      const dt = Math.min(Math.max((now - lastTime) / 1000, 0), 0.05);
      lastTime = now;
      elapsed += dt;
      scene.update(dt);
      drawFrame(elapsed);
      rafId = requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const start = () => {
      if (running || document.hidden || reduceQuery.matches) return;
      running = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(frame);
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    const onReduceChange = () => {
      if (reduceQuery.matches) {
        stop();
        drawFrame(2.4);
      } else {
        start();
      }
    };

    resize();
    drawFrame(elapsed);
    start();

    let resizeObserver = null;
    document.addEventListener("visibilitychange", onVisibility);
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener("resize", resize);
    }
    if (typeof reduceQuery.addEventListener === "function") {
      reduceQuery.addEventListener("change", onReduceChange);
    } else if (typeof reduceQuery.addListener === "function") {
      reduceQuery.addListener(onReduceChange);
    }

    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
      if (resizeObserver) resizeObserver.disconnect();
      else window.removeEventListener("resize", resize);
      if (typeof reduceQuery.removeEventListener === "function") {
        reduceQuery.removeEventListener("change", onReduceChange);
      } else if (typeof reduceQuery.removeListener === "function") {
        reduceQuery.removeListener(onReduceChange);
      }
    };
  }, [resolved]);

  return (
    <div
      className={`ab-bg ab-bg--${resolved}${paused ? " is-paused" : ""}`}
      aria-hidden="true"
    >
      <div className="ab-base" />
      <Layers />
      <canvas ref={canvasRef} className="ab-canvas" />
      <div className="ab-vignette" />
    </div>
  );
});

export { AbstractBackground };
export default AbstractBackground;
