<div align="center">

# PORTFOLIO

Interactive developer portfolio for **Alejandro Cardona Monsalve** inspired by *Persona 3 Reload* — built with **Astro 7** (static output) and **React 19** islands, featuring CSS/SVG/Canvas animated route backgrounds and a persistent, route-reactive Walkman HUD.

<p>
  <img src="https://img.shields.io/badge/Astro-7-0b1021?style=flat-square&logo=astro&logoColor=ff5d01" alt="Astro 7" />
  <img src="https://img.shields.io/badge/React-19_islands-0b1021?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19 islands" />
  <img src="https://img.shields.io/badge/Backgrounds-CSS_%7C_SVG_%7C_Canvas-0b1021?style=flat-square&logo=css3&logoColor=7dd3fc" alt="Animated backgrounds" />
  <img src="https://img.shields.io/badge/License-MIT-0b1021?style=flat-square" alt="MIT License" />
</p>

</div>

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

## License & Credits

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

- Customized portfolio for **Alejandro Cardona Monsalve**.
- Original template & implementation © 2026 **Rohit Poul** (MIT License).
- *Persona 3 Reload* assets © ATLUS / SEGA.
