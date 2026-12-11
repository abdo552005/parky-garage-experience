# Parky Garage Experience

I'm continuing an existing project called "Parky": a bilingual (Arabic RTL default / English LTR) marketing website for a smart parking platform, aimed at GARAGE OWNERS.

Tech: React 18 + Vite + react-router-dom v6, plain CSS per component (no Tailwind, no UI library). Text lives in src/i18n/ar.js and en.js via LangContext. Never hardcode strings in components; keep both languages in sync.

IMPORTANT: This is a VISUAL-ONLY task. Do NOT add a backend, database, Supabase, auth, APIs, or new dependencies. The forms intentionally stay as front-end simulations. Do not change any logic, routing, i18n structure, or form behavior. Only change layout, styling, spacing, typography, colors, imagery, and animations.

Current design system: wine/burgundy #2e1019 / #4a1627 / #5c1a30 / #6e1f38, pink #f4c2cf / #fbe6ec, cream #fdf6ee, ink #2a1118. Fonts: IBM Plex Sans Arabic (ar), Plus Jakarta Sans (en). Buttons: .btn, .btn--pink, .btn--dark, .btn--outline.

Rules: use logical CSS properties (margin-inline, padding-inline) so RTL/LTR both work, stay mobile-first and responsive, respect prefers-reduced-motion, and don't touch sections I didn't mention. Wait for my next message.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/13187155-83c7-427a-9bc9-8e508a1bfd84).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
