# Shreyas M · Portfolio

Graphic designer, video editor and web developer. A scroll-driven, animated portfolio built with React, Three.js, GSAP and Lenis.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:5174
```

## Build

```bash
npm run build      # outputs to dist/ (index.html + work.html)
npm run preview    # serves the build on http://localhost:4173
```

## Where things live

- `src/data/content.js`: all text, links, work items, brands, skills, journey
- `src/components/`: one component per section (Hero, Experience, Work, Reel, Brands, Skills, ...)
- `src/three/`: the 3D scenes (frame wall, brand blast)
- `src/styles.css`: all styles
- `public/me/`: portrait photo and cut-out
- `public/resume/`: the downloadable résumé
- `work.html` + `src/work-main.jsx`: the separate "All work" page
