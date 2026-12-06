# SWS-SIGNATURE — The Guardian's Oath

An immersive, scroll-driven 3D cinematic portfolio for Suryo Wedo Susilo.

## Experience

The homepage is a single continuous 3D world. A samurai guardian stands inside a procedurally built night environment with a torii gate, distant mountain silhouettes, a red moon and floating embers. Scrolling moves the camera through the story chapters while the professional content remains readable HTML.

- index.html — cinematic portfolio, professional experience, selected projects, education and contact.
- cinematic.css — responsive visual system and accessible motion fallbacks.
- world.js — Three.js scene, GLB character loading, camera choreography and adaptive particle field.
- main.js — navigation, scroll chapter labels, progress and reveal behavior.
- cv/index.html — designed CV.
- cv/ats.html — text-first ATS CV.

## Technology

Static HTML, CSS and JavaScript with Three.js 0.160 and GLTFLoader loaded from jsDelivr through an import map. No build step, backend, API key or environment file is required. GitHub Pages can serve the repository root directly.

The 3D character is the Samurai Commander model from 3DAssets.dev (3.9k triangles), released under CC0 1.0. The scene includes a procedural geometric fallback if the model or WebGL cannot load. Rendering resolution and particle count are capped on mobile, and the page respects reduced-motion preferences.

The camera is driven by ordinary page scroll; there is no scroll-jacking. All portfolio copy and navigation remain normal semantic HTML.

## Local preview

Open index.html through a local static server (for example, npx serve .) so browser module imports work. No dependency installation is needed.

## Visual direction reference

The scroll-linked 3D camera concept was informed by the open-source Satori-web portfolio at https://github.com/NoesisNous/Satori-web (MIT licensed). This repository uses its own HTML, CSS and JavaScript implementation; no Satori source files are copied.

## Content integrity

Employment history, dates, education status, project descriptions and contact links are kept factual. The samurai is a visual metaphor for discipline and service, not a claim about the owner's identity or work history.
