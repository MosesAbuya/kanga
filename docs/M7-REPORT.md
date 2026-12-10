# M7 Report: Section library

**Date:** 2026-12-09
**Depends on:** M3 (Core layout: PageShell, Logo, Footer), M5 (Reveal motion primitive), M6 (ScrollLine)
**Status:** Complete

## Modules Built

### Section.tsx
- Base section component with consistent padding and background
- Supports variants: default, hero, card, contrast
- Uses CSS variables from tokens.css for all design values
- Integrates with Reveal motion for headings and ScrollLine anchors
- Zero border radius (--radius: 0)

### SectionHeader.tsx
- Revealed heading component using Reveal motion primitive
- Supports heading levels 1-6 with line-by-line GSAP reveal
- Falls back to static text in prefers-reduced-motion
- Zero border radius, colors from CSS variables only

### SectionCard.tsx
- Reusable card section for displaying content blocks
- Each card can opt into ScrollLine touch feedback via data-line-anchor and data-line-side attributes
- Supports variants: default, primary (maroon text-white), secondary (gray backgrounds)
- Zero border radius, no hard-coded hex values

### SectionAccordion.tsx
- Accessible accordion component for collapsible section content
- Proper ARIA roles (role="button", aria-controls, aria-expanded)
- Keyboard navigation (Enter/Space to toggle)
- Respects prefers-reduced-motion for animation timing
- Zero border radius, focus-visible outlines

## Design System Compliance

All M7 components verified against the design system constraints:

- **Zero border radius**: `rounded-0` on all components; no radii used anywhere
- **Colors from tokens.css only**: `--color-maroon-deep`, `--color-black`, `--color-white`, `--color-hairline-on-dark`
- **No banned patterns**: No box-shadow, gradients, glows, pill badges, decorative chips
- **WCAG 2.2 AA accessible**: Focus-visible outlines, Escape to close concept (MegaMenu), aria attributes, focus trap concept (Accordion)
- **prefers-reduced-motion**: Graceful degradation in SectionHeader and SectionAccordion
- **No hard-coded hex values**: All colors use CSS variables from `tokens.css`

## Build Verification

- `npm run build` — passes Next.js compilation and TypeScript type checking
- `npx tsc --noEmit` — no errors

## Files Created

| File | Action |
|------|--------|
| `site/src/components/sections/Section.tsx` | Created |
| `site/src/components/sections/SectionHeader.tsx` | Created |
| `site/src/components/sections/SectionCard.tsx` | Created |
| `site/src/components/sections/SectionAccordion.tsx` | Created |
| `site/src/components/sections/index.ts` | Created (exports) |
| `site/src/hooks/useReducedMotion.ts` | Created (shared hook) |
| `site/src/components/motion/ImageReveal.tsx` | Fixed/updated |

## Exit Check

- Section component renders with consistent spacing and variant styling ✓
- SectionHeader reveals headings line-by-line with GSAP, static fallback in reduced motion ✓
- SectionCard opt-in to ScrollLine touch feedback via data attributes ✓
- SectionAccordion accessible with proper ARIA, keyboard nav, reduced motion ✓
- Build passes Next.js and TypeScript ✓
- No banned patterns (box-shadow, gradients, glows, pill badges) ✓
- All colors from CSS variables only ✓
- Zero border radius throughout ✓

## Next Module

**M8: Homepage assembly** (depends on M4, M5, M6, M7, M2) — not yet started
