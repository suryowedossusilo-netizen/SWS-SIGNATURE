# AGENT.md — SWS-SIGNATURE

## Creative brief (user-owned)
The user wants the website fully transformed into a 3D cinematic portfolio, retaining The Guardian's Oath and the samurai as the main 3D protagonist. This is not a conventional dark editorial portfolio and not a static 3D hero illustration.

## Art direction
Build an immersive, scroll-driven 3D chronicle: a living night environment with dramatic camera choreography, layered depth, torii architecture, red moon, atmospheric haze, embers, cinematic light and deliberate typography. The samurai is a visual metaphor for discipline and service, not a biographical claim. Professional facts must remain clear and easy to scan.

## Story beats
Prologue / The Guardian → Chapter I The Oath (preparation) → Chapter II The Path (fiber/network/server connections) → Chapter III The Watch (troubleshooting and user support) → Field Record (actual employment) → Armoury (real projects) → Discipline (education and leadership) → Next Chapter (contact).

## 3D character
Use the CC0 Samurai Commander GLB at https://cdn.3dassets.dev/assets/39186/v1/model.glb (3.9k triangles; idle/bow/wave animations; CC0 1.0). Load through Three.js GLTFLoader with a visible procedural 3D fallback. Do not replace the character with a 2D image.

## Performance and accessibility
Static HTML/CSS/vanilla JS with Three.js loaded as an ES module; no bundler required for GitHub Pages. Cap DPR around 1.1 on mobile and 1.45 desktop, limit particle counts, pause when the document is hidden, avoid scroll-jacking, respect prefers-reduced-motion, and retain a semantic HTML fallback. Keep keyboard focus visible and mobile navigation usable.

## Content integrity
Never invent employment, dates, education, certifications, metrics, testimonials, clients or outcomes. Never claim RDP / remote desktop experience. Use “nearly five years”, not “5+ years”. Keep UWP S1 in progress. Project statuses: ERP Multi Talent — In Development; Fun Run UWP — Development / Prototype; Finova — UI/UX Prototype (Auto-Split frontend simulation); Greedy Nearest Neighbor — Academic Project.

## Technical / Git safety
Keep GitHub Pages-compatible relative paths. Preserve CV pages and all current assets. No secrets, .env, private keys or DB dumps. Do not delete files, alter repository settings or force-push. Build and review on a preview branch before merging to main.
