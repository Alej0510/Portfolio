/**
 * Shared route palettes for the abstract P3R-inspired visuals.
 * Used by the animated background engine and the 3-cut impact transition so
 * each route keeps one consistent color identity.
 */
export const ROUTE_THEMES = {
  // Main menu: white glow top-left → vivid cyan → deep royal blue (P3R title screen).
  menu: {
    bg: "#0a2fb6",
    origin: "64% 40%",
    palette: {
      ink: "#07123a",
      paper: "#ffffff",
      accent: "#d9fbff",
      accent2: "#2cc6f7",
      deep: "#0a46cc",
      hot: "#e4002b",
    },
  },
  // About: flat vivid cyan with navy, white and crimson accents (P3R Status screen).
  about: {
    bg: "#00aae1",
    origin: "68% 6%",
    palette: {
      ink: "#121a38",
      paper: "#ffffff",
      accent: "#e6fcff",
      accent2: "#e4002b",
      deep: "#0a86bd",
      hot: "#ff5a6e",
    },
  },
  resume: {
    bg: "#1b1e23",
    origin: "66% 72%",
    palette: {
      ink: "#0b0d10",
      paper: "#ffffff",
      accent: "#ff3b52",
      accent2: "#e01e37",
      deep: "#14171c",
      hot: "#ff8a97",
    },
  },
  github: {
    bg: "#220613",
    origin: "65% 4%",
    palette: {
      ink: "#12030a",
      paper: "#fff3f8",
      accent: "#ff4f8b",
      accent2: "#ff2a6d",
      deep: "#5c0b2e",
      hot: "#ffd0e0",
    },
  },
  sideproj: {
    bg: "#18121c",
    origin: "65% 4%",
    palette: {
      ink: "#0c0810",
      paper: "#fff9e8",
      accent: "#e6c84f",
      accent2: "#d92136",
      deep: "#2b1f3a",
      hot: "#ffdf8a",
    },
  },
  socials: {
    bg: "#1d1c0c",
    origin: "68% 62%",
    palette: {
      ink: "#0b0b05",
      paper: "#fffde6",
      accent: "#e6df38",
      accent2: "#c81d25",
      deep: "#3a3710",
      hot: "#f7f3a0",
    },
  },
};
