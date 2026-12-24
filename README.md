<div align="center">

# AD PORTFOLIO

Interactive developer portfolio for **Alejandro Cardona Monsalve** inspired by *Persona 3 Reload* — built with **Astro 7** (static output) and **React 19** islands, featuring character-free CSS/SVG/Canvas animated route backgrounds and a persistent, route-reactive S.E.E.S. Walkman HUD.

<p>
  <img src="https://img.shields.io/badge/Astro-7-0b1021?style=flat-square&logo=astro&logoColor=ff5d01" alt="Astro 7" />
  <img src="https://img.shields.io/badge/React-19_islands-0b1021?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19 islands" />
  <img src="https://img.shields.io/badge/Backgrounds-CSS_%7C_SVG_%7C_Canvas-0b1021?style=flat-square&logo=css3&logoColor=7dd3fc" alt="Animated backgrounds" />
  <img src="https://img.shields.io/badge/License-MIT-0b1021?style=flat-square" alt="MIT License" />
</p>

</div>

---

## Highlights

- **6 Static Routes** — `/` (Main Menu), `/about` (`About Me`), `/resume` (`Resume` with downloadable `Curriculum.pdf`), `/github` (`GitHub` with live REST API stats and 10-minute session caching), `/sideproj` (`Projects` filterable Quest Board), and `/socials` (`Socials`).
- **Astro Static Build + React 19 Islands** — Pages are prerendered to `dist/` with link prefetching and Astro's `<ClientRouter />` View Transitions for SPA-smooth navigation.
- **Persistent Shell & Audio** — The floating S.E.E.S. Walkman HUD (`MusicPlayer`) and global UI click SFX (`GlobalEffects`) persist across route changes without interrupting playback.
- **Animated Route Backgrounds** — Character-free CSS/SVG/Canvas palettes per route with GPU-composited 3-cut abstract impact transitions (respecting `prefers-reduced-motion`).
- **Keyboard & Mouse** — `↑↓` select, `←→` switch tabs/filters, `Enter` inspect, `Esc` back.

---

## Project Structure

```text
public/
  Curriculum.pdf          # Downloadable resume served on /resume
  favicon.svg
  _headers                # Cache headers for static hosting
src/
  assets/                 # Local woff2 fonts, audio (BGM/SFX), and images
  components/             # Shared HUD, backgrounds, transitions, and global effects
  data/                   # profile.js, playlist.js, themes.js, impacts.js
  hooks/                  # useClickSound (Web Audio click SFX)
  layouts/Layout.astro    # Shared HTML shell, <ClientRouter />, persistent player
  lib/                    # Navigation and path helpers
  pages/                  # Astro route entrypoints (index, about, resume, github, sideproj, socials)
  services/               # GitHub REST API service with sessionStorage caching
  styles/                 # Global styles, font declarations, and design tokens
  views/                  # React 19 view components mounted inside Astro pages
```

---

## Customize Your Info

All portfolio content lives in [`src/data/profile.js`](src/data/profile.js) under `DEFAULT_PROFILE` (currently populated with Alejandro Cardona Monsalve's details).

You have two ways to customize it:

1. **Edit directly:** Update `DEFAULT_PROFILE` in `src/data/profile.js`.
2. **Keep overrides out of Git:** Create `src/data/profile.local.js` (gitignored) exporting your overrides — it is automatically deep-merged over `DEFAULT_PROFILE`.

Background music is loaded from `src/assets/audio/bgm-theme.mp3` (if present) and configured in [`src/data/playlist.js`](src/data/playlist.js).

---

## Scripts & Local Development

Requires **pnpm**.

```bash
git clone https://github.com/Alej0510/Portfolio.git
cd Portfolio
pnpm install
pnpm run dev
```

Available scripts (from `package.json`):

| Command | Description |
| --- | --- |
| `pnpm run dev` | Start the Astro dev server |
| `pnpm run dev:dummy` | Start Astro dev with `PUBLIC_USE_DUMMY=true` (ignores `src/data/profile.local.js` and uses `DEFAULT_PROFILE`). Uses Windows `cmd /c` syntax in `package.json`. |
| `pnpm run build` | Build the static site to `./dist` |
| `pnpm run preview` | Preview the production `./dist` build locally |
| `pnpm run lint` | Run ESLint across the project |
| `pnpm run deploy` | Builds `./dist` (via `predeploy`) and deploys it with `cf deploy ./dist` |

---

## License & Credits

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

- Customized portfolio for **Alejandro Cardona Monsalve**.
- Original template & implementation © 2026 **Rohit Poul** (MIT License).
- *Persona 3 Reload* assets © ATLUS / SEGA.
