import { Suspense, lazy } from "react";
import PageTransition from "../components/PageTransition";
import { ROUTE_THEMES } from "../data/themes";

/**
 * Route shell for every Astro page: wraps the destination view in the
 * Persona 3 Reload 3-cut impact transition and keeps the same lazy-chunk
 * loading (with Suspense fallback painting the route background) as the
 * old react-router SPA. All lazy views are declared at module scope.
 */
const MenuView = lazy(() => import("./MenuView"));
const AboutMe = lazy(() => import("./AboutMe"));
const ResumePage = lazy(() => import("./ResumePage"));
const GitHubPage = lazy(() => import("./GitHubPage"));
const Socials = lazy(() => import("./Socials"));
const SideProjPage = lazy(() => import("./SideProjPage"));

const VIEW_COMPONENTS = {
  menu: MenuView,
  about: AboutMe,
  resume: ResumePage,
  github: GitHubPage,
  socials: Socials,
  sideproj: SideProjPage,
};

const MENU_BG = ROUTE_THEMES.menu.bg;

function RouteFallback() {
  return <div id="menu-screen" style={{ background: MENU_BG }} />;
}

export default function RouteView({ variant = "menu" }) {
  const View = VIEW_COMPONENTS[variant] ?? MenuView;

  return (
    <PageTransition variant={variant}>
      <Suspense fallback={<RouteFallback />}>
        <View />
      </Suspense>
    </PageTransition>
  );
}
