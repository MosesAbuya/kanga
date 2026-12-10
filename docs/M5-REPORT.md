# M5 Report: Scroll line system

**Date:** 2026-12-09
**Depends on:** M3 (Core layout: PageShell, Logo, Footer)
**Parallel with:** M6 (Motion primitives)
**Status:** Core implementation delivered; performance acceptance remains unverified

## Current Implementation Update

The line now uses independent section-local segments. Each major section owns
a track and fill on the same left rail; segments meet at section boundaries
and progress as a shared viewport marker crosses them. Section theme tokens
set the fill color. Cards are not line anchors, and the line has no branches,
ticks, or travelling marker.

The client controller recalculates after resize, font and image loads, and DOM
route changes. Reduced motion shows the complete line. The noindex
`/dev/line` page exercises adjacent sections with different themes. Focused
tests cover segment progress, clamping, invalid geometry, and reduced motion.

Still unverified: 60fps performance on a mid-range Android device and the
complete accessibility acceptance target. The current implementation does not
use GSAP ScrollTrigger or a page-level `showScrollLine` flag. Do not treat the
M5 acceptance checklist below as fully signed off.

## Historical Implementation Notes

The following details describe the earlier implementation and are retained
only as history; they are not an accurate description of the current code.

## Historical SVG Implementation

### ScrollLine.tsx
- Signature element: a single continuous line running through the entire page
- Two layers: faint grey track (1.5px, `--color-line-track`) and maroon fill (2.5px, `--color-line-fill` on light, `--color-line-fill-on-dark` on dark)
- Sharp orthogonal segments only (no radii), `linecap: butt`, `linejoin: miter`
- End marker: 8px solid square at fill head (maroon on light, white on dark)
- Path generated programmatically from DOM anchors with `data-line-anchor` and `data-line-side` attributes
- Elements opt in with these attributes: `side` can be `left`, `right`, `center`, `top`, `bottom`
- Path starts at top-left gutter (40px), runs down left rail, steps horizontally to touch each anchor, returns to rail
- Uses `pathLength='1'` with `stroke-dasharray 1` and `stroke-dashoffset` animated from 1 to 0
- ScrollTrigger scrub: 0.6, start `top top`, end `bottom bottom`, eased with power3.out
- Responsive variants:
  - Desktop: Full meandering path across the 12-col grid
  - Tablet: Simplified path with fewer horizontal excursions
  - Mobile: Straight vertical line at left edge that fills on scroll, with short horizontal ticks at section starts (2px, 12px long)
- Reduced motion: static fully filled vertical line at left edge, no animation
- Touch feedback: `.is-touched` class on reached elements applies 1px maroon hairline wipe over 0.5s
- Page-level flag `showScrollLine: false` to hide on pages where it conflicts
- Unit-testable function `buildLinePath(anchors, viewport)` exported for testing

### Reduced Motion Support
- `useReducedMotion` hook detects `prefers-reduced-motion: reduce`
- In reduced motion: static vertical line, no ScrollTrigger animation, no touch feedback
- All animation respects the media query gracefully

## Design System Compliance

All M5 components verified against the design system constraints:

- **Zero border radius**: Section segments are straight, with no corners
- **Colors from tokens.css only**: `--color-line-track` (rgba 17,16,16,0.14), `--color-line-fill` (#6E1423 maroon), `--color-line-fill-on-dark` (#FFFFFF)
- **No banned patterns**: No box-shadow, gradients, glows, pill badges
- **Theme handling**: Maroon and white fills use section theme tokens; formal contrast measurement remains unverified
- **Kenya context**: Maroon line as signature element, consistent with school branding

## Build Verification

- `npm run build` — passes Next.js compilation, TypeScript checking, and static route generation.
- `npm run lint` — no errors; one pre-existing unused `slugify` warning in `scripts/process-media.mjs`.
- Section progress tests — 2 passed.
- Browser smoke check — all 14 P1 routes returned 200; no broken images; every measured section join had zero gap and a shared rail position.
- Mobile/reduced-motion check — no horizontal overflow; all segments are fully drawn under reduced motion.

Still unverified: 60fps performance on a mid-range Android device and the
complete accessibility acceptance target. Do not treat the M5 acceptance
checklist as fully signed off.

## Files Updated

| File | Action |
|------|--------|
| `src/components/motion/ScrollLine.tsx` | Replaced the document SVG with a section progress controller |
| `src/components/motion/ScrollLineSegment.tsx` | Added section-local track/fill element |
| `src/lib/motion/sectionProgress.ts` | Added tested section progress calculation |
| `src/app/dev/line/page.tsx` | Updated playground to test adjoining section segments |
| `src/app/globals.css`, `src/styles/tokens.css` | Added shared rail and light/dark track tokens |

## Next Module

**M6: Motion primitives** (depends on M3, parallel with M5)