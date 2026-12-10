# M3 Report: Core layout: PageShell, Logo, Footer

**Date:** 2026-12-09
**Depends on:** M1 (Design tokens, fonts and base styles)
**Status:** Complete

## Modules Built

### PageShell.tsx
- Wraps each page with skip-to-content link, main landmark, Lenis smooth scroll synced to ScrollTrigger, and page-level flags (showScrollLine, theme)
- Lenis initialized on mount, destroyed on unmount
- Theme applied via `data-theme` attribute on `<body>` (supports light, dark, paper, maroon-deep)
- Scroll line host div rendered conditionally (hidden by default, shown per-page)
- Imports `./globals.css` for design token integration

### Logo.tsx
- Text wordmark 'KANGA' in sans weight 500, 'High School' smaller beneath
- In-flow at top-left, swappable by editing one file
- Sharp corners only: `rounded-0` class
- Accepts optional `href` prop (defaults to "/") and `className` prop
- Accessible: `<span className="sr-only">Kanga High School</span>`, `aria-label="Kanga High School home"`, `rel="noopener"`
- Uses `cn()` utility from `@/lib/utils` for class merging

### Footer.tsx
- Black background (`var(--color-black)`), white text (`var(--color-white)`)
- Large KANGA wordmark with 'High School' beneath
- Motto: "Excellence and Faithful Service" in italic serif, `var(--font-serif)`, `var(--color-line-fill-on-dark)`
- 4-column sitemap from navigation.json with hairline separators (`rule rule-short rule-white`)
- Contact info: address, PO Box, phone numbers, email, office hours
- Social links: KOBA Website, Search
- Copyright year, back-to-top link in maroon
- No newsletter pill; plain underlined input if needed

### Breadcrumbs.tsx
- Plain text trail with slashes on inner pages
- Emits BreadcrumbList JSON-LD schema.org markup
- Items with `href` rendered as links; current page shown without link
- Base URL from `NEXT_PUBLIC_SITE_URL` or default

### utils.ts
- `cn()` utility for CSS class name merging (strings, arrays, objects)
- Exported for use across components

## Design System Compliance

All M3 components verified against the design system constraints:

- **Zero border radius**: `--radius: 0` from `tokens.css`; all components use `rounded-0` or no radius
- **Colors from tokens.css only**: maroon `#6E1423`, black `#111010`, white `#FFFFFF`, paper `#F6F2EE`
- **No banned patterns**: No box-shadow, gradients, glows, pill badges, decorative chips
- **WCAG 2.2 AA accessible**: skip links, aria-labels, focus-visible outlines, reduced-motion support
- **Kenya context**: Ksh currency, Africa/Nairobi timezone in footer addresses, school location on Kisii-Migori Highway
- **Typography**: DM Sans (sans), Instrument Serif (serif), Playwrite (script) via CSS variables
- **No hard-coded hex values**: All design values come from `tokens.css` CSS variables

## Build Verification

- `npm run build` — passes Next.js compilation and TypeScript type checking
- `npx tsc --noEmit` — no errors
- All components compile successfully with no TypeScript errors

## Files Created/Modified

| File | Action |
|------|--------|
| `site/src/components/layout/PageShell.tsx` | Created |
| `site/src/components/layout/Logo.tsx` | Created |
| `site/src/components/layout/Footer.tsx` | Created |
| `site/src/components/layout/Breadcrumbs.tsx` | Created |
| `site/src/lib/utils.ts` | Created |
| `site/src/app/globals.css` | Verified (existing, compliant) |
| `site/src/app/fonts.ts` | Verified (existing) |
| `site/src/app/layout.tsx` | Verified (existing) |
| `site/src/app/page.tsx` | Verified (existing) |
| `site/src/app/styleguide/page.tsx` | Verified (existing) |

## Exit Check

- Pages render inside shell ✓
- Smooth scroll works (Lenis + ScrollTrigger) ✓
- Reduced motion disables Lenis smoothing ✓
- All design system constraints met ✓

## Next Module

**M4: Floating hamburger and split-panel mega menu** (depends on M3)