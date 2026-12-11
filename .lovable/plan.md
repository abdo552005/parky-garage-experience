# Parky: bring the site in, then add animations and images

## Goal
Load the uploaded Parky site into this project unchanged, then apply the motion and imagery brief without touching colors, spacing, layout, logic, routing, text structure or form behavior.

## What I found in the upload
- A plain React 18 + Vite + react-router-dom v6 site with one CSS file per component, exactly as described. No backend. The map in the join form loads its library from a web link at runtime, so it is not a package dependency.
- This Lovable project is still an empty starter built on a different setup (TanStack Start + Tailwind). Nothing of Parky is in it yet.
- Several effects in the brief already exist in some form: hero text stagger and blob drift, FAQ open/close with a rotating plus, the QR scan line, the WhyParky bar that grows on hover, the success check-mark draw, the page fade, and a global reduced-motion rule. For these the work is refinement, not new construction.
- `parking-cars-isometric.png` (3 MB) is not referenced anywhere in the code, so it will be removed. `parking-cars-realistic.jpg` is used by the hero and stays.

## Step 1: Bring Parky in as it is
- Replace the starter with the Parky files, keeping every file and folder name, React 18, Vite, react-router-dom v6 and plain CSS. No Tailwind, no UI library, no added packages.
- Confirm the site runs in the preview in Arabic and English before any visual change.
- Not yet confirmed: that this project runs and publishes cleanly on plain Vite instead of the starter's setup. This is checked first. If it does not, I stop and report back rather than rewrite your routing.

## Step 2: Record a "before" baseline
Before changing anything, record the position and size of every section, card, heading and button on all five routes, in Arabic and English, at 360, 390, 768 and 1280 px wide, plus the computed colors. This is what the final check compares against.

## Step 3: Animations (CSS only wherever possible)
1. Navbar: underline on the active link that slides in from the start edge; shadow that fades in on scroll; mobile menu with a smoother slide and links appearing one after another.
2. Hero: tune the existing stagger for badge, title, text and buttons; slower blob float; gentle float on the overview card and its slots; a soft repeating shimmer on the primary button. Tilt and CountUp untouched.
3. Features: staggered card reveal, hover lift with a soft glow border, icon bounce on hover. Guard demo: a scan line sweeping while scanning and smoother slide-in for new rows. The scan logic and its timing stay as they are.
4. WhyParky: staggered reveal, subtle hover lift, accent bar that grows from the start edge using a scale transform so it mirrors in Arabic and moves nothing.
5. Forms (JoinForm and GuardRequest): animated focus ring, smoother field transitions, refined check-mark draw on success, open/close animation for the map window. Validation and submit behavior untouched.
6. FAQ: smoother height and opacity easing, cleaner plus rotation.
7. DownloadApp: refined QR scan line, subtle pulse on the store buttons, floating card.
8. Footer: animated underline on links, lift on social icons, soft entrance for the CTA band.
9. Intro: smoother logo draw, soft glow pulse behind the "P", faster and cleaner reveal. Skip button and once-per-session behavior kept.
10. Page transitions: soft fade and slide between routes. Reveal, ScrollProgress, BackToTop and the button ripple keep working.

Every new animation is switched off or simplified under reduced motion, and directional movement is mirrored for Arabic.

## Step 4: Images
All new images are WebP, drawn in the wine, pink and cream palette, sized up front to avoid any jump, lazy-loaded (except the hero), with rounded corners matching the cards.
1. Hero: one or two small floating decorations around the card (a phone with a QR scan, a car with a pin), positioned on top without changing the card size.
2. Features: a garage guard holding a phone, placed inside the existing spotlight media area at its current dimensions.
3. WhyParky: a faint garage or city-parking illustration behind the cards, as a background layer.
4. DownloadApp: a phone mockup behind or beside the card, as a decoration.
5. Footer CTA band: a faint skyline or parking pattern as a background layer.
6. Remove the unused `parking-cars-isometric.png`.

Images that carry meaning get alt text in both `ar.js` and `en.js`, added as new entries inside the existing section objects. Purely decorative ones are hidden from screen readers.

## Step 5: Final check
- Repeat the Step 2 measurements and compare: positions, sizes and colors of existing elements must match the baseline.
- Check for sideways overflow at 360, 390, 768 and desktop in both languages.
- Check that animations stop under reduced motion.
- Exercise the join form, the guard request form, the map window, the FAQ, the language switch and the mobile menu to confirm behavior is unchanged.
- Then a short per-section summary of what was added.

## Technical details
- Step 1 replaces `package.json`, `vite.config`, `index.html` and `src/` with the upload's versions and removes the TanStack starter files; the dev server port/host needed by the preview is the only config addition.
- New keyframes live in each component's own CSS file; shared ones go in `src/styles/global.css`. `responsive.css` stays the last import.
- Decorations use `position: absolute`, `::before` / `::after`, `transform` and `opacity` only, with `pointer-events: none` and `inset-inline-*` for direction.
- The only JSX changes are added `<img>` elements, class names or `style` custom properties for stagger delays, and new alt-text keys. No state, handlers, routes or timings change, except the Intro timings if the faster reveal needs them, kept in sync with `Intro.css`.
- Images are generated, converted to WebP and stored in `/public` beside the existing hero image.

## Open point
The brief asks for a guard image "inside the existing media area" of the spotlight. That area currently holds the interactive guard-app demo card, so the image will sit behind or beside the demo as a decoration, not replace it.
