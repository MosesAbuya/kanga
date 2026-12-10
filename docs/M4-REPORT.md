# M4 Report: Floating hamburger and split-panel mega menu

**Date:** 2026-12-09
**Depends on:** M3 (Core layout: PageShell, Logo, Footer)
**Status:** Complete; menu layout refreshed

## Modules Built

### MenuButton.tsx
- Remains the site's single floating primary-navigation control.
- Its accessible label and expanded state update as the menu opens and closes.

### MegaMenu.tsx
- Full-viewport split layout: maroon navigation on the left, school details and contact on the right.
- Panels enter from opposite edges and reverse direction on close, with a thin center hairline.
- Navigation uses two columns on larger screens and a compact single column on mobile.
- All links and controls fit without internal scrolling at desktop and tested 320px-wide mobile sizes.
- Closed state is visually hidden and non-interactive; body scrolling is locked only while open.
- Escape closes the menu, keyboard focus is trapped while open, and focus returns to the trigger.
- Reduced-motion preferences disable the transitions.

## Design System Compliance

- Panel colors and hairlines use the existing design tokens.
- The school motto uses the site's serif typeface; navigation remains legible at narrow widths.

## Build Verification

- `npm run build` — passes compilation, TypeScript, and static page generation.
- `npm run lint` — no errors; one pre-existing unused-variable warning remains in `scripts/process-media.mjs`.
- Browser layout checked at 1365×768, 320×640, and 320×480; all menu links and controls fit without page overflow.

## Exit Check

- On trigger, the two halves travel in from opposite edges ✓
- Closing reverses the panel motion ✓
- Closed menu is hidden, inert, and does not intercept page interaction ✓
- Narrow viewport layout fits without internal scrolling ✓
- Escape and keyboard focus behavior retained ✓

## Next Module

**M5: Scroll line system** (depends on M3, parallel with M6)