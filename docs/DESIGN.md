# Design direction

**Concept:** an editorial record sleeve in motion. One large vinyl sits over oversized headline type.

## References used
| Reference | Taken from it | Not copied |
|---|---|---|
| Screen recording (brewery product page) | Cream paper, giant condensed crimson headlines, centre object overlapping type, side rail, boxed fact panel, ink splats | Its name, logo, photos, bottle, copy, fonts |
| "Ecstasy" band page screenshot | Section order: hero, featured track band, about with circle image, upcoming, round artist grid; dark/crimson alternation | Its name, logo, photos, copy |
| Star mark (profile screenshot) | Cropped from the screenshot. Replace with the original logo file | |

## System
- Colours: paper #F1EDE3, card #FAF8F2, ink #110F0F, muted #575049, crimson #C1123C, deep #8E0B2B, rose #E2476B (on dark only), line #CFC8B8. One gradient, on the About orb.
- Type: Anton (display, uppercase, line height 0.92-1.05), Crimson Text (editorial, lyrics), DM Sans (navigation and body, 16px/1.65), Anonymous Pro (music metadata).
- Sizes: hero clamp(72px, 19vw, 272px); section titles clamp(51px, 10vw, 128px); h2 clamp(32px, 4vw, 52px); h3 22px. Uppercase labels tracked .1em-.14em.
- Spacing: side padding clamp(20px, 6vw, 96px); section padding 96px, 64px on mobile.
- Motion: loader, headline rise, scroll reveals, vinyl turns with scroll, hover lifts, spinning player disc, cross-page transition where supported. All off under reduced motion.
- Breakpoints: 1060px (menu, compact player), 760px (single column).

## Architecture
Static HTML, CSS and JavaScript with no dependencies. `build.py` generates the pages; `assets/js/data.js` holds content.
