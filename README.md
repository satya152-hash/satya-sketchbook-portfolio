# Satya Santosh — 3D Sketchbook Portfolio

An interactive, hand-drawn **3D sketchbook portfolio** built with React, Three.js, React Three Fiber, GSAP, and Vite. Every room starts as a pencil-on-paper sketch and reveals coloured-pencil artwork as you explore.

> **Note on character artwork:** Until Satya Santosh's pencil-art portrait is provided, the portfolio uses a clean, anonymous sketchbook mascot placeholder. Run `python3 scripts/apply_avatar.py <your-pencil-art.png>` to drop your real portrait into all 9 corridor frames, the entrance window, the About cloud, and the social share preview (`og-image.webp`).

## Rooms & Experience

- **Introduction (Entrance & Infinite Corridor)** — Hand-drawn entrance doors, animated character, `SATYA` scribble typography, interactive corridor frames, and welcome guide.
- **About & Learning Journey (`about`)** — Infinite paper-airplane sky flight featuring Satya's intro cloud, **Focus / Learn / Goals** cards, **RGM College** & **JNTUA** floating 3D islands, and 10 interactive skill/focus balloons.
- **Skills Lab (`studio`)** — Rotating 3D tower of hand-drawn TVs (6 projects), desktop monitors (verified skills & learning areas), and phones (verified links & repos).
- **Project Gallery (`gallery`)** — Clothesline balcony displaying all 6 projects (**BitForBite**, **Eren AI**, **SpendWise**, **SmartBuyer**, **RaBoard**, **Loci AI**) with sketch + coloured-pencil card fronts, flip animations, verified tech logos, and live/GitHub buttons.
- **Contact Studio (`contact`)** — Ocean pier with floating barrels for verified links (`GitHub`, `BitForBite`) and email contact (`mailto:`).
- **Accessible Fallback Navigation (`Guide` button)** — Always-available notebook drawer with direct room jumps, keyboard/mouse/touch instructions, full readable project cards, education, skills, and contact info.

## Local Setup

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

### Production Build

```bash
npm run build
npm run preview
```

`npm run build` outputs to `dist/` and copies `dist/index.html` to `dist/404.html` so deep links (`/about`, `/gallery`, `/studio`, `/contact`) work on static hosts.

## Personalizing & Swapping Your Character Art

All portfolio content lives in one file: `src/config/portfolio.js` (plus `src/components/canvas/rooms/Studio/contentData.js` for the rotating Skills Lab screens).

To replace the placeholder mascot with your own full-body pencil-art illustration:

```bash
python3 scripts/apply_avatar.py path/to/your-pencil-art.png
```

Pass `--update-favicon` if you also want `public/favico.png` updated with a circular cropped badge.

## Deploy to GitHub & Vercel / Netlify

1. Create a new GitHub repository (e.g. `satya-sketchbook-portfolio`).
2. Push this project:

```bash
git remote set-url origin https://github.com/satya152-hash/satya-sketchbook-portfolio.git
git branch -M main
git push -u origin main
```

3. Deploy on **Vercel** or **Netlify**:
   - Import your GitHub repository.
   - Build command: `npm run build`
   - Output directory: `dist`

## Credits & License

- 3D engine and original sketchbook artwork by **ITom** ([portfolio-itom](https://github.com/ITomPoland/portfolio-itom), MIT License). Please keep this attribution.
- Template guide shared by **@sl.devspace** (`github.com/lohithadamisetti123/Lohitha-sketchbook`).
- Personalized portfolio content and illustrations for **Satya Santosh**.
