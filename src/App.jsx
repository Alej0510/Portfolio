import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { PLAYLIST } from "./data/playlist";
import { ROUTE_THEMES } from "./data/themes";
import profile from "./data/profile";
import AbstractBackground from "./components/BgVideo";
import P3Menu from "./components/P3Menu";
import PageTransition from "./components/PageTransition";
import MusicPlayer from "./components/MusicPlayer";
import { useClickSound } from "./hooks/useClickSound";
import "./styles/App.css";

const loadAbout = () => import("./pages/AboutMe");
const loadResume = () => import("./pages/ResumePage");
const loadGitHub = () => import("./pages/GitHubPage");
const loadSocials = () => import("./components/Socials");
const loadSideProj = () => import("./pages/SideProjPage");

const AboutMe = lazy(loadAbout);
const ResumePage = lazy(loadResume);
const GitHubPage = lazy(loadGitHub);
const Socials = lazy(loadSocials);
const SideProjPage = lazy(loadSideProj);

const prefetchedChunks = new Set();
const ROUTE_PREFETCH = {
  about: loadAbout,
  resume: loadResume,
  github: loadGitHub,
  socials: loadSocials,
  sideproj: loadSideProj,
};

function prefetchRoute(page) {
  const load = ROUTE_PREFETCH[page];
  if (!load || prefetchedChunks.has(page)) return;
  prefetchedChunks.add(page);
  load().catch(() => {});
}

const MENU_BG = ROUTE_THEMES.menu.bg;

function MenuScreen() {
  const navigate = useNavigate();

  return (
    <div id="menu-screen" style={{ background: MENU_BG }}>
      <AbstractBackground variant="menu" />
      <P3Menu
        onNavigate={(page) => navigate(`/${page}`)}
        onPrefetch={prefetchRoute}
      />
    </div>
  );
}

function RouteFallback() {
  return <div id="menu-screen" style={{ background: MENU_BG }} />;
}

function AppRoutes() {
  const location = useLocation();
  const variant =
    location.pathname === "/"
      ? "menu"
      : location.pathname.slice(1);

  return (
    <PageTransition key={location.pathname} variant={variant}>
      <Suspense fallback={<RouteFallback />}>
        <Routes location={location}>
          <Route path="/" element={<MenuScreen />} />
          <Route path="/about" element={<AboutMe />} />
          <Route path="/resume" element={<ResumePage />} />
          <Route path="/github" element={<GitHubPage />} />
          <Route path="/socials" element={<Socials />} />
          <Route path="/sideproj" element={<SideProjPage />} />
        </Routes>
      </Suspense>
    </PageTransition>
  );
}

export default function App() {
  useClickSound();

  useEffect(() => {
    if (profile?.seo?.title) document.title = profile.seo.title;
  }, []);

  // Prevent accidental double/triple-click text & image highlighting while keeping click-drag copy intact
  useEffect(() => {
    const preventDblClickSelect = (e) => {
      if (e.detail > 1) e.preventDefault();
    };
    document.addEventListener("mousedown", preventDblClickSelect);
    return () => document.removeEventListener("mousedown", preventDblClickSelect);
  }, []);

  return (
    <>
      <main style={{ width: "100%", height: "100%" }}>
        <AppRoutes />
      </main>
      <div className="p3-atlus-credit" aria-label="Asset attribution">
        Persona 3 Reload assets © ATLUS / SEGA
      </div>
      <MusicPlayer tracks={PLAYLIST} autoPlay={true} initialVolume={0.4} />
    </>
  );
}
