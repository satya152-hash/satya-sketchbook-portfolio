<div align="center">

  <h1>Satya Santosh — 3D Sketchbook Portfolio</h1>
  <p><strong>An interactive, hand-drawn 3D sketchbook portfolio built with React, Three.js, React Three Fiber, GSAP, and Vite.</strong></p>

  <p>
    <img src="https://img.shields.io/badge/React-19.2-0f172a?style=flat-square&logo=react&logoColor=61dafb" alt="React 19.2" />
    <img src="https://img.shields.io/badge/Three.js-0.182-0f172a?style=flat-square&logo=threedotjs&logoColor=white" alt="Three.js" />
    <img src="https://img.shields.io/badge/React_Three_Fiber-9.4-0f172a?style=flat-square&logo=threedotjs&logoColor=white" alt="React Three Fiber" />
    <img src="https://img.shields.io/badge/GSAP-3.14-0f172a?style=flat-square&logo=greensock&logoColor=88ce02" alt="GSAP" />
    <img src="https://img.shields.io/badge/Vite-7.2-0f172a?style=flat-square&logo=vite&logoColor=a78bfa" alt="Vite 7.2" />
  </p>

  <p>
    <a href="#rooms--experience">Rooms</a> ·
    <a href="#tech-stack">Tech Stack</a> ·
    <a href="#local-setup">Local Setup</a> ·
    <a href="#deployment">Deployment</a> ·
    <a href="#credits--license">Credits &amp; License</a>
  </p>

</div>

---

## Overview

Every room in this portfolio begins as a black-and-white pencil-on-paper sketch and reveals coloured-pencil artwork as you explore. Visitors can walk through the 3D space or jump straight to any section using the accessible **Guide** drawer.

---

## Rooms & Experience

- **Entrance & Infinite Corridor** — Hand-drawn entrance doors, animated sketchbook avatar, `SATYA` scribble typography, interactive corridor frames, and welcome guide.
- **About & Learning Journey (`about`)** — Paper-airplane sky flight featuring Satya's intro cloud, **Focus / Learn / Goals** cards, **RGM College** & **JNTUA** floating 3D islands, and 10 interactive skill/focus balloons.
- **Skills Lab (`studio`)** — Rotating 3D tower of hand-drawn TVs (project concepts plus verified builds **BitForBite** and **SpendWise**), desktop monitors (verified skills & learning areas), and phones (verified links & repos).
- **Project Gallery (`gallery`)** — Clothesline balcony displaying **4 main project cards** (**Eren AI**, **SmartBuyer**, **RaBoard**, **Loci AI**). Unverified tech stacks, links, and screenshots are intentionally kept blank until verified from source code.
- **Contact Studio (`contact`)** — Ocean pier with floating barrels for verified links (`GitHub`, `BitForBite`) and email contact (`mailto:`).
- **Accessible Fallback Navigation (`Guide` button)** — Always-available notebook drawer with direct room jumps, keyboard/mouse/touch instructions, full readable project cards, education, skills, and contact info.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **UI & Routing** | React 19, React Router DOM 7 |
| **3D Engine** | Three.js, React Three Fiber, `@react-three/drei`, `@react-three/postprocessing` |
| **Animation & Typography** | GSAP (`@gsap/react`), Vara |
| **Styling & Build** | Sass, Vite 7, ESLint |
| **Hosting Config** | Netlify (`netlify.toml` with security & cache headers) |

---

## Local Setup

### Prerequisites
- [Node.js](https://nodejs.org/) 22+
- npm 9+

### Install & Run

```bash
git clone https://github.com/satya152-hash/satya-sketchbook-portfolio.git
cd satya-sketchbook-portfolio
npm install
npm run dev
```

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build production bundle and run `scripts/postbuild.js` |
| `npm run lint` | Run ESLint across the repository |
| `npm run preview` | Preview the production build locally |

---

## Project Structure

```text
satya-sketchbook-portfolio/
├── .github/                  # Issue templates, PR template & Dependabot config
├── public/textures/          # Sketch & painted WebP textures per room
├── scripts/                  # Post-build processing script
├── src/
│   ├── components/           # 3D scenes, rooms, corridor & accessible UI overlays
│   ├── config/portfolio.js   # Profile, links, projects, journey & skill balloons
│   ├── context/              # Application state context
│   ├── hooks/                # Custom hooks (including document meta per room)
│   ├── styles/               # SCSS & CSS styling
│   └── utils/                # Helper utilities
├── netlify.toml              # Netlify build, SPA redirect & cache headers
├── package.json
└── vite.config.js
```

---

## Deployment

This repository includes a ready-to-use `netlify.toml` configured for Node 22:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Security headers:** `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`
- **Caching:** Immutable caching for `/fonts/*` and 7-day caching for `/textures/*` and `/sounds/*`

---

## Customization Notes

See [PERSONALIZE.md](PERSONALIZE.md) and [GUIDE.md](GUIDE.md) for the asset and configuration map used when adapting rooms, cards, and textures.

---

## Credits & License

- 3D engine and original sketchbook artwork by **ITom** ([portfolio-itom](https://github.com/ITomPoland/portfolio-itom)), used under the MIT License. Please retain this attribution.
- Template guide shared by **@sl.devspace** ([Lohitha-sketchbook](https://github.com/lohithadamisetti123/Lohitha-sketchbook)).
- Personalized portfolio content, modifications, and illustrations for **Satya Santosh**. See [LICENSE](LICENSE) for full details.
