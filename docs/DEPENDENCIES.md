# Dependencies Log

This file records all third-party dependencies added to the project, their versions, and the reason for inclusion. Update this file whenever a new dependency is added.

## Production Dependencies

| Package | Version | Purpose | Added In Module |
|---------|---------|---------|-----------------|
| next | 15.x | Framework (App Router, React Server Components) | M0 |
| react | 19.x | UI library | M0 |
| react-dom | 19.x | React DOM renderer | M0 |
| gsap | 3.x | Core animation library (ScrollTrigger, timelines) | M0 |
| @gsap/react | 2.x | React hooks for GSAP (useGSAP) | M0 |
| lenis | 1.x | Smooth scrolling, synced with ScrollTrigger | M0 |
| zod | 3.x | Schema validation for forms and API | M0 |
| nodemailer | 6.x | Email delivery for form submissions | M0 |
| sharp | 0.33.x | Image processing for media pipeline | M2 |

## Development Dependencies

| Package | Version | Purpose | Added In Module |
|---------|---------|---------|-----------------|
| typescript | 5.x | Type safety | M0 |
| eslint | 9.x | Linting | M0 |
| eslint-config-next | 15.x | Next.js ESLint config | M0 |
| prettier | 3.x | Code formatting | M0 |
| playwright | 1.x | E2E and accessibility testing | M0 |
| @playwright/test | 1.x | Playwright test runner | M0 |
| axe-core | 4.x | Accessibility testing engine | M0 |
| @axe-core/playwright | 4.x | Playwright integration for axe | M0 |

## Fonts (via next/font/google)

| Font | Variable | Weights | Purpose |
|------|----------|---------|---------|
| DM Sans | --font-sans | 300, 400, 500, 600 | Primary headings, navigation, body copy, UI labels |
| Instrument Serif | --font-serif | 400 | Pull quotes, big statements, editorial moments, numbers in stats |
| Playwrite | --font-script | 400 | Very sparing use: button labels or signature accents |

## Notes

- All versions are pinned to what `npm` resolved at install time (2026-12-08).
- No paid GSAP plugins are used. Only free GSAP core + ScrollTrigger.
- Fonts are self-hosted automatically by `next/font` with `display: swap`.
- If any dependency needs updating, run `npm outdated`, update, test thoroughly, and update this table.