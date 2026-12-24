import AbstractBackground from "../components/BgVideo";
import P3Menu from "../components/P3Menu";
import { ROUTE_THEMES } from "../data/themes";

/** Main menu screen — moved verbatim from the old App.jsx MenuScreen. */
export default function MenuView() {
  return (
    <div id="menu-screen" style={{ background: ROUTE_THEMES.menu.bg }}>
      <AbstractBackground variant="menu" />
      <P3Menu />
    </div>
  );
}
