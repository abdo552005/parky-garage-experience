# Parky — motion & imagery pass

Visual-only. No colors, CSS variables, spacing, font sizes, grid, routing, validation,
form behavior, i18n structure, dependencies or file/folder names were changed.
New CSS is appended at the end of each component file under a "Motion & imagery pass" header.

## Files changed
- `src/styles/app.css`, `src/styles/responsive.css` (easing of the page fade and of new guard rows)
- CSS: Navbar, Hero, Features, WhyParky, JoinForm, SuccessCards, FAQ, DownloadApp, Footer, Intro
- JSX: `Hero.jsx`, `Features.jsx`, `DownloadApp.jsx` (added `<img>` only),
  `JoinForm.jsx` (map window stays mounted 200 ms after closing so it can fade out),
  `Intro.jsx` (timings: reveal 1850 ms, done 2700 ms, letter delays)
- i18n: new key `features.guard.photoAlt` in `ar.js` and `en.js`
- `public/`: added `hero-car-pin.webp`, `hero-phone-scan.webp`, `guard-phone.webp`,
  `why-garage.webp`, `download-phone.webp`, `footer-skyline.webp` (118 KB in total);
  removed the unused `parking-cars-isometric.png` (3 MB)

## Per section
- Navbar: active underline eases in from the start edge with a soft glow; shadow fades in on scroll; mobile menu opens with a smoother curve and links slide in one after another from the start edge.
- Hero: smoother staggered entrance; slower blob float; slots float while pulsing; repeating shimmer on the primary button; floating car-with-pin and phone-with-QR decorations (mirrored in Arabic).
- Features: glow border and icon bounce on card hover; scan line sweeps the guard card while scanning; new rows slide in with a pink flash; guard photo on the top edge of the demo card (alt text in both languages).
- WhyParky: accent bars grow from the start edge as cards appear; faint garage illustration behind the cards (loaded when the section appears).
- Forms: focus ring opens with a pulse, label shifts and tints on focus; "sent" button pops with an expanding ring; guard-request check mark draws then glows; map window fades and scales in and out.
- FAQ: smoother height, opacity and text slide; springier plus rotation.
- DownloadApp: floating card, phone mockup behind its top end corner (hidden under 560 px), brighter QR scan line, alternating pulse on store buttons.
- Footer: skyline behind the CTA band, CTA text fades up, underline grows under links, social icons glow on hover.
- Intro: faster timeline (2.7 s instead of 3.4 s), smoother logo draw, pulsing halo behind the P, softer logo exit. Skip and once-per-session unchanged.
- Page transitions: softer fade and slide.

Reduced motion: every new animation is disabled or reduced by the existing global rule plus per-file overrides.
