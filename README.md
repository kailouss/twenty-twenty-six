# Space Bean — 24s Infinite Rocket Animation

A fast, crisp flat-vector SVG web animation built with **Svelte 5**, **Vite**, **TypeScript**, and **GSAP 3**.

## What It Does
A cute flat-vector bean astronaut walks horizontally from left to right toward a retro rocket ship, boards through the sliding hatch, blasts off, pitches horizontally into deep space past parallax stars, ringed planets, a cratered moon, and a waving alien bean cameo, then warps off-screen and loops seamlessly every **24.0 seconds** forever.

## Tech Stack
- **Svelte 5 + Vite + TypeScript** — Zero virtual-DOM overhead, fast HMR, tiny production bundle.
- **GSAP 3** — Deterministic 24.0-second master timeline (`repeat: -1`) with full scrub, pause, restart, and speed controls (`0.5x`, `1x`, `2x`).
- **Modular Inline SVG** — Resolution-independent flat 2D vector graphics.

## Run Locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run check
npm run build
```
