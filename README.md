<div align="center">

# PERSONA 3 RELOAD PORTFOLIO

Interactive developer portfolio template inspired by *Persona 3 Reload* — React 19, character-free CSS/SVG/Canvas animated route backgrounds, and a route-reactive S.E.E.S. Walkman HUD.

<p>
  <img src="https://img.shields.io/badge/React-19-0b1021?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-8-0b1021?style=flat-square&logo=vite&logoColor=646CFF" alt="Vite 8" />
  <img src="https://img.shields.io/badge/Backgrounds-CSS_%7C_SVG_%7C_Canvas-0b1021?style=flat-square&logo=css3&logoColor=7dd3fc" alt="Animated backgrounds" />
  <img src="https://img.shields.io/badge/License-MIT-0b1021?style=flat-square" alt="MIT License" />
</p>

</div>

---

## Highlights

- **5 Interactive Screens** — `About Me`, `Resume`, `GitHub` (live REST API stats), `Projects` (filterable Quest Board), and `Socials`.
- **Animated Route Backgrounds** — Character-free CSS/SVG/Canvas palettes per route with GPU-composited abstract 3-cut page transitions and zero heavy video downloads.
- **S.E.E.S. Walkman HUD** — Floating audio player with OLED equalizer, playlist drawer, and route-reactive themes.
- **Keyboard & Mouse** — `↑↓` select, `←→` switch tabs/filters, `Enter` inspect, `Esc` back.

---

## Customize Your Info

All personal portfolio content lives in [`src/data/profile.js`](src/data/profile.js), which currently uses placeholder *Makoto Yuki* data.

You have two ways to add your own details:

1. **Edit directly:** Update `DEFAULT_PROFILE` in `src/data/profile.js`.
2. **Keep personal info out of Git:** Create `src/data/profile.local.js` (already gitignored) exporting your overrides — it is automatically deep-merged over `DEFAULT_PROFILE`.

Optional background music can be placed at `src/assets/audio/bgm-theme.mp3` (gitignored) and configured in `src/data/playlist.js`.

---

## Run Locally

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
npm install
npm run dev
```

To run strictly with placeholder data (ignoring `src/data/profile.local.js`):

```bash
npm run dev:dummy
```

---

## License & Credits

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

- Original template & implementation © 2026 **Rohit Poul** (MIT License).
- *Persona 3 Reload* assets © ATLUS / SEGA.
