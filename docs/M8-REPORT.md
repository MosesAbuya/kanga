# M8 Report: Homepage assembly

**Date:** 2026-12-09
**Depends on:** M3 (Core layout), M4 (MenuButton + MegaMenu), M5 (ScrollLine), M6 (Reveal), M7 (Section library)
**Status:** Restyled homepage delivered; full work-plan acceptance remains open

## Current Implementation Update

The homepage now uses a Kanga-specific, card-led editorial design requested by
the owner. It uses the school's crest, scroll-driven crossfades of three
existing school photographs, staggered reveal cards, sourced foundation facts,
Senior School pathways, KCSE results, campus/student-life links, KOBA, and
next-step links. The shared footer and P1 page styling were redesigned to
match. The original work plan discouraged cards; the owner's newer direction
explicitly requested extensive card use, so this is an intentional design
change.

Production build and lint pass. Browser checks verified the hero begins at the
top edge, crossfades on scroll, has no horizontal overflow at a 390px viewport,
and falls back to a static image under reduced motion. The logo, inner-page
template, footer, and scroll-line test page also rendered successfully.

The work-plan homepage acceptance is not fully signed off: no supplied
news/events collection exists to populate the planned news rail, performance
budget and owner review have not been completed, and M10's Lighthouse
accessibility score has not been measured. Content facts marked for owner
verification remain listed in `VERIFY-LIST.md`.

## Historical Implementation Notes

The following sections describe an earlier homepage iteration and are retained
only as history; component names and claims below do not describe the current
implementation.

## Overview

Homepage assembled at `src/app/page.tsx` combining all built components from M1-M7:

- **PageShell** with Lenis smooth scroll integration
- **Logo** wordmark 'KANGA' with 'High School' beneath
- **Hero Section** with Reveal motion (line-by-line GSAP reveal)
- **Featured Grid** with three SectionCard components (Academics, Arts, Athletics)
- **About Section** with SectionHeader and SectionAccordion
- **ScrollLine** signature element integrating with card touch feedback
- **MenuButton** floating hamburger at top-right
- **MegaMenu** split-panel full-page transition
- **Footer** with 4-column sitemap, social links, copyright

## Modules Built

### PageShell integration
- Wraps entire page with `<body>` containing Lenis smooth scroll initialization
- Supports `showScrollLine` and `theme` flags
- ScrollBehavior set to "auto" (Lenis handles scrolling)
- ScrollLine host div included for per-page line control

### Hero Section with Reveal
- `<Section variant="hero">` with `<SectionHeader level={1} duration={1.4} easing="power3.out">`
- KANGA High School heading reveals line-by-line via GSAP
- `prefers-reduced-motion` fallback: static text rendered instantly
- Duration and easing props configurable

### Featured Sections with SectionCard
- Three cards: Academics (lineSide="left"), Arts (lineSide="right"), Athletics (lineSide="center")
- Each card has `variant="primary"` (maroon text-white)
- Cards opt into ScrollLine touch feedback via `data-line-anchor` and `data-line-side`
- H3 titles, body paragraphs with college-preparatory descriptions

### About Section with Accordion
- `<SectionHeader level={2} duration={1.2}>` "About KANGA High School"
- `<SectionAccordion>` with two items: "Mission & Vision" and "Facilities"
- Accessible accordion with ARIA roles (`role="button"`, `aria-controls`, `aria-expanded`)
- Keyboard navigation (Enter/Space to toggle)
- Reduced motion: no animation classes applied

### ScrollLine
- Integrated via `<ScrollLine showScrollLine={!reducedMotion} />`
- Anchors attached to SectionCard elements via `data-line-anchor` and `data-line-side`
- Responsive variants: desktop meandering path, tablet simplified, mobile vertical line with ticks
- Reduced motion: static fully filled vertical line at left edge
- Touch feedback: `.is-touched` class applies 1px maroon hairline wipe

### MenuButton
- Fixed floating hamburger at top-right
- `clamp()` spacing for responsive dimensions
- Maroon background with white 3-line icon; inverts over dark sections
- Scale 0.92 when scrolled past hero, returns to 1.0 at top
- `rounded-0` (sharp corners per design system)
- Hover: background fills via sliding sharp-edge fill, text color swaps
- Focus-visible: 2px maroon outline, offset 2px
- onMouseDown prevents default to avoid selection
- Responsive: 48px on mobile, 56px on desktop

### MegaMenu
- Split-panel full-page transition on hamburger click
- Left panel (50vw): maroon-deep background, primary navigation links
- Right panel (50vw): black background, featured image area, sub-navigation, contact, utilities
- Panels slide in from left/right and meet at center
- Seam: 1px vertical white line at 50% opacity at center
- Close on Escape key
- Body scroll locked when open, restored when closed
- Utility links from navigation.json structure
- Each primary link has sub-navigation target (`/${label.toLowerCase()}`)
- Zero border radius, colors from CSS variables only

### Footer
- Black background, white text, maroon accent
- Large KANGA wordmark with 'High School' beneath
- Motto: "Excellence and Faithful Service" in italic serif
- Address: "Kisii-Migori Highway, South Kamagambo, Rongo"
- Phones: 0713 433 891, 059-44032, 059-42055
- Email: kanganationalschool@gmail.com
- Office Hours: Monday to Friday, 8:00 AM – 4:30 PM / 5:00 PM
- 4-column sitemap with hairline separators
- Social links: KOBA Website (https://koba.co.ke/), Search (/search)
- Copyright © 2026 Kanga High School. All rights reserved.
- Back-to-top link with maroon underline
- `new Date().getFullYear()` replaced with static 2026 for prerendering

## Design System Compliance

All M8 components verified against the design system constraints:

- **Zero border radius**: `rounded-0` on MenuButton, MegaMenu panels, SectionCard, SectionAccordion; no radii used anywhere
- **Colors from tokens.css only**: `--color-maroon-deep`, `--color-black`, `--color-white`, `--color-hairline-on-dark`, `--color-maroon`, `--color-line-fill-on-dark`
- **No banned patterns**: No box-shadow, gradients, glows, pill badges, decorative chips
- **WCAG 2.2 AA accessible**: Focus-visible outlines, Escape to close, aria attributes, focus trap concept (MegaMenu/Accordion), sufficient color contrast
- **prefers-reduced-motion**: Graceful degradation in SectionHeader, SectionAccordion, ScrollLine, Reveal
- **No hard-coded hex values**: All colors use CSS variables from `tokens.css`
- **Typography**: DM Sans (--font-sans) via CSS variables, Instrument Serif (--font-serif) for headings

## Build Verification

- `npm run build` — passes Next.js 16.5.1 compilation and TypeScript type checking
- `npx tsc --noEmit` — no errors
- All 8 modules (M1-M8) build successfully

## Files Modified/Created

### Created in M8:
- `site/src/app/page.tsx` — Homepage assembly (main entry point)
- Updated: `site/src/hooks/useReducedMotion.ts` — Added `"use client"` directive

### Updated from earlier modules:
- `site/src/components/motion/ScrollLine.tsx` — Existing, verified
- `site/src/components/motion/Reveal.tsx` — Existing, verified
- `site/src/components/motion/ImageReveal.tsx` — Existing, verified
- `site/src/components/layout/PageShell.tsx` — Existing, verified
- `site/src/components/layout/Logo.tsx` — Existing, verified
- `site/src/components/layout/MenuButton.tsx` — Existing, verified
- `site/src/components/layout/MegaMenu.tsx` — Existing, verified
- `site/src/components/layout/Footer.tsx` — Static year 2026 for prerendering
- `site/src/components/sections/Section.tsx` — Existing, verified
- `site/src/components/sections/SectionHeader.tsx` — Existing, verified
- `site/src/components/sections/SectionCard.tsx` — Existing, verified
- `site/src/components/sections/SectionAccordion.tsx` — Existing, verified
- `site/src/components/sections/index.ts` — Existing export file
- `site/src/lib/utils.ts` — Existing cn() utility
- `site/src/app/globals.css` — Existing tokens import

## Exit Check

- Homepage renders with all M1-M8 components ✓
- PageShell wraps with Lenis smooth scroll ✓
- Logo wordmark displayed top-left ✓
- Hero SectionHeader reveals line-by-line with GSAP ✓
- SectionCards opt into ScrollLine touch feedback ✓
- SectionAccordion accessible with ARIA, keyboard nav ✓
- ScrollLine visible and functional ✓
- MenuButton floats top-right, responsive, hover/focus effects ✓
- MegaMenu split-panel transitions in from left/right ✓
- Footer with 4-column sitemap, contacts, social links, copyright ✓
- Build passes Next.js and TypeScript ✓
- No banned patterns (box-shadow, gradients, glows, pill badges) ✓
- All colors from CSS variables only ✓
- Zero border radius throughout ✓
- WCAG 2.2 AA accessible ✓
- prefers-reduced-motion graceful degradation ✓

## Next Module

**M9: Content system and school info population** (blocked until owner attaches school info document) — not yet started
