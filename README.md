# Basant Mahato · Portfolio v2

A playful, interactive portfolio built with **React 19 + Vite**, **Tailwind CSS v4**, **Motion** (Framer Motion), **GSAP ScrollTrigger** and **Lenis** smooth scroll.

Meet **mini Basant** 🪂, a chibi pixel version of me at the bottom of the screen. Drag him up and let go: a parachute pops open and he sways down and lands. Throw him sideways, click to say hi, or focus him and press <kbd>Enter</kbd> to launch.

## Scripts

```bash
npm install
npm run dev      # start dev server
npm run build    # production build → dist/
npm run preview  # preview the build
npm run lint
npm run images   # convert any new PNGs in public/ to WebP
```

## Editing content

All text, links, jobs, projects and skills live in **`src/data/portfolio.js`**. Project screenshots go in `public/projects/` (run `npm run images` to optimise them).

## Structure

```
src/
  data/portfolio.js           content
  styles/globals.css          design tokens (colors, fonts), base styles
  lib/smoothScroll.js         Lenis + GSAP sync, scrollTo()
  components/mascot/          Bit: SVG body, parachute, physics/state machine
  components/ui/              cursor, magnetic, stickers, marquee, etc.
  sections/                   Hero, About, Process, Experience, Work, Skills, Contact, Footer
  pages/                      Home, Resume, NotFound
```

Any component can make mini Basant talk: `import { say } from './components/mascot/buddyBus'; say('hello!')`.

Animations respect `prefers-reduced-motion`.

## Deploy

Works out of the box on Vercel (`vercel.json`), Netlify (`_redirects`) or Docker (`Dockerfile`, Nginx SPA config).
