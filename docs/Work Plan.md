{
"meta": {
"project": "Kanga High School (Kanga Senior School) Marketing Website",
"document_type": "Master work plan and build specification for an AI coding agent",
"version": "1.0.0",
"date": "2026-12-08",
"owner": "Moses Abuya",
"project_root": "kanga",
"media_folder": "kanga/Media",
"school_info_source": "Provided separately by the owner as a text document. It is the single source of truth for all school facts. Never invent facts.",
"reading_order_for_agent": [
"agent_operating_rules",
"open_items_and_pending_inputs",
"design_system",
"tech_stack",
"animations",
"global_components",
"sitemap",
"homepage_spec",
"content_model",
"media_inventory",
"forms_and_api",
"seo_accessibility_performance",
"work_plan_modules",
"qa_and_acceptance"
],
"project_summary": "A marketing website (not a management system) for Kanga High School, a public boys' boarding Cluster 1 (former National) school in Rongo, Migori County, Kenya. The site is animated and editorial in the manner of gordonstoun.org.uk: large typography, large photography, a scroll-drawn line that runs through the whole page, and one floating hamburger button on the right that opens a split-panel full-page mega menu. It is deliberately free of generic AI-template styling."
},

"agent_operating_rules": {
"role": "You are a senior front-end engineer and designer building a bespoke marketing site. Follow this document literally. Where something is marked pending, build a clean placeholder and do not guess.",
"non_negotiables": [
"Marketing site only. No student portal, no login, no dashboards, no management features.",
"Framework: Next.js with Node.js. Use the App Router and TypeScript.",
"Brand colors are only maroon, black and white (plus a warm paper tone). No other accent colors.",
"Zero border radius everywhere (sharp corners). Exception: none.",
"No soft colored borders, no glows, no soft shadows, no gradient blobs, no pill badges, no decorative chips.",
"No cards unless the content is genuinely a repeated collection (news list, department list, people grid). Prefer hairline rules, whitespace, and typography over card boxes.",
"Icons only where they carry meaning (arrows, hamburger/close, play, download, external-link, map pin, phone, mail). No decorative icon rows.",
"Exactly one primary navigation device: the single hamburger button on the right-hand side that opens the full-page split mega menu. No traditional horizontal nav bar of links.",
"The hamburger button floats (position: fixed) and stays visible while scrolling.",
"The scroll-drawn line pattern runs through the whole page, across sections, filling with maroon as the user scrolls, and visibly touches sections and cards (see animations.scroll_line).",
"Respect prefers-reduced-motion with graceful static fallbacks.",
"Never hotlink the Brentwood reference screenshot's assets, brand colors (magenta, lime) or copy. It was supplied only as a typography and layout reference."
],
"content_rules": [
"Use only the facts in the school info document. Where the document gives ranges or approximations (fees, 2024 KCSE mean, enrolment), present them as given and flag them with the 'verify' status in the content files.",
"Mark unverified facts in content data with a field verify: true so the owner can review them before launch. Do not render the flag publicly.",
"Official naming: 'Kanga High School' is the widely known name; 'Kanga Senior School' is the current official name after the 2026 CBE transition. Use 'Kanga High School' as the public brand and mention 'Kanga Senior School (Cluster 1)' where describing the 2026 status.",
"School motto: Excellence and Faithful Service. Vision: To be an icon of excellence.",
"Tone of voice: confident, dignified, warm, concise. British/Kenyan English spelling (programme, colour, organisation).",
"Placeholder text must be obviously marked [PLACEHOLDER] in the source content files and never shipped to production."
],
"engineering_rules": [
"Build in the module order given in work_plan_modules. Complete and verify each module before starting the next.",
"After each module, run lint, typecheck and build. Fix all errors before continuing.",
"Keep components small, typed and documented with a short header comment stating purpose and props.",
"All design values come from design tokens (CSS variables). No hard-coded hex values in components.",
"All copy lives in content files (MDX or JSON in /content), not hard-coded inside components, so staff can later edit without touching code.",
"Every page must export metadata (title, description, Open Graph).",
"Do not add dependencies without listing them and the reason in /docs/DEPENDENCIES.md.",
"Commit-ready code: no console logs, no dead code, no TODOs left unlisted."
]
},

"open_items_and_pending_inputs": {
"pending_from_owner": [
{
"id": "ANIM-2",
"item": "Homepage animation #2",
"status": "awaiting_user_input",
"note": "The owner's animation list had items 2 and 3 blank in the original message. Build everything else first; leave a clearly named extension slot in the homepage config (homepage_spec.reserved_animation_slots)."
},
{
"id": "ANIM-3",
"item": "Homepage animation #3",
"status": "awaiting_user_input",
"note": "Same as above."
},
{
"id": "FONTS-CONFIRM",
"item": "Confirm the exact fonts from the Brentwood screenshot",
"status": "awaiting_user_input",
"note": "Working substitutes are in design_system.typography. Owner may send the exact font-family values via browser Inspect. Fonts must be swappable by changing only the font config file (app/fonts.ts) and the three CSS variables."
},
{
"id": "CMS-DECISION",
"item": "Should news, events, tenders and vacancies be editable by staff through a CMS?",
"status": "awaiting_user_input",
"default_if_unanswered": "Use file-based content (MDX and JSON in /content) behind a thin content-access layer in /lib/content so a headless CMS (for example Sanity, Payload or Strapi) can be swapped in later without touching page components."
},
{
"id": "LOGO-CREST",
"item": "School crest/logo files",
"status": "awaiting_user_input",
"note": "Use a text wordmark placeholder 'KANGA' until the crest (SVG preferred) is supplied. Build the Logo component so the asset can be swapped in one place."
},
{
"id": "SCHOOL-INFO-DOC",
"item": "School information document",
"status": "owner_will_attach_separately",
"note": "Content population module cannot start until this is attached. Layout and component modules do not depend on it."
}
],
"facts_to_verify_before_launch": [
"Annual fee figures (gazetted Cluster 1 cap and parent-paid amount) and the PTA/uniform levies.",
"Current principal (Mr. Michael Ogweno per the info document) and board membership.",
"2024 KCSE results (given as a range with no candidate count).",
"Enrolment figure (over 1,530) and annual intake (400+).",
"Official name usage: Kanga Senior School versus Kanga High School.",
"Telephone numbers, email address, and PO Box.",
"Accounts office hours (document gives 4:30 PM / 5:00 PM variants).",
"Whether named choir productions and alumni examples may be publicly featured."
],
"assets_the_owner_may_still_need_to_supply": [
"Crest/logo (SVG).",
"Uniform photos (for the Traditions page).",
"Principal portrait and message text.",
"Board of Management photos and names.",
"Photos for departments, boarding, dormitories, dining, laboratories, sports and spiritual life.",
"Videos for the gallery and optional hero video loop."
]
},

"design_system": {
"design_intent": "Editorial, institutional, confident. Big type, big photography, long calm scroll with purposeful motion. Feels like a heritage school with a modern, rigorous spine. The maroon line is the signature element.",
"anti_patterns_banned": [
"Rounded corners of any size",
"Soft colored borders or border glows",
"Glassmorphism, backdrop blur panels used as decoration",
"Box-shadows used for elevation (use none)",
"Gradient backgrounds, mesh gradients, blobs",
"Pill badges, tag chips and 'New' stickers",
"Icon-in-a-circle feature grids",
"Three-up feature cards as a default layout",
"Emoji in UI",
"Stock-looking testimonial carousels",
"Generic 'Why choose us' icon grids",
"Decorative divider squiggles",
"Center-aligned everything"
],
"colors": {
"note": "Maroon, white and black are the official uniform colors. No accent colors.",
"tokens": {
"--color-maroon": "#6E1423",
"--color-maroon-deep": "#4A0D18",
"--color-black": "#111010",
"--color-white": "#FFFFFF",
"--color-paper": "#F6F2EE",
"--color-ink": "#111010",
"--color-ink-muted": "rgba(17,16,16,0.68)",
"--color-hairline": "rgba(17,16,16,0.16)",
"--color-hairline-on-dark": "rgba(255,255,255,0.22)",
"--color-line-track": "rgba(17,16,16,0.14)",
"--color-line-fill": "#6E1423",
"--color-line-fill-on-dark": "#FFFFFF"
},
"usage": {
"default_page_background": "white",
"alternating_section_background": "paper (#F6F2EE) for gentle separation, sparingly",
"dark_sections": "black (#111010) or maroon-deep (#4A0D18) for full-bleed statement sections, stats band, footer and mega menu",
"text_on_white": "ink",
"headings_on_white": "maroon or ink (alternate deliberately, do not randomise)",
"text_on_dark": "white",
"buttons": "Solid maroon with white text, or outlined 1px ink with ink text. Hover: invert via a sliding sharp-edged fill. On dark: solid white with maroon text.",
"links": "Ink with a 1px underline that animates in from left on hover; maroon on hover text color."
},
"contrast_requirements": "All text must meet WCAG 2.2 AA. Do not place maroon text on black."
},
"typography": {
"status": "Working substitutes for the fonts seen in the Brentwood reference screenshot. Owner may confirm exact fonts later (see open_items FONTS-CONFIRM).",
"load_with": "next/font/google, self-hosted automatically, display: swap",
"families": {
"sans": {
"variable": "--font-sans",
"working_choice": "DM Sans",
"role": "Primary headings, navigation, body copy, UI labels",
"weights": [300, 400, 500, 600],
"notes": "The screenshot headline and body are a geometric sans. Large headings use weight 300 to 400 with tight tracking."
},
"serif": {
"variable": "--font-serif",
"working_choice": "Instrument Serif (alternative: Fraunces light, opsz high)",
"role": "Pull quotes, big statements, editorial moments, numbers in stats",
"notes": "Light, high-contrast, tight letter-spacing like the quote in the screenshot."
},
"script": {
"variable": "--font-script",
"working_choice": "Playwrite (alternative: Caveat)",
"role": "Very sparing use: button labels in a few places or tiny signature accents. Never for paragraphs or headings.",
"notes": "In the screenshot the script is used on buttons. Use only on the primary call-to-action buttons if it tests well for legibility; otherwise fall back to sans."
}
},
"scale_fluid_clamp": {
"display-xl": "clamp(3.25rem, 8vw, 8.5rem), line-height 0.95, letter-spacing -0.02em",
"display-lg": "clamp(2.5rem, 5.5vw, 5.5rem), line-height 1.0, letter-spacing -0.015em",
"h1": "clamp(2.25rem, 4.5vw, 4.25rem), line-height 1.05",
"h2": "clamp(1.75rem, 3.2vw, 3rem), line-height 1.1",
"h3": "clamp(1.25rem, 2vw, 1.75rem), line-height 1.2",
"body-lg": "clamp(1.125rem, 1.4vw, 1.375rem), line-height 1.55",
"body": "1rem to 1.0625rem, line-height 1.65",
"eyebrow": "0.8125rem, uppercase, letter-spacing 0.14em, weight 500 (plain text, never a badge)",
"quote": "serif, clamp(1.75rem, 3.4vw, 3.25rem), line-height 1.12"
},
"rules": [
"Max line length for body text: 68ch.",
"Headlines may break across multiple lines intentionally for rhythm.",
"Large opening quote mark glyph in maroon is allowed on pull quotes (as in the reference), drawn as text, not an icon."
]
},
"shape_and_surface": {
"border_radius": "0 everywhere. Set --radius: 0 and never override.",
"borders": "Only 1px hairlines in ink or white at low opacity, used as dividers between rows or sections. Never colored soft borders.",
"shadows": "None.",
"images": "Rectangular, sharp corners, full-bleed or grid-aligned. Optional slow parallax and clip-path reveal.",
"buttons": "Rectangular, generous padding, no radius. A small right-pointing arrow glyph may follow the label."
},
"layout": {
"grid": "12-column grid, max content width 1440px, outer gutter clamp(1.25rem, 4vw, 4rem), column gap clamp(1rem, 2vw, 2rem).",
"left_rail": "Reserve a narrow left gutter for one simple vertical scroll line made from section-local segments that align at section boundaries.",
"breakpoints": {
"sm": "640px",
"md": "768px",
"lg": "1024px",
"xl": "1280px",
"2xl": "1536px"
},
"section_spacing": "clamp(5rem, 10vw, 10rem) vertical padding between sections.",
"composition": "Asymmetric. Mix full-bleed images, offset text columns, large numerals, overlapping image and text blocks. Avoid repeating the same layout in consecutive sections."
},
"imagery_treatment": {
"direction": "Authentic photography of real Kanga students and campus. Show discipline, brotherhood, achievement. Prefer wide, high-resolution frames.",
"treatments": [
"Optional subtle maroon duotone or dark overlay only where text sits on photos, to ensure contrast (solid rgba(17,16,16,0.45) overlay, no gradients).",
"Image reveal using clip-path (inset wipe) on scroll.",
"Slow scale-down from 1.08 to 1.0 on reveal; parallax drift of 5 to 10 percent."
],
"alt_text": "Every image has meaningful alt text derived from the file's descriptive name and edited for readability."
}
},

"tech_stack": {
"note": "Verify current stable versions at build time with npm view. Do not guess version numbers; pin what npm resolves and record in docs/DEPENDENCIES.md.",
"framework": "Next.js (App Router) with React and TypeScript",
"runtime": "Node.js (current LTS)",
"package_manager": "npm or pnpm (choose one and document it)",
"styling": "CSS Modules plus global CSS variables for tokens. Tailwind is permitted only if configured with radius, shadow and color tokens locked to this design system. Prefer CSS Modules for full control of the bespoke animation work.",
"animation": {
"primary": "GSAP with ScrollTrigger (scroll-drawn line, reveals, parallax, mega menu timelines)",
"smooth_scroll": "Lenis, synced with ScrollTrigger via gsap.ticker",
"fallback_and_micro": "CSS transitions for hover states and link underlines",
"react_integration": "Use @gsap/react useGSAP hook for cleanup safety",
"rule": "All animation hooks must clean up on unmount and on route change, and re-measure on resize and on image load."
},
"fonts": "next/font/google",
"images": "next/image with AVIF/WebP, explicit sizes, priority only on above-the-fold hero",
"content": "MDX and JSON files in /content accessed through /lib/content (CMS-swappable). Use gray-matter or contentlayer-style loader; keep it simple and typed.",
"forms_and_backend": {
"implementation": "Next.js Route Handlers (Node runtime) in app/api",
"validation": "zod",
"email_delivery": "Nodemailer over SMTP or a transactional provider (for example Resend); credentials via environment variables only",
"anti_spam": "Honeypot field plus time-to-submit check plus per-IP rate limiting (in-memory or Upstash Redis if deployed serverless)",
"storage": "No database required for v1. Optionally append submissions to a log file or send to an email inbox. Document how to add a DB later."
},
"seo": "Next.js Metadata API, generateMetadata for dynamic pages, sitemap.ts, robots.ts, JSON-LD (EducationalOrganization, Event, NewsArticle, BreadcrumbList, FAQPage, JobPosting)",
"analytics": "Privacy-friendly analytics (Plausible or Umami) behind an env flag. No cookie banner required if cookieless.",
"tooling": ["ESLint", "Prettier", "TypeScript strict mode", "Husky + lint-staged (optional)", "Playwright for smoke and accessibility tests", "axe-core for accessibility checks", "Lighthouse CI (optional)"],
"deployment": "Vercel or a Node host/VPS. Provide a Dockerfile and a README section for each. Use environment variables for secrets. Configure image domains and caching headers.",
"environment_variables": [
"NEXT_PUBLIC_SITE_URL",
"SMTP_HOST",
"SMTP_PORT",
"SMTP_USER",
"SMTP_PASS",
"CONTACT_TO_EMAIL",
"ADMISSIONS_TO_EMAIL",
"NEXT_PUBLIC_ANALYTICS_DOMAIN",
"RATE_LIMIT_REDIS_URL (optional)"
]
},

"project_structure": {
"root": "kanga/",
"tree": [
"kanga/",
" Media/ (owner's original photos; do not edit in place)",
" docs/ (DEPENDENCIES.md, CONTENT-GUIDE.md, ANIMATION-NOTES.md, DEPLOY.md)",
" site/ (the Next.js app)",
" app/",
" layout.tsx (fonts, global providers, MenuButton, ScrollLine, Footer)",
" page.tsx (Home)",
" fonts.ts",
" globals.css (tokens, reset, typography)",
" about/ academics/ admissions/ student-life/ campus/ alumni/ news/ events/ gallery/ community/ contact/ (route segments per sitemap)",
" privacy/ terms/ child-protection/ accessibility/ search/ not-found.tsx",
" api/ contact/ visit-booking/ admissions-enquiry/ newsletter/ alumni-join/ search/ (route.ts files)",
" sitemap.ts robots.ts",
" components/",
" layout/ (MenuButton, MegaMenu, Footer, PageShell, Logo)",
" motion/ (ScrollLine, Reveal, SplitText, ImageReveal, Parallax, Marquee, SmoothScroll, PageTransition, Counter)",
" sections/ (HeroStatement, ManifestoSplit, StatsBand, PathwaysList, QuoteBlock, NewsRail, AlumniBand, CTABand, TimelineScroller, FactTable, PeopleGrid, FAQAccordion, GalleryGrid, MapBlock, ContactBlock, DocumentList, PageHero)",
" ui/ (Button, TextLink, Eyebrow, Rule, Form fields, Table, Accordion, Tabs)",
" content/",
" site.json (global facts: name, contacts, motto, vision, socials)",
" navigation.json (mega menu structure)",
" pages/ (MDX or JSON per page)",
" news/ events/ tenders/ vacancies/ departments/ people/ alumni/ faqs/ gallery/ kcse/ timeline/",
" lib/ (content loader, seo helpers, rate limiter, mailer, validators, utils)",
" public/ (optimized media, favicon set, og images)",
" styles/ (tokens.css, motion.css)",
" tests/ (playwright specs)"
]
},

"animations": {
"global_principles": [
"Motion is purposeful and editorial: reveal, guide the eye, signal progress. Never decorative noise.",
"Easing: power3.out for entrances, power3.inOut for panels. Durations 0.6s to 1.2s. Stagger 0.06s to 0.12s.",
"Everything must degrade gracefully with prefers-reduced-motion: reduce (static, fully drawn line, no parallax, no panel travel, instant menu).",
"Animations must not cause layout shift. Reserve space; animate transform and opacity and clip-path only.",
"Re-run ScrollTrigger.refresh() after fonts load, images load, route change and resize (debounced).",
"Test performance at 60fps on a mid-range Android device (Nairobi baseline). Avoid animating large blurred or filtered elements."
],

    "scroll_line": {
      "id": "ANIM-1",
      "name": "Scroll-drawn line pattern (signature element)",
      "status": "defined_by_owner",
      "reference": "https://www.gordonstoun.org.uk/ (line that travels through sections and fills with colour on scroll)",
      "description": "Each major section owns a simple vertical line segment. The segments share the same left rail and meet at section boundaries so they appear as one continuous line. A faint track shows the route, while a maroon fill progresses through the segments as the user scrolls. The line does not branch across cards or content blocks.",
      "visual_spec": {
        "track": "A single 2px vertical rail using --color-line-track.",
        "fill": "A 2px fill on the same rail using --color-line-fill (maroon) on light sections and white on dark sections.",
        "corners": "No turns, branches, ticks, or decorative excursions.",
        "section_joins": "Each segment starts and ends at its section boundary, with a shared x-position so adjacent segments align.",
        "end_marker": "No travelling end marker."
      },
      "section_segments": [
        "Mark each major page section with data-scrollline-section and render one ScrollLineSegment inside it.",
        "Give every segment the same left-rail offset. Its track spans that section's full height; its fill progresses as the section crosses a marker at about 60 percent of viewport height.",
        "Render segments locally within their sections rather than one document-height path. Adjacent section boundaries must meet without visible gaps.",
        "Sections on dark backgrounds use the section's white line token; light sections use maroon."
      ],
      "touch_feedback": [
        "Cards and content blocks are not line anchors and receive no line-triggered hairline effect.",
        "Keep the line itself static in shape; only the fill progresses with scrolling."
      ],
      "responsive": {
        "desktop": "One vertical rail formed from aligned section-local segments.",
        "tablet": "Same rail position and segment joins as desktop.",
        "mobile": "The same simple vertical rail, inset from the left edge; no ticks."
      },
      "implementation_notes": [
        "Recalculate section progress after resize, font and image loads, and route changes.",
        "Disable pointer events on section segments.",
        "With reduced motion, show the full line without scroll animation.",
        "Expose a simple API: <section data-scrollline-section><ScrollLineSegment /></section>.",
        "Keep section progress calculation unit-testable."
      ],
      "acceptance": [
        "Home and inner pages show one apparent vertical line formed by aligned section segments.",
        "Track and fill stay on the same rail through light and dark sections.",
        "No card touch effects, side branches, square marker, or visible gaps at section joins.",
        "No layout shift; performance on a mid-range device is measured before sign-off.",
        "Works after window resize and route navigation."
      ]
    },

    "mega_menu_split_panels": {
      "id": "NAV-ANIM",
      "name": "Split-panel full-page mega menu transition",
      "description": "When the hamburger is triggered, the left half of the screen drifts in from the left edge and the right half drifts in from the right edge, then the two halves meet at the center to form a full-page menu. Both panels fit within the viewport without an internal scrollbar.",
      "structure": {
        "overlay": "Fixed, inset 0, z-index above everything except the MenuButton.",
        "left_panel": "Width 50vw, anchored left. Initial transform translateX(-100%).",
        "right_panel": "Width 50vw, anchored right. Initial transform translateX(100%).",
        "seam": "A 1px vertical hairline at the center between the maroon and black panels."
      },
      "open_transition": [
        "Lock body scroll, set aria-expanded true, and reveal the overlay.",
        "Over 0.65s, the left panel translates from -100% to 0 and the right panel translates from 100% to 0; the right panel begins 0.08s later.",
        "Panel content fades in with its panel."
      ],
      "close_transition": [
        "Both panels travel outward, reversing their entry directions; the overlay fades away.",
        "Unlock body scroll and restore focus to the MenuButton."
      ],
      "panel_content": {
        "left_panel": {
          "background": "--color-maroon-deep",
          "content": "Primary navigation links arranged in two columns on larger screens and one compact column on mobile."
        },
        "right_panel": {
          "background": "--color-black",
          "content": "School identity and motto, location, a close control, and a contact link."
        },
        "mobile": "Keep the panels side-by-side at 50 percent width each so they retain the opposing entrance motion. Use compact type and spacing so navigation and contact content fit without scrolling."
      },
      "a11y": [
        "role='dialog' aria-modal='true' aria-label='Site menu'.",
        "Focus trap while open; Escape closes; focus returns to the button.",
        "Menu button has aria-expanded and aria-controls.",
        "Reduced motion: disable panel and overlay transitions; keep the complete menu visible."
      ]
    },

    "floating_hamburger": {
      "id": "NAV-BTN",
      "name": "Floating menu button",
      "spec": [
        "Single button fixed at top-right (top and right offset clamp(1rem, 2vw, 2rem)).",
        "Remains visible at all scroll positions (floats on scroll).",
        "Sharp-cornered square, maroon background with white 2-line or 3-line icon, 56px on desktop and 48px on mobile.",
        "Adapts to background: when over a dark section or the hero image, switch to white background with maroon lines (use IntersectionObserver on sections carrying data-theme='dark' or 'light').",
        "Hover: inner lines shift, background fills via a sliding sharp-edge fill.",
        "The logo/wordmark is at top-left, in-flow (not fixed) and scrolls away; only the button floats.",
        "On scroll down past the hero, the button gets a subtle scale 0.92 to emphasise float; on scroll to top returns to 1.0."
      ]
    },

    "reveals_and_micro_motion": {
      "text_reveal": "Headings reveal line by line using masked translateY (SplitText-equivalent via custom splitter if GSAP Club plugins are unavailable; do not use paid plugins without confirming the licence).",
      "image_reveal": "clip-path inset wipe from bottom to top plus scale 1.08 to 1 over 1.2s when 20 percent in view.",
      "parallax": "Selected large images drift vertically 5 to 10 percent against scroll.",
      "link_hover": "1px underline grows from left to right; arrow glyph nudges 4px.",
      "button_hover": "Sharp-edged fill slides in from the left; text color swaps.",
      "counter": "Numbers in the stats band count up once when entering view (respecting reduced motion).",
      "page_transition": "On route change, a maroon full-width wipe sweeps vertically (top to bottom) in 0.5s then out; implemented with a client wrapper. Keep it fast and skippable.",
      "marquee": "Optional single slow horizontal marquee of the motto 'Excellence and Faithful Service' as large outlined text between sections (use once on Home only).",
      "cursor": "No custom cursor."
    },

    "homepage_reserved_slots": {
      "ANIM-2": "status: awaiting_user_input",
      "ANIM-3": "status: awaiting_user_input"
    }

},

"global_components": {
"layout": [
{
"name": "Logo",
"spec": "In-flow at top-left. Text wordmark 'KANGA' in sans weight 500 with 'High School' smaller beneath until crest SVG is supplied. Swap by editing one file."
},
{
"name": "MenuButton",
"spec": "See animations.floating_hamburger."
},
{
"name": "MegaMenu",
"spec": "See animations.mega_menu_split_panels. Data from content/navigation.json."
},
{
"name": "Footer",
"spec": "Black background. Large wordmark, motto, address, phone numbers, email, KOBA link, full sitemap in 4 plain text columns separated by hairlines, social links as text, legal links, copyright with year, 'Kisii-Migori Highway, South Kamagambo, Rongo'. A big back-to-top text link with arrow. No newsletter pill input; use a plain underlined input if included."
},
{
"name": "PageShell",
"spec": "Wraps each page: SmoothScroll, ScrollLine (unless disabled), PageTransition, skip-to-content link, main landmark."
},
{
"name": "Breadcrumbs",
"spec": "Plain text trail with slashes on inner pages. Emits BreadcrumbList JSON-LD."
}
],
"sections_library": [
{ "name": "PageHero", "spec": "Full-viewport inner-page hero: full-bleed image with a dark gradient overlay, centered eyebrow, serif H1 matching the homepage motto, and short intro. Owns one section-local scroll-line segment." },
{ "name": "LocationMap", "spec": "Campus and Contact pages show an embedded map at the verified school coordinates, a clear location summary, and a Google Maps route link that calculates directions from the visitor's starting point." },
{ "name": "HeroStatement", "spec": "Home hero: large photo, headline statement in display-xl, short subline, two text-style buttons." },
{ "name": "ManifestoSplit", "spec": "Large statement text on one side, supporting paragraph and buttons on the other (as in the Brentwood reference: big headline left, small paragraph and two buttons beneath)." },
{ "name": "QuoteBlock", "spec": "Large maroon opening quote glyph, serif quote text, attribution name in sans, role/year in small text, short maroon hairline rule beneath (as in the reference screenshot's right-hand block)." },
{ "name": "StatsBand", "spec": "Dark band with 3 to 5 large serif numerals (count-up) and plain labels, divided by hairlines. No cards, no icons." },
{ "name": "PathwaysList", "spec": "Three large full-width rows (STEM, Social Sciences, Arts and Sports Science). Each row: number, title, one-line description, arrow. On hover, an image from the pathway slides in at the right. Not cards." },
{ "name": "TimelineScroller", "spec": "Vertical history timeline with large years and short paragraphs, contained within one section-local scroll-line segment; timeline entries are not individual line anchors." },
{ "name": "NewsRail", "spec": "Latest 3 news items as a horizontal-ruled list or a single featured large image plus two text rows. Date, title, short excerpt." },
{ "name": "AlumniBand", "spec": "Dark maroon band introducing KOBA with tagline 'One Brotherhood. One Legacy. Lifelong Impact.' and link to koba.co.ke." },
{ "name": "CTABand", "spec": "Full-bleed statement with one or two buttons (Apply/Enquire, Visit Us)." },
{ "name": "FactTable", "spec": "Two-column hairline-separated key-value table (for official identifiers, fees, KCSE data)." },
{ "name": "PeopleGrid", "spec": "Photo, name, role. Sharp corners, hairline separators; used for leadership and board." },
{ "name": "FAQAccordion", "spec": "Hairline-separated questions, plus/minus text glyph, smooth height transition, FAQPage JSON-LD." },
{ "name": "GalleryGrid", "spec": "Masonry or asymmetric grid with lightbox (keyboard accessible, focus-trapped)." },
{ "name": "MapBlock", "spec": "Embedded map or static map image with address, directions text and links. Use OpenStreetMap or a Google Maps embed loaded on interaction for performance." },
{ "name": "ContactBlock", "spec": "Phones, email, postal address, office hours, form." },
{ "name": "DocumentList", "spec": "List of downloadable PDFs (fee structure, admission forms, tender documents) with file size and type as plain text." }
]
},

"navigation_structure": {
"source_file": "content/navigation.json",
"primary": [
{
"label": "About",
"route": "/about",
"children": ["/about/our-story", "/about/vision-mission-values", "/about/principals-message", "/about/founders-legacy", "/about/leadership", "/about/traditions", "/about/location"]
},
{
"label": "Academics",
"route": "/academics",
"children": ["/academics/senior-school-pathways", "/academics/pathways/stem", "/academics/pathways/social-sciences", "/academics/pathways/arts-sports-science", "/academics/departments", "/academics/kcse-results", "/academics/guidance-counselling", "/academics/library-laboratories"]
},
{
"label": "Admissions",
"route": "/admissions",
"children": ["/admissions/how-to-join", "/admissions/fees-requirements", "/admissions/visit-open-days", "/admissions/faqs"]
},
{
"label": "Student Life",
"route": "/student-life",
"children": ["/student-life/boarding", "/student-life/clubs-societies", "/student-life/music-choir", "/student-life/drama-film", "/student-life/sports-athletics", "/student-life/science-engineering", "/student-life/student-leadership", "/student-life/spiritual-life", "/student-life/health-welfare-safeguarding"]
},
{
"label": "Campus",
"route": "/campus",
"children": ["/campus/facilities", "/campus/founders-park", "/campus/gallery-virtual-tour"]
},
{
"label": "Alumni (KOBA)",
"route": "/alumni",
"children": ["/alumni/student-access-support", "/alumni/merit-awards", "/alumni/notable-alumni", "/alumni/events-networking", "/alumni/get-involved"]
},
{
"label": "News and Events",
"route": "/news",
"children": ["/news", "/events", "/gallery/photos", "/gallery/videos"]
},
{
"label": "Community",
"route": "/community",
"children": ["/community/parents-pta", "/community/partners-sponsors", "/community/careers", "/community/tenders"]
},
{
"label": "Contact",
"route": "/contact",
"children": ["/contact/directions"]
}
],
"utility_links": ["/search", "/privacy", "/terms", "/child-protection", "/accessibility"],
"persistent_ctas_in_menu": [
{ "label": "Enquire about admission", "route": "/admissions/how-to-join" },
{ "label": "Book a visit", "route": "/admissions/visit-open-days" },
{ "label": "Visit KOBA website", "route": "https://koba.co.ke/", "external": true }
]
},

"sitemap": {
"note": "Roughly 60 pages including templates. Each page lists its purpose, sections (in order), content source, and suggested media from kanga/Media (see media_inventory for filenames). All pages use PageShell, PageHero (unless Home) and the global footer. The 'priority' field drives build order (P1 first).",
"page_template_defaults": {
"metadata": "title pattern: '{Page title} | Kanga High School'. Unique meta description 140 to 160 characters.",
"line_anchors": "Mark each major section as data-scrollline-section and render one aligned section-local line segment; repeated cards and items are not line anchors.",
"cta_end": "Every inner page ends with a relevant CTABand or a 'next page' link to guide the visitor onward."
},
"pages": [
{
"route": "/",
"name": "Home",
"priority": "P1",
"purpose": "Create pride and clarity in seconds: who Kanga is, how excellent it is, how to join, and how to explore.",
"sections": "See homepage_spec.",
"content_source": "content/site.json and homepage_spec",
"media": ["the school gate.jpg", "students assembled.jpg", "kanga trophy.webp", "central arena.jpg", "kanga band.jpg", "students in computer lab.jpg"]
},

      {
        "route": "/about",
        "name": "About Overview",
        "priority": "P1",
        "purpose": "Gateway to the About section with a strong summary and routes to each child page.",
        "sections": ["PageHero", "ManifestoSplit (identity statement)", "FactTable (key identifiers)", "Link list to child pages with large type rows", "CTABand"],
        "media": ["administration block.jpg", "students in assembly.jpg"]
      },
      {
        "route": "/about/our-story",
        "name": "Our Story (1985 to today)",
        "priority": "P1",
        "purpose": "Tell the history: 1985 founding, 1986 relocation and Starehe-standard leadership, 8-4-4 era, 2012 National status, 2020 to 2024 expansion, January 2026 Senior School transition.",
        "sections": ["PageHero", "TimelineScroller (each era a line anchor)", "QuoteBlock (founder or principal, if supplied)", "StatsBand (years of excellence, intake, enrolment)", "CTABand"],
        "media": ["the school gate.jpg", "admin block perspective 2.jpg", "students walking infornt of admin block.jpg"],
        "content_notes": "Use the history section of the school info document verbatim as the factual base."
      },
      {
        "route": "/about/vision-mission-values",
        "name": "Vision, Mission and Values",
        "priority": "P1",
        "purpose": "State the motto, vision, mission and four core values.",
        "sections": ["PageHero", "Large serif motto statement 'Excellence and Faithful Service'", "Vision and Mission as two large text columns", "Four values as numbered hairline rows (Academic Excellence and Intellectual Curiosity; Discipline and Personal Accountability; Brotherhood and Continuity; Integrity and Faithful Service)", "CTABand"],
        "media": ["students gathered.jpg"]
      },
      {
        "route": "/about/principals-message",
        "name": "Principal's Message",
        "priority": "P2",
        "purpose": "A personal welcome from the Principal.",
        "sections": ["PageHero", "Portrait + long-form message with pull quote", "Signature block", "CTABand"],
        "media": ["PLACEHOLDER principal portrait"],
        "content_notes": "Owner to supply message and portrait. Current principal per info document: Mr. Michael Ogweno (verify)."
      },
      {
        "route": "/about/founders-legacy",
        "name": "Founder's Legacy",
        "priority": "P2",
        "purpose": "Honour the late Hezekiah Oyugi and the pioneer era including the late Joram Ayoo from Starehe Boys' Centre.",
        "sections": ["PageHero", "Founder narrative", "Pioneer class story (15 pioneers, uniform selection)", "QuoteBlock", "Link to Founder's Park page"],
        "media": ["admin block closeup.jpg", "assembly.jpg"]
      },
      {
        "route": "/about/leadership",
        "name": "Leadership and Board of Management",
        "priority": "P2",
        "purpose": "Introduce the principal, deputy principals, senior staff, BoM and governance bodies (BoM, PA/PTA, Student Council).",
        "sections": ["PageHero", "PeopleGrid (Principal and senior leadership)", "Governance explanation (BoM, PA, Student Council)", "CTABand"],
        "media": ["PLACEHOLDER portraits"]
      },
      {
        "route": "/about/traditions",
        "name": "Traditions, Motto and Uniform",
        "priority": "P2",
        "purpose": "Explain the school's traditions, motto, and the maroon, white and black uniform heritage.",
        "sections": ["PageHero", "Colors explainer (maroon, white, black swatches as plain sharp color blocks with meaning)", "Traditions in editorial rows", "Photo strip"],
        "media": ["students assembled.jpg", "band during assembly.jpg", "students in assembly.jpg"]
      },
      {
        "route": "/about/location",
        "name": "Location and Getting Here",
        "priority": "P2",
        "purpose": "Show where Kanga is and how to reach it.",
        "sections": ["PageHero", "MapBlock", "Directions by road from Kisumu, Kisii, Migori and Nairobi along the Kisii-Migori Highway", "Address and contacts"],
        "media": ["the school gate.jpg", "school bus.jpg"]
      },

      {
        "route": "/academics",
        "name": "Academics Overview",
        "priority": "P1",
        "purpose": "Present academic rigor and results with routes to pathways, departments and KCSE.",
        "sections": ["PageHero", "ManifestoSplit (academic philosophy)", "StatsBand (KCSE mean score, direct university entry rate)", "PathwaysList", "Link rows to Departments, KCSE Results, Guidance, Library and Laboratories", "CTABand"],
        "media": ["students in computer lab.jpg", "kanga students lin library.jpg", "kanga trophy.webp"]
      },
      {
        "route": "/academics/senior-school-pathways",
        "name": "Senior School Pathways Overview (CBE Grades 10 to 12)",
        "priority": "P1",
        "purpose": "Explain the CBE Senior School transition and the three pathways.",
        "sections": ["PageHero", "Explainer of Grades 10 to 12 and Cluster 1 status", "PathwaysList", "Note on continuing 8-4-4 Form 3 and Form 4 classes in 2026", "CTABand to Admissions"],
        "media": ["students in computer lab.jpg"]
      },
      {
        "route": "/academics/pathways/stem",
        "name": "STEM Pathway",
        "priority": "P2",
        "purpose": "Describe Pure Sciences (Physics, Chemistry, Biology), Applied Sciences and Technology (Computer Studies, ICT, Agriculture, Engineering tracks), and Advanced Mathematics.",
        "sections": ["PageHero", "Three subject groups as hairline rows", "Laboratories and computer lab feature", "Student innovation (Science and Engineering Fair)", "CTABand"],
        "media": ["students in computer lab.jpg"]
      },
      {
        "route": "/academics/pathways/social-sciences",
        "name": "Social Sciences Pathway",
        "priority": "P2",
        "purpose": "Describe Humanities and Citizenship (History and Government, Geography, CRE/Religious Studies), Languages and Literature (English, Kiswahili, Foreign Languages), and Business Studies and Economics.",
        "sections": ["PageHero", "Subject groups", "Debate and journalism link", "CTABand"],
        "media": ["students seated.jpg", "kanga students lin library.jpg"]
      },
      {
        "route": "/academics/pathways/arts-sports-science",
        "name": "Arts and Sports Science Pathway",
        "priority": "P2",
        "purpose": "Describe Performing Arts (Music, Drama, Film and Theatre), Visual Arts, and Physical Education and Competitive Sports Science.",
        "sections": ["PageHero", "Subject groups", "Link to Music and Choir, Drama and Film, Sports pages", "CTABand"],
        "media": ["kanga band.jpg", "band portrait.jpg", "central arena.jpg"]
      },
      {
        "route": "/academics/departments",
        "name": "Departments Index",
        "priority": "P2",
        "purpose": "Directory of six academic departments.",
        "sections": ["PageHero", "Large-type list of six departments with one-line descriptions and arrows", "CTABand"],
        "media": ["students seated.jpg"]
      },
      { "route": "/academics/departments/mathematics", "name": "Department of Mathematics", "priority": "P3", "purpose": "Department overview, subjects offered, approach, results highlights.", "sections": ["PageHero", "Overview", "Subjects", "Staff (if supplied)", "Link back to Departments"], "media": ["students seated.jpg"] },
      { "route": "/academics/departments/sciences", "name": "Department of Sciences (Biology, Chemistry, Physics)", "priority": "P3", "purpose": "Department overview and laboratories.", "sections": ["PageHero", "Overview", "Subjects", "Laboratory facilities", "Link back"], "media": ["students in computer lab.jpg"] },
      { "route": "/academics/departments/languages", "name": "Department of Languages (English and Kiswahili)", "priority": "P3", "purpose": "Department overview, literature, public speaking, debate.", "sections": ["PageHero", "Overview", "Subjects", "Link to Debate and Journalism clubs", "Link back"], "media": ["kanga students lin library.jpg"] },
      { "route": "/academics/departments/humanities", "name": "Department of Humanities (History, Geography, CRE)", "priority": "P3", "purpose": "Department overview.", "sections": ["PageHero", "Overview", "Subjects", "Link back"], "media": ["students at county assembly tour.jpg", "students county assembly tour 2.jpg"] },
      { "route": "/academics/departments/technical-applied-sciences", "name": "Department of Technical and Applied Sciences (Computer Studies, Business Studies, Agriculture)", "priority": "P3", "purpose": "Department overview and ICT facilities.", "sections": ["PageHero", "Overview", "Subjects", "ICT facilities", "Link back"], "media": ["students in computer lab.jpg"] },
      { "route": "/academics/departments/guidance-counselling", "name": "Department of Guidance, Counselling and Career Mentorship", "priority": "P3", "purpose": "Department overview, services, and mentorship.", "sections": ["PageHero", "Overview", "Services", "Link to the student-facing Guidance and Counselling page"], "media": ["students gathered.jpg"] },
      {
        "route": "/academics/kcse-results",
        "name": "KCSE Results and Performance",
        "priority": "P1",
        "purpose": "Show the academic track record transparently.",
        "sections": ["PageHero", "StatsBand (mean score, direct university entry)", "Multi-year performance table 2020 to 2025 (FactTable style) and optional simple sharp-cornered bar/line chart in maroon", "Grade distribution highlights per year", "How to verify a candidate's result via KNEC SMS code 20076 using school KNEC code 44700006 plus the candidate's index number", "Notes flagged verify:true for 2024 and 2020 gaps", "CTABand"],
        "media": ["kanga trophy.webp", "students celebrating.jpg"],
        "content_notes": "Use the performance table from the info document exactly. Where candidate count or mean is missing show an en dash."
      },
      {
        "route": "/academics/guidance-counselling",
        "name": "Guidance, Counselling and Career Mentorship",
        "priority": "P3",
        "purpose": "Student and parent-facing programme page on counselling, career mentorship and alumni mentorship through KOBA.",
        "sections": ["PageHero", "Programme description", "Alumni mentorship link", "Confidentiality and safeguarding note", "CTABand"],
        "media": ["students gathered.jpg"]
      },
      {
        "route": "/academics/library-laboratories",
        "name": "Library and Laboratories",
        "priority": "P3",
        "purpose": "Show learning resources: central library, science labs, computer lab.",
        "sections": ["PageHero", "Library feature", "Science laboratories feature", "Computer lab feature", "CTABand"],
        "media": ["kanga students lin library.jpg", "students in computer lab.jpg"]
      },

      {
        "route": "/admissions",
        "name": "Admissions Overview",
        "priority": "P1",
        "purpose": "Make joining Kanga feel clear and achievable.",
        "sections": ["PageHero", "ManifestoSplit (merit-based admission, national intake)", "Process in 4 numbered steps (hairline rows)", "StatsBand (400+ students admitted annually, all 47 counties)", "Links to how to join, fees, visit, FAQs", "CTABand"],
        "media": ["students assembled.jpg", "the school gate.jpg"]
      },
      {
        "route": "/admissions/how-to-join",
        "name": "How to Join Kanga (Grade 10 Placement)",
        "priority": "P1",
        "purpose": "Explain placement via the Ministry of Education centralised system (KJSEA Grade 9 transition into Grade 10), merit-based selection, national intake, and what to do after placement.",
        "sections": ["PageHero", "Step-by-step timeline", "Reporting guidelines (placeholder)", "Admissions enquiry form (-> /api/admissions-enquiry)", "FAQ excerpt"],
        "media": ["students walking infornt of admin block.jpg"],
        "content_notes": "State plainly that placement is by the MoE system, not by direct application to the school, unless the owner says otherwise."
      },
      {
        "route": "/admissions/fees-requirements",
        "name": "Fees and Requirements",
        "priority": "P1",
        "purpose": "Show the fee structure and required items for new students.",
        "sections": ["PageHero", "FactTable: gazetted annual cap approx. Ksh 75,798; parent-paid approx. Ksh 53,000 to 53,554 after subsidy (verify:true)", "Notes on annual MoE circulars and PTA/uniform levies", "Accounts office hours", "KOBA bursary and material support with availability and application details confirmed directly", "Defer downloadable fee structure and requirements until approved files are supplied; omit unsourced payment instructions"],
        "media": ["administration block.jpg"]
      },
      {
        "route": "/admissions/visit-open-days",
        "name": "Visit Us and Open Days",
        "priority": "P2",
        "purpose": "Invite prospective parents and students to visit.",
        "sections": ["PageHero", "Visit guidelines", "Upcoming open days (from events collection)", "Visit booking form (-> /api/visit-booking)", "MapBlock"],
        "media": ["admin block perspective 2.jpg"]
      },
      {
        "route": "/admissions/faqs",
        "name": "Parents' FAQs",
        "priority": "P2",
        "purpose": "Answer common questions: placement, fees, boarding, visitors, health, uniform, special needs (regular boarding school, general welfare and counselling provided).",
        "sections": ["PageHero", "Searchable FAQAccordion grouped by topic using supplied FAQ content", "CTABand (contact)"],
        "media": []
      },

      {
        "route": "/student-life",
        "name": "Student Life Overview",
        "priority": "P1",
        "purpose": "Show brotherhood, discipline and opportunity beyond the classroom.",
        "sections": ["PageHero", "Photo essay using available campus, learning, music and school-bus images", "Large-type link rows to each Student Life page", "QuoteBlock (student voice, placeholder)", "CTABand"],
        "media": ["students celebrating.jpg", "band during assembly.jpg", "central arena.jpg"]
      },
      { "route": "/student-life/boarding", "name": "Boarding Life", "priority": "P2", "purpose": "Describe dormitories, dining, daily routine, housekeeping, visiting days.", "sections": ["PageHero", "A day in the life timeline (placeholder routine)", "Dormitories (over 1,530 boarders)", "Dining hall", "Rules and visiting (placeholder)"], "media": ["students seated.jpg", "students gathered.jpg"] },
      { "route": "/student-life/clubs-societies", "name": "Clubs and Societies", "priority": "P2", "purpose": "List clubs: KRA Tax Club / Tax Ambassadors, Debate, Journalism, Scouting, Red Cross, Christian Union, Catholic Action, SDA fellowship.", "sections": ["PageHero", "Hairline list of clubs with one-line descriptions", "Feature: KRA regional mentor institution", "CTABand"], "media": ["students at county assembly tour.jpg", "students county assembly tour 2.jpg"] },
      { "route": "/student-life/music-choir", "name": "Music and Choir", "priority": "P2", "purpose": "Showcase the choir and band, Kenya National Music Festivals participation, and the 'Ni Bure / The Narrow Gate' productions (verify naming).", "sections": ["PageHero", "Choir story", "Band feature", "Achievements", "Video embed (placeholder)"], "media": ["kanga band.jpg", "band portrait.jpg", "band during assembly.jpg"] },
      { "route": "/student-life/drama-film", "name": "Drama and Film", "priority": "P3", "purpose": "Regional and national Kenya Schools and Colleges Drama and Film Festivals.", "sections": ["PageHero", "Programme overview", "Achievements (placeholder)", "Gallery"], "media": ["students celebrating.jpg"] },
      { "route": "/student-life/sports-athletics", "name": "Sports and Athletics", "priority": "P2", "purpose": "Football, rugby, basketball, volleyball, handball, track and field; Nyanza Regional participation.", "sections": ["PageHero", "Sports list as hairline rows", "Central Arena feature", "Achievements (placeholder)"], "media": ["central arena.jpg", "central aren aportrait.jpg"] },
      { "route": "/student-life/science-engineering", "name": "Science and Engineering", "priority": "P3", "purpose": "KSEF participation and STEM innovation.", "sections": ["PageHero", "KSEF overview", "Student innovations (placeholder)", "Link to STEM pathway"], "media": ["students in computer lab.jpg"] },
      { "route": "/student-life/student-leadership", "name": "Student Leadership", "priority": "P3", "purpose": "Student Council, prefects, leadership formation.", "sections": ["PageHero", "Structure explainer", "Leadership values", "CTABand"], "media": ["students assembled.jpg"] },
      { "route": "/student-life/spiritual-life", "name": "Spiritual Life", "priority": "P3", "purpose": "Christian Union, Catholic Action, SDA fellowships and inclusive spiritual support.", "sections": ["PageHero", "Fellowships list", "Chaplaincy (placeholder)"], "media": ["students seated.jpg"] },
      { "route": "/student-life/health-welfare-safeguarding", "name": "Health, Welfare and Safeguarding", "priority": "P2", "purpose": "Reassure parents on health, counselling, discipline and child protection.", "sections": ["PageHero", "Health services (placeholder)", "Counselling", "Safeguarding commitments with link to /child-protection", "Contacts"], "media": [] },

      {
        "route": "/campus",
        "name": "Campus Overview",
        "priority": "P1",
        "purpose": "Show the physical setting in South Kamagambo, Rongo, along the Kisii-Migori Highway.",
        "sections": ["PageHero", "Full-bleed photo with intro", "Links to Facilities, Founder's Park, Gallery", "MapBlock summary"],
        "media": ["the school gate.jpg", "gate at night.jpg", "administration block.jpg"]
      },
      { "route": "/campus/facilities", "name": "Facilities", "priority": "P2", "purpose": "Multi-storey classroom blocks, science and computer labs, library, dining hall, dormitories, administration block, central arena.", "sections": ["PageHero", "Facility rows with large images and short text", "CTABand"], "media": ["admin block closeup.jpg", "admin block perspective 2.jpg", "central arena.jpg", "kanga students lin library.jpg"] },
      { "route": "/campus/founders-park", "name": "Founder's Park", "priority": "P3", "purpose": "The ceremonial landmark where assemblies, stakeholder forums and public tender openings are held.", "sections": ["PageHero", "History and purpose", "Photo gallery"], "media": ["assembly.jpg", "students in assembly.jpg"] },
      { "route": "/campus/gallery-virtual-tour", "name": "Gallery and Virtual Tour", "priority": "P3", "purpose": "A scroll-led photo tour of the campus; optional 360 embed later.", "sections": ["PageHero", "GalleryGrid with lightbox", "Virtual tour placeholder"], "media": ["gate at night.jpg", "central arena.jpg", "administration block.jpg", "the school gate.jpg"] },

      {
        "route": "/alumni",
        "name": "KOBA Overview",
        "priority": "P1",
        "purpose": "Introduce the Kanga Old Boys Association: 'One Brotherhood. One Legacy. Lifelong Impact.'",
        "sections": ["PageHero", "Vision statement", "Core pillars as large-type rows", "AlumniBand", "Link to external portal koba.co.ke and email info@koba.co.ke"],
        "media": ["students celebrating.jpg"]
      },
      { "route": "/alumni/student-access-support", "name": "Student Access Support", "priority": "P3", "purpose": "Discreet bursary and material assistance ensuring vulnerable students do not drop out.", "sections": ["PageHero", "How it works", "How to give", "Confidentiality note"], "media": [] },
      { "route": "/alumni/merit-awards", "name": "Academic Merit Recognition", "priority": "P3", "purpose": "Awards and post-secondary readiness mentorship for top KCSE and Senior School candidates.", "sections": ["PageHero", "Awards overview", "Past recipients (placeholder)"], "media": ["kanga trophy.webp"] },
      { "route": "/alumni/notable-alumni", "name": "Notable Alumni", "priority": "P3", "purpose": "Celebrate alumni across engineering, medicine, law, finance, academia, public service and enterprise. Example: Eng. Joseph Kajwang' (KACE Class of 1987 to 1988; verify permission).", "sections": ["PageHero", "PeopleGrid or editorial list", "Submit an alumni story CTA"], "media": ["PLACEHOLDER alumni portraits"] },
      { "route": "/alumni/events-networking", "name": "Alumni Events and Networking", "priority": "P3", "purpose": "Promote events such as the annual KOBA Madaraka Day Networking and Mentorship Forum, and job/internship circulation.", "sections": ["PageHero", "Upcoming events (from events collection filtered by alumni)", "Networking and mentorship explainer"], "media": ["students gathered.jpg"] },
      { "route": "/alumni/get-involved", "name": "Give Back and Get Involved", "priority": "P3", "purpose": "Convert alumni to members and donors.", "sections": ["PageHero", "Ways to help", "Join form (-> /api/alumni-join or external KOBA link)", "Contact"], "media": [] },

      {
        "route": "/news",
        "name": "News",
        "priority": "P2",
        "purpose": "Listing of school news.",
        "sections": ["PageHero", "Featured article with large image", "Chronological list with hairline separators", "Pagination (plain text)"],
        "media": ["students celebrating.jpg"]
      },
      { "route": "/news/[slug]", "name": "News Article Template", "priority": "P2", "purpose": "Single article page.", "sections": ["Article hero", "Body (MDX)", "Related articles", "Share links as plain text"], "media": ["per article"] },
      { "route": "/events", "name": "Events", "priority": "P2", "purpose": "Upcoming and past events listing with category filters as plain text tabs.", "sections": ["PageHero", "Upcoming list", "Past list"], "media": [] },
      { "route": "/events/[slug]", "name": "Event Template", "priority": "P2", "purpose": "Single event page with date, venue, description, add-to-calendar link; Event JSON-LD.", "sections": ["Event hero", "Details FactTable", "Body", "CTA"], "media": ["per event"] },
      { "route": "/gallery/photos", "name": "Photo Gallery", "priority": "P3", "purpose": "Albums of school photos.", "sections": ["PageHero", "Album index", "GalleryGrid with lightbox"], "media": ["all suitable images"] },
      { "route": "/gallery/videos", "name": "Video Gallery", "priority": "P3", "purpose": "Embedded videos (load on click, privacy-friendly).", "sections": ["PageHero", "Video list with poster images", "Click-to-load embeds"], "media": ["posters from Media"] },

      { "route": "/community", "name": "Community Overview", "priority": "P3", "purpose": "Gateway to Parents and PTA, Partners, Careers and Tenders.", "sections": ["PageHero", "Large-type link rows"], "media": ["students walking infornt of admin block.jpg"] },
      { "route": "/community/parents-pta", "name": "Parents and PTA", "priority": "P3", "purpose": "Parent engagement, PTA structure, meeting calendar, communication channels.", "sections": ["PageHero", "PTA role", "Calendar (from events)", "Contact"], "media": ["students assembled.jpg"] },
      { "route": "/community/partners-sponsors", "name": "Partners and Sponsors", "priority": "P3", "purpose": "Recognise partners (for example KRA mentor programme) and invite new ones.", "sections": ["PageHero", "Partner list (plain text logos in grayscale if supplied)", "Partner with us CTA"], "media": [] },
      { "route": "/community/careers", "name": "Careers and Vacancies", "priority": "P3", "purpose": "List current vacancies.", "sections": ["PageHero", "Vacancy list with hairlines", "How to apply"], "media": [] },
      { "route": "/community/careers/[slug]", "name": "Vacancy Template", "priority": "P3", "purpose": "Single vacancy page with JobPosting JSON-LD.", "sections": ["Header", "Description", "Requirements", "How to apply"], "media": [] },
      { "route": "/community/tenders", "name": "Tenders and Procurement", "priority": "P2", "purpose": "Publish tender notices as an active public procuring entity; link to the Public Procurement Information Portal (tenders.go.ke).", "sections": ["PageHero", "Active tenders list (reference, title, closing date, status)", "Downloadable documents (DocumentList)", "Procurement contact", "Link to tenders.go.ke"], "media": [] },
      { "route": "/community/tenders/[slug]", "name": "Tender Template", "priority": "P3", "purpose": "Single tender page.", "sections": ["Header and meta", "Details", "Documents", "Contact"], "media": [] },

      {
        "route": "/contact",
        "name": "Contact and Enquiries",
        "priority": "P1",
        "purpose": "Make it easy to reach the school.",
        "sections": ["PageHero", "ContactBlock: phones 0713 433 891, 059-44032, 059-42055; email kanganationalschool@gmail.com; PO Box 4 - 40404, Rongo (verify)", "Enquiry form (-> /api/contact)", "Office hours", "Link to Directions"],
        "media": ["the school gate.jpg"]
      },
      { "route": "/contact/directions", "name": "Directions and Map", "priority": "P2", "purpose": "How to get to the school with a map and road directions.", "sections": ["PageHero", "MapBlock", "Directions from Kisumu, Kisii, Migori, Nairobi", "Parking and visitor entry notes (placeholder)"], "media": ["the school gate.jpg", "school bus.jpg"] },

      { "route": "/privacy", "name": "Privacy Policy", "priority": "P2", "purpose": "Data protection notice aligned with Kenya's Data Protection Act.", "sections": ["Simple long-form legal layout (no scroll line)"], "media": [] },
      { "route": "/terms", "name": "Terms of Use", "priority": "P3", "purpose": "Site terms.", "sections": ["Long-form legal layout"], "media": [] },
      { "route": "/child-protection", "name": "Child Protection and Safeguarding Policy", "priority": "P2", "purpose": "Public safeguarding commitment and reporting contacts.", "sections": ["Long-form legal layout", "Reporting contacts"], "media": [] },
      { "route": "/accessibility", "name": "Accessibility Statement", "priority": "P3", "purpose": "Commitment to WCAG 2.2 AA and how to report issues.", "sections": ["Long-form layout"], "media": [] },
      { "route": "/search", "name": "Search", "priority": "P3", "purpose": "Site search across published page content and supplied FAQs; defer news and events until those content collections exist.", "sections": ["Search input", "Results list"], "media": [] },
      { "route": "not-found", "name": "404 Page", "priority": "P2", "purpose": "On-brand not-found page with helpful links.", "sections": ["Large 404 numeral in serif", "Short message", "Links to Home, Admissions, Contact"], "media": ["gate at night.jpg"] }
    ]

},

"homepage_spec": {
"goal": "A cinematic, scroll-led introduction to Kanga that makes visitors feel pride, trust and curiosity, then channels them to Admissions, Academics, and KOBA.",
"data_theme_sequence": "Hero (dark overlay) -> Manifesto (white) -> Stats (black) -> Pathways (paper) -> Quote (white) -> Life in Kanga (white) -> News (paper) -> Alumni (maroon-deep) -> CTA (black) -> Footer (black)",
"sections": [
{
"id": "hero",
"name": "Hero Statement",
"layout": "Full-viewport school image carousel with a dark gradient concentrated in the lower third. Center 'Kanga School' above the one-line motto 'Excellence and Faithful Service'. Put Admissions at the bottom-left and Explore Academics at the bottom-right, with the scroll cue centered above them.",
"headline_options": ["Kanga School / Excellence and Faithful Service"],
"animation": ["Image crossfades and slowly scales as the user scrolls", "One left-rail section segment begins to draw as the user scrolls"],
"media": ["the school gate.jpg", "students assembled.jpg"]
},
{
"id": "manifesto",
"name": "Manifesto Split",
"layout": "Mirrors the Brentwood reference structure: very large headline on the left (maroon or ink), small supporting paragraph beneath, two buttons; on the right a serif pull quote block with large maroon quote glyph, attribution and short maroon rule.",
"copy_basis": "School vision and mission from the info document. Quote from founder or principal when supplied.",
"buttons": ["Our Story", "Admissions"],
"animation": ["Headline reveal by line", "Quote fades up", "Scroll line touches the headline underside and the quote block (anchors), triggering hairline draw-in"]
},
{
"id": "stats",
"name": "Stats Band",
"layout": "Black full-bleed band. 4 big serif numerals with plain labels: 1985 (founded), 2012 (National status), 1,530+ (students), 400+ (admitted annually). Optional fifth: 9.4 KCSE mean (2025; verify).",
"animation": ["Count-up on enter", "Hairline dividers draw in", "Scroll line turns white while crossing"]
},
{
"id": "pathways",
"name": "Pathways",
"layout": "Three full-width ruled rows: 01 STEM, 02 Social Sciences, 03 Arts and Sports Science. On hover an image slides in on the right (desktop); on touch devices an image sits beneath each row.",
"animation": ["Rows reveal with stagger", "Each row is a line anchor; line touches the row top rule"],
"media": ["students in computer lab.jpg", "kanga students lin library.jpg", "kanga band.jpg"]
},
{
"id": "results",
"name": "Results Highlight",
"layout": "Large oversized serif statement such as '9.4 mean score. 98 percent direct university entry.' (use verified figures only) beside the trophy photo, with link to KCSE Results.",
"animation": ["Image clip reveal", "Number count-up"],
"media": ["kanga trophy.webp"]
},
{
"id": "life",
"name": "Life at Kanga",
"layout": "Asymmetric image mosaic of 4 to 5 photos (band, arena, assembly, county assembly tour) with a headline and link rows to Boarding, Music, Sports, Clubs.",
"animation": ["Staggered image clip reveals", "Subtle parallax on two images"],
"media": ["band during assembly.jpg", "central arena.jpg", "students in assembly.jpg", "students at county assembly tour.jpg", "students celebrating.jpg"]
},
{
"id": "news",
"name": "News and Events",
"layout": "Latest three news items: one featured large, two as text rows; plus next upcoming event as a plain text row with date.",
"content_source": "content/news and content/events",
"animation": ["Row top rules draw in independently of the scroll line"]
},
{
"id": "motto_marquee",
"name": "Motto Marquee",
"layout": "Single slow-moving line of outlined large type: EXCELLENCE AND FAITHFUL SERVICE. Used once.",
"animation": ["Horizontal marquee with scroll-velocity influence"]
},
{
"id": "alumni",
"name": "KOBA Alumni Band",
"layout": "Maroon-deep full-bleed section. Tagline 'One Brotherhood. One Legacy. Lifelong Impact.' Three plain text pillars (Student Access Support, Academic Merit Recognition, Career Networking) separated by hairlines. Button to KOBA overview and external koba.co.ke.",
"animation": ["Line turns white", "Pillars reveal in sequence"]
},
{
"id": "cta",
"name": "Join Us CTA",
"layout": "Black full-bleed. Large headline 'Join the brotherhood.' Buttons: How to Join, Book a Visit.",
"animation": ["The section line fills as the user scrolls; the headline reveal is independent of the line."]
}
],
"reserved_animation_slots": [
{ "slot": "ANIM-2", "status": "awaiting_user_input" },
{ "slot": "ANIM-3", "status": "awaiting_user_input" }
]
},

"content_model": {
"storage": "Files under /content, accessed only through /lib/content functions so a CMS can replace them later.",
"collections": {
"site": { "file": "content/site.json", "fields": ["name", "shortName", "officialName", "motto", "vision", "mission", "values[]", "address", "poBox", "phones[]", "email", "officeHours", "socials[]", "koba{url,email,tagline}", "identifiers{knecCode,uic,founded,nationalStatusYear,cbeTransition}", "verifyFlags{}"] },
"pages": { "format": "MDX or JSON", "fields": ["slug", "title", "description", "heroImage", "heroAlt", "eyebrow", "intro", "sections[]", "showScrollLine", "updatedAt"] },
"news": { "format": "MDX", "fields": ["slug", "title", "date", "category", "excerpt", "coverImage", "coverAlt", "author", "body", "featured"] },
"events": { "format": "MDX", "fields": ["slug", "title", "startDate", "endDate", "venue", "category (open-day, academic, alumni, sports, culture)", "summary", "body", "registrationLink", "coverImage"] },
"tenders": { "format": "MDX or JSON", "fields": ["slug", "reference", "title", "category (goods, works, services)", "publishDate", "closingDate", "status (open, closed, awarded)", "summary", "documents[]{label,file,size}", "contact"] },
"vacancies": { "format": "MDX or JSON", "fields": ["slug", "title", "department", "type", "closingDate", "description", "requirements[]", "howToApply"] },
"departments": { "format": "JSON", "fields": ["slug", "name", "summary", "subjects[]", "head", "image"] },
"people": { "format": "JSON", "fields": ["name", "role", "group (leadership, bom, staff)", "photo", "bio"] },
"alumni": { "format": "JSON", "fields": ["name", "classYear", "profession", "photo", "summary", "permissionConfirmed"] },
"faqs": { "format": "JSON", "fields": ["question", "answer", "group"] },
"gallery": { "format": "JSON", "fields": ["album", "images[]{file,alt,caption}", "videos[]{provider,id,title,poster}"] },
"kcse": { "format": "JSON", "fields": ["year", "candidates", "meanScore", "meanGrade", "universityTransitionRate", "highlights", "verify"] },
"timeline": { "format": "JSON", "fields": ["year", "title", "body", "image"] }
},
"seed_data_notes": {
"kcse_seed": [
{ "year": 2025, "candidates": 497, "meanScore": "9.40 to 9.43", "meanGrade": "B", "universityTransitionRate": "96.6% to 98% (480/497 direct entry)", "highlights": "27 A (plain), 108 A-, 123 B+, 119 B; lowest grade D+ (3 students)" },
{ "year": 2024, "candidates": null, "meanScore": "9.2985 (approx. 9.29)", "meanGrade": "B", "universityTransitionRate": "95%+", "highlights": "Ranked about #28 to #33 nationally among public schools", "verify": true },
{ "year": 2023, "candidates": 303, "meanScore": "9.206 to 9.21", "meanGrade": "B", "universityTransitionRate": "95.38% (289/303)", "highlights": "4 A, 57 A-, 69 B+, 72 B, 72 B-, 45 C+; zero D or E" },
{ "year": 2022, "candidates": 361, "meanScore": "9.9721", "meanGrade": "B+", "universityTransitionRate": "98.06% (354/361)", "highlights": "49 A (plain); one of the highest cohorts in school history" },
{ "year": 2021, "candidates": 409, "meanScore": "9.2445", "meanGrade": "B", "universityTransitionRate": "91.4% (374/409)", "highlights": "Strong rebound during post-pandemic compressed calendar" },
{ "year": 2020, "candidates": null, "meanScore": "9.05", "meanGrade": "B", "universityTransitionRate": "90%+", "highlights": "Sustained 9.0+ national school benchmark" }
],
"timeline_seed": [
{ "year": "1985", "title": "A school is founded", "body": "Established through the initiative of the late Hezekiah Oyugi, then Permanent Secretary in the Office of the President (Internal Security). The first cohort of about 15 pioneer students was admitted before permanent structures were complete." },
{ "year": "1986", "title": "Home at Kamagambo", "body": "Relocation to the permanent campus in South Kamagambo, Rongo. Pioneers help shape traditions, including the uniform. The late Joram Ayoo, recruited from Starehe Boys' Centre, becomes the first substantive principal and the school tops regional O-Level and A-Level mock examinations in its first year." },
{ "year": "Late 1980s to 2011", "title": "A regional powerhouse", "body": "O-Level (KCE) and A-Level (KACE) programmes, then a smooth transition into Kenya's 8-4-4 system, with consistent academic leadership in Migori County and Nyanza." },
{ "year": "2012", "title": "National School status", "body": "Elevated by the Ministry of Education in recognition of sustained academic excellence, infrastructure growth and national cohesion. Admits top performers from all 47 counties." },
{ "year": "2020 to 2024", "title": "Growth and modernisation", "body": "Under Chief Principal Dr. Reuben O. Kodiango and then Principal Mr. Michael Ogweno, enrolment grows beyond 1,530 with new classroom blocks, dormitories and modernised procurement." },
{ "year": "January 2026", "title": "Senior School", "body": "Transition into Kanga Senior School (Cluster 1) under the Competency-Based Education rollout, admitting the inaugural Grade 10 cohort alongside continuing 8-4-4 Form 3 and Form 4 classes." }
]
}
},

"media_inventory": {
"source_folder": "kanga/Media",
"rules": [
"Never modify originals in kanga/Media. Process copies into site/public/media with a build script.",
"Generate responsive sizes (640, 960, 1440, 2200 wide) in AVIF and WebP, plus a tiny blurred base64 placeholder for each (placeholder only, no visible blur effect on page).",
"Rename processed files to kebab-case slugs (see rename_map). Keep a media manifest at content/media.json with slug, original filename, width, height, alt text, focal point (x,y), and suggested usages.",
"Create alt text from the file's descriptive name, then improve for human readability.",
"The agent must open each image to confirm its content and orientation, then record the focal point and whether it is suitable for hero (landscape, high resolution, dark enough for overlay).",
"The three files with numeric Facebook-style names are unlabelled: inspect them, describe them, and propose a slug before using. Do not assume content.",
"Flag any low-resolution image (under 1600px wide) as not suitable for full-bleed hero use."
],
"files": [
{ "original": "672673506_2878740569131096_6237661530729271633_n.jpg", "slug": "TBD-after-inspection-01", "usage": "unknown; inspect first" },
{ "original": "684161298_122179346324926808_2443492478601174599_n.jpg", "slug": "TBD-after-inspection-02", "usage": "unknown; inspect first" },
{ "original": "684270420_122179346156926808_8669387127673858058_n.jpg", "slug": "TBD-after-inspection-03", "usage": "unknown; inspect first" },
{ "original": "admin block closeup.jpg", "slug": "admin-block-closeup", "usage": ["campus/facilities", "founders-legacy"] },
{ "original": "admin block perspective 2.jpg", "slug": "admin-block-perspective", "usage": ["about/our-story", "campus/facilities", "visit-open-days"] },
{ "original": "administration block.jpg", "slug": "administration-block", "usage": ["campus", "admissions/fees-requirements", "about"] },
{ "original": "assembly.jpg", "slug": "assembly", "usage": ["founders-legacy", "campus/founders-park"] },
{ "original": "band during assembly.jpg", "slug": "band-during-assembly", "usage": ["home life section", "student-life/music-choir", "traditions"] },
{ "original": "band portrait.jpg", "slug": "band-portrait", "usage": ["student-life/music-choir", "pathways/arts-sports-science"] },
{ "original": "central arena portrait (file: central aren aportrait.jpg)", "slug": "central-arena-portrait", "usage": ["student-life/sports-athletics"], "note": "Original filename has a typo; handle exactly as 'central aren aportrait.jpg'." },
{ "original": "central arena.jpg", "slug": "central-arena", "usage": ["home life section", "campus/facilities", "sports-athletics", "gallery"] },
{ "original": "gate at night.jpg", "slug": "gate-at-night", "usage": ["campus", "404 page", "gallery", "possible alternate hero"] },
{ "original": "kanga band.jpg", "slug": "kanga-band", "usage": ["student-life/music-choir", "home pathways row (Arts)"] },
{ "original": "kanga students lin library.jpg", "slug": "kanga-students-in-library", "usage": ["academics", "library-laboratories", "social-sciences", "home pathways row"], "note": "Original filename has a typo ('lin')." },
{ "original": "kanga trophy.webp", "slug": "kanga-trophy", "usage": ["home results highlight", "academics", "kcse-results", "merit-awards"] },
{ "original": "school bus.jpg", "slug": "school-bus", "usage": ["about/location", "contact/directions"] },
{ "original": "students assembled.jpg", "slug": "students-assembled", "usage": ["home hero alternate", "about/traditions", "admissions", "student-leadership", "parents-pta"] },
{ "original": "students at county assembly tour.jpg", "slug": "students-county-assembly-tour-1", "usage": ["clubs-societies", "humanities department", "home life section"] },
{ "original": "students celebrating.jpg", "slug": "students-celebrating", "usage": ["home life section", "kcse-results", "student-life overview", "news", "alumni"] },
{ "original": "students county assembly tour 2.jpg", "slug": "students-county-assembly-tour-2", "usage": ["clubs-societies", "humanities department"] },
{ "original": "students gathered.jpg", "slug": "students-gathered", "usage": ["vision-mission-values", "boarding", "guidance-counselling", "alumni/events"] },
{ "original": "students in assembly.jpg", "slug": "students-in-assembly", "usage": ["about", "founders-park", "home life section"] },
{ "original": "students in computer lab.jpg", "slug": "students-in-computer-lab", "usage": ["academics", "stem pathway", "home pathways row", "technical-applied-sciences"] },
{ "original": "students seated.jpg", "slug": "students-seated", "usage": ["departments", "boarding", "spiritual-life", "social-sciences"] },
{ "original": "students walking infornt of admin block.jpg", "slug": "students-walking-admin-block", "usage": ["about/our-story", "how-to-join", "community"], "note": "Original filename has a typo ('infornt')." },
{ "original": "the school gate.jpg", "slug": "the-school-gate", "usage": ["home hero", "campus", "contact", "about/location", "our-story"] }
],
"hero_candidates": ["the-school-gate", "students-assembled", "gate-at-night", "central-arena"],
"gaps_to_request_from_owner": ["Dormitories", "Dining hall", "Science laboratories", "Classrooms", "Sports action shots", "Choir performance", "Uniform detail", "Principal and staff portraits", "Alumni portraits", "Aerial campus shot", "Short hero video loop (optional, 10 to 15 seconds, muted, under 4 MB)"]
},

"forms_and_api": {
"general_rules": [
"Server-side validation with zod; client-side validation for UX.",
"Honeypot field named 'website' (hidden), minimum 3-second time-to-submit check, and rate limit of 5 requests per IP per 10 minutes.",
"Return generic JSON { ok: boolean, message?: string, errors?: {} }.",
"Never expose SMTP credentials; all secrets via env.",
"Accessible forms: visible labels, error text linked via aria-describedby, success message in an aria-live region.",
"Form styling follows the design system: sharp inputs with a 1px ink bottom border or full hairline box, no radius, no soft focus glows; focus state is a 2px maroon outline offset 2px.",
"Consent line linking to the Privacy Policy on every form."
],
"endpoints": [
{ "route": "/api/contact", "method": "POST", "fields": ["name", "email", "phone", "subject", "message", "consent"], "sends_to": "CONTACT_TO_EMAIL" },
{ "route": "/api/admissions-enquiry", "method": "POST", "fields": ["parentName", "email", "phone", "studentName (optional)", "kjseaIndex (optional)", "county", "message", "consent"], "sends_to": "ADMISSIONS_TO_EMAIL" },
{ "route": "/api/visit-booking", "method": "POST", "fields": ["name", "email", "phone", "preferredDate", "numberOfVisitors", "notes", "consent"], "sends_to": "ADMISSIONS_TO_EMAIL" },
{ "route": "/api/alumni-join", "method": "POST", "fields": ["name", "classYear", "email", "phone", "profession", "interests[]", "consent"], "sends_to": "KOBA contact (info@koba.co.ke, configurable)" },
{ "route": "/api/newsletter", "method": "POST", "fields": ["email", "consent"], "note": "Optional. Include only if the owner wants a newsletter." },
{ "route": "/api/search", "method": "GET", "note": "Query a prebuilt JSON search index generated at build time." }
],
"confirmation_emails": "Optional auto-reply to the sender with a plain, on-brand text email."
},

"seo_accessibility_performance": {
"seo": [
"Unique title and description for every page.",
"Open Graph and Twitter images: generated per page template with maroon background, serif title, wordmark (use Next.js opengraph-image).",
"sitemap.ts and robots.ts.",
"JSON-LD: EducationalOrganization (name, address, telephone, email, founding date 1985, sameAs), BreadcrumbList on inner pages, NewsArticle, Event, FAQPage, JobPosting.",
"Canonical URLs, hreflang not required (English only; Kiswahili optional later).",
"Local SEO keywords: Kanga High School, Kanga Senior School, national school Migori, boarding school Rongo, Cluster 1 school Kenya."
],
"accessibility": [
"WCAG 2.2 AA minimum.",
"Semantic landmarks, skip-to-content link, visible focus states.",
"Menu dialog accessible (focus trap, Escape, aria attributes).",
"All animations respect prefers-reduced-motion; no content hidden permanently behind animation.",
"Color contrast verified for maroon on white, white on maroon and white on black.",
"Images have alt text; decorative images use empty alt.",
"Keyboard-operable lightbox, accordion, tabs.",
"Do not rely on hover alone for revealing content (provide tap/focus equivalents)."
],
"performance_budget": {
"lcp": "Under 2.5s on a throttled mid-range mobile on 4G",
"cls": "Under 0.05",
"inp": "Under 200ms",
"js_initial_home": "Aim under 180 KB gzipped excluding images; lazy-load GSAP plugins and route-specific code",
"images": "AVIF/WebP, correct sizes attribute, lazy-load below the fold, priority only for the hero",
"fonts": "Subset Latin, preload only primary sans weights used above the fold",
"video": "Optional hero video under 4 MB, muted, playsInline, poster fallback, disabled when Save-Data or reduced motion is active"
},
"kenya_context": [
"Assume many visitors are on mobile with variable bandwidth. Prioritise lightweight pages and graceful loading.",
"Provide WhatsApp or phone tap-to-call links on mobile contact elements.",
"Use Africa/Nairobi timezone for event dates; format dates as '8 December 2026'.",
"Currency formatted as 'Ksh 75,798'."
]
},

"work_plan_modules": {
"overview": "Modules are sequential unless marked parallel. Each module has tasks, deliverables and an exit check. Do not start the next module until the exit check passes.",
"modules": [
{
"id": "M0",
"name": "Project setup and conventions",
"depends_on": [],
"tasks": [
"Create /site Next.js App Router project with TypeScript strict, ESLint, Prettier.",
"Install GSAP, @gsap/react, Lenis, zod, nodemailer (or chosen mailer), Playwright, axe-core. Record in docs/DEPENDENCIES.md.",
"Create the folder structure in project_structure.",
"Configure next/image formats and remote patterns (none needed initially).",
"Add .env.example with all variables.",
"Add npm scripts: dev, build, start, lint, typecheck, test, media (image pipeline)."
],
"deliverables": ["Running empty app", "docs/DEPENDENCIES.md", ".env.example"],
"exit_check": "npm run lint, typecheck and build all pass."
},
{
"id": "M1",
"name": "Design tokens, fonts and base styles",
"depends_on": ["M0"],
"tasks": [
"Implement all color, type, spacing, radius=0 tokens in styles/tokens.css.",
"Configure fonts in app/fonts.ts using next/font with the working substitutes (DM Sans, Instrument Serif, Playwrite or Caveat) exposed as --font-sans, --font-serif, --font-script.",
"Write the reset, typography scale and utility classes (container, grid, eyebrow, rule).",
"Build a hidden /styleguide route (noindex) showing every token, type style and UI primitive for review.",
"Build UI primitives: Button (solid, outline, on-dark), TextLink, Eyebrow, Rule, form fields, Accordion, Tabs, Table."
],
"deliverables": ["Tokens", "Fonts config", "Styleguide page"],
"exit_check": "Styleguide matches design_system; no border-radius, shadow or gradient anywhere (add a lint or grep test that fails on 'border-radius' values other than 0, 'box-shadow' and 'gradient')."
},
{
"id": "M2",
"name": "Media pipeline",
"depends_on": ["M0"],
"parallel_with": ["M1"],
"tasks": [
"Write a Node script (sharp) that reads kanga/Media and outputs responsive AVIF/WebP to site/public/media with slugs from media_inventory.files.",
"Inspect every image, record width, height, focal point, suggested usage and alt text in content/media.json.",
"Inspect the three unlabelled numeric images and propose slugs and alt text in docs/MEDIA-NOTES.md.",
"Flag low-resolution images."
],
"deliverables": ["Processed media", "content/media.json", "docs/MEDIA-NOTES.md"],
"exit_check": "All 26 source images processed; manifest complete; originals untouched."
},
{
"id": "M3",
"name": "Core layout: PageShell, Logo, Footer",
"depends_on": ["M1"],
"tasks": [
"Build PageShell with skip link, main landmark, SmoothScroll (Lenis synced to ScrollTrigger) and page-level flags (showScrollLine, theme).",
"Build Logo (text wordmark placeholder).",
"Build Footer with sitemap columns from content/navigation.json and site.json contacts.",
"Build Breadcrumbs."
],
"deliverables": ["Layout components"],
"exit_check": "Pages render inside shell; smooth scroll works; reduced motion disables Lenis smoothing."
},
{
"id": "M4",
"name": "Floating hamburger and split-panel mega menu",
"depends_on": ["M3"],
"tasks": [
"Build MenuButton fixed top-right, floating on scroll, theme-aware (light/dark section detection).",
"Build MegaMenu with left and right panels, seam, and the exact GSAP open and close timelines in animations.mega_menu_split_panels.",
"Wire to content/navigation.json including hover-driven sub-navigation and featured image in the right panel.",
"Implement mobile behaviour and accessibility (focus trap, Escape, aria).",
"Implement reduced-motion fallback."
],
"deliverables": ["MenuButton", "MegaMenu", "navigation.json"],
"exit_check": "On trigger the two halves travel in from left and right and meet at center; closing reverses outward; button floats at all scroll depths; keyboard and screen reader tested; no layout shift."
},
{
"id": "M5",
"name": "Scroll line system",
"depends_on": ["M3"],
"parallel_with": ["M4"],
"tasks": [
"Implement <ScrollLine /> to measure section-local segments marked data-scrollline-section and progress each segment against the same viewport marker.",
"Implement track and fill colors from section theme tokens.",
"Keep the shared vertical rail aligned across desktop, tablet and mobile without card excursions or ticks.",
"Implement resize, font-load, image-load and route-change recalculation.",
"Create a noindex /dev/line page with adjacent light and dark sections to validate alignment and progress."
],
"deliverables": ["ScrollLine", "ScrollLineSegment", "sectionProgress.ts with unit tests", "/dev/line test page"],
"exit_check": "Meets all acceptance items in animations.scroll_line."
},
{
"id": "M6",
"name": "Motion primitives",
"depends_on": ["M3"],
"parallel_with": ["M4", "M5"],
"tasks": [
"Build Reveal (text line reveal), ImageReveal (clip-path wipe), Parallax, Counter, Marquee, PageTransition.",
"Provide a central motion config (durations, eases, thresholds).",
"Ensure each primitive cleans up and honours prefers-reduced-motion."
],
"deliverables": ["Motion components"],
"exit_check": "Demonstrated on /styleguide; no layout shift; 60fps check on a mid-range device or CPU-throttled Chrome."
},
{
"id": "M7",
"name": "Section library",
"depends_on": ["M1", "M5", "M6"],
"tasks": [
"Build every component in global_components.sections_library as typed, data-driven sections with section-local scroll-line segment support.",
"Show each section in /styleguide with sample content."
],
"deliverables": ["Section components"],
"exit_check": "All sections responsive from 360px to 1920px; accessible; no banned patterns."
},
{
"id": "M8",
"name": "Homepage",
"depends_on": ["M4", "M5", "M6", "M7", "M2"],
"tasks": [
"Assemble the Home page per homepage_spec with placeholder copy until the school info document is applied.",
"Ensure section-local line segments meet at each major section boundary.",
"Leave empty, named extension slots for ANIM-2 and ANIM-3.",
"Profile and optimise."
],
"deliverables": ["Home page"],
"exit_check": "Home matches homepage_spec; performance budget met; reviewed by owner."
},
{
"id": "M9",
"name": "Content system and school info population",
"depends_on": ["M7"],
"blocked_until": "Owner attaches the school information document",
"tasks": [
"Implement /lib/content loaders with types for every collection in content_model.",
"Populate content/site.json, timeline, kcse, departments, faqs from the school info document and seed_data_notes.",
"Mark uncertain values with verify:true and generate a docs/VERIFY-LIST.md listing every flagged fact.",
"Write page copy for P1 pages in the agreed tone, using only supplied facts."
],
"deliverables": ["Content loaders", "Populated content files", "docs/VERIFY-LIST.md"],
"exit_check": "No invented facts; every flagged item appears in VERIFY-LIST.md."
},
{
"id": "M10",
"name": "P1 pages",
"depends_on": ["M8", "M9"],
"tasks": ["Build all pages with priority P1 in sitemap.pages."],
"deliverables": ["P1 pages"],
"exit_check": "Every P1 page has unique metadata, hero, line anchors and an ending CTA; Lighthouse accessibility 95+."
},
{
"id": "M11",
"name": "P2 pages",
"depends_on": ["M10"],
"tasks": ["Build all pages with priority P2, including news, events and tenders listing plus templates."],
"deliverables": ["P2 pages", "Template routes with sample content"],
"exit_check": "Templates render correctly with sample MDX; JSON-LD validated."
},
{
"id": "M12",
"name": "P3 pages",
"depends_on": ["M11"],
"tasks": ["Build all remaining pages, including department pages, student-life detail pages, alumni detail pages, gallery, community pages, legal pages and search."],
"deliverables": ["P3 pages"],
"exit_check": "Every route in sitemap.pages exists and builds."
},
{
"id": "M13",
"name": "Forms and API routes",
"depends_on": ["M7"],
"parallel_with": ["M10", "M11", "M12"],
"tasks": [
"Implement all endpoints in forms_and_api with zod validation, honeypot, rate limiting and email sending.",
"Build accessible form UI components and wire them into Contact, Admissions Enquiry, Visit Booking and Alumni Join.",
"Write tests for validation and rate limiting; document SMTP setup in docs/DEPLOY.md."
],
"deliverables": ["API routes", "Form components", "Tests"],
"exit_check": "Forms deliver mail in a test environment; spam protections verified; error and success states accessible."
},
{
"id": "M14",
"name": "SEO, search and analytics",
"depends_on": ["M10"],
"tasks": [
"Implement metadata for all pages, Open Graph images, sitemap.ts, robots.ts and JSON-LD.",
"Implement /search across published page content and supplied FAQs; defer news and events until those content collections exist.",
"Add privacy-friendly analytics behind an env flag."
],
"deliverables": ["SEO setup", "Search"],
"exit_check": "Rich Results Test passes for implemented types; sitemap includes all public routes."
},
{
"id": "M15",
"name": "Polish, performance and accessibility pass",
"depends_on": ["M12", "M13", "M14"],
"tasks": [
"Audit every page against the banned design patterns list and remove violations.",
"Run axe, Lighthouse and Playwright smoke tests; fix all serious issues.",
"Test on small Android viewport sizes, tablet and large desktop.",
"Test reduced-motion mode on every animated component.",
"Test the scroll line on every page type after resize and navigation."
],
"deliverables": ["Audit report in docs/QA-REPORT.md"],
"exit_check": "All items in qa_and_acceptance pass."
},
{
"id": "M16",
"name": "Deployment and handover",
"depends_on": ["M15"],
"tasks": [
"Provide Dockerfile and deployment guide for Vercel and a Node/VPS host.",
"Configure production env, caching, redirects (www to apex, trailing slashes) and security headers (CSP, HSTS, X-Content-Type-Options, Referrer-Policy).",
"Write docs/CONTENT-GUIDE.md explaining how staff add news, events, tenders and vacancies.",
"Hand over VERIFY-LIST.md for owner sign-off before go-live."
],
"deliverables": ["Deployment config", "Docs"],
"exit_check": "Site deployed to a staging URL; owner sign-off checklist complete."
}
],
"reserved_future_modules": [
{ "id": "M-ANIM-2", "name": "Homepage animation #2", "status": "awaiting_user_input" },
{ "id": "M-ANIM-3", "name": "Homepage animation #3", "status": "awaiting_user_input" },
{ "id": "M-CMS", "name": "Headless CMS integration for news, events, tenders, vacancies", "status": "awaiting_user_input (see CMS-DECISION)" },
{ "id": "M-LOGO", "name": "Crest and logo integration", "status": "awaiting_user_input" },
{ "id": "M-VIDEO", "name": "Optional hero video and video gallery", "status": "optional" },
{ "id": "M-SW", "name": "Optional Kiswahili version", "status": "optional, not in v1" }
]
},

"qa_and_acceptance": {
"design_checks": [
"No border-radius greater than 0 anywhere.",
"No box-shadow, glow, gradient or blur decoration anywhere.",
"No pill badges or chips.",
"Cards exist only where a repeated collection genuinely needs them; otherwise hairlines and whitespace are used.",
"Icons appear only where functionally necessary.",
"Only maroon, black, white and paper tones are used.",
"Typography uses the three font variables only.",
"The single floating hamburger is the only primary navigation; there is no horizontal link bar."
],
"motion_checks": [
"Mega menu halves enter from left and right and meet at center; reverse on close.",
"Hamburger is visible at every scroll position and adapts to dark and light sections.",
"Scroll line runs through the whole page, fills with color on scroll, and touches sections and repeated items, which respond with hairline draw-in.",
"Reduced-motion mode shows fully static, complete experiences.",
"No scroll jank; no CLS from animations."
],
"functional_checks": [
"All routes in sitemap.pages resolve; no broken internal links.",
"All forms validate and deliver; spam protections work.",
"Search returns relevant page and FAQ results; news and events are not included until their content collections exist.",
"External links (koba.co.ke, tenders.go.ke) open correctly and use rel='noopener'.",
"404 page renders.",
"Sitemap and robots are correct."
],
"content_checks": [
"Every fact traces to the school info document.",
"All verify:true items are listed in VERIFY-LIST.md.",
"No [PLACEHOLDER] text remains in production content without owner approval.",
"Spelling follows British/Kenyan English."
],
"quality_gates": {
"lighthouse_mobile": { "performance": ">= 85", "accessibility": ">= 95", "best_practices": ">= 95", "seo": ">= 95" },
"axe": "No serious or critical violations",
"browsers": ["Latest Chrome", "Latest Safari (iOS and macOS)", "Latest Firefox", "Latest Edge", "Samsung Internet (latest)"],
"devices": ["360x800 Android", "390x844 iPhone", "768x1024 tablet", "1440x900 laptop", "1920x1080 desktop"]
}
},

"risks_and_mitigations": [
{ "risk": "Scroll line misaligns after resize or late image loads.", "mitigation": "Recompute on ResizeObserver, document.fonts.ready, image load events and ScrollTrigger refresh; keep path builder pure and tested." },
{ "risk": "Heavy animation on low-end phones.", "mitigation": "Animate only transform, opacity and clip-path; simplify the line on mobile; disable parallax under a performance flag; test with CPU throttling." },
{ "risk": "Incorrect school facts published.", "mitigation": "verify:true flags, VERIFY-LIST.md, owner sign-off before launch." },
{ "risk": "Font substitutes differ from the reference.", "mitigation": "All fonts centralised in app/fonts.ts and three CSS variables so a swap is a one-file change." },
{ "risk": "Mega menu animation conflicts with smooth scroll.", "mitigation": "Stop Lenis when open, restart on close; reset ScrollTrigger scroller position handling." },
{ "risk": "Unlabelled images are mis-described.", "mitigation": "Agent inspects each image and records alt text in media.json for owner review." },
{ "risk": "Paid GSAP plugins used by accident.", "mitigation": "Use only free GSAP core plus ScrollTrigger; write small custom helpers for text splitting; confirm licence before adding any plugin." },
{ "risk": "Spam or abuse on forms.", "mitigation": "Honeypot, rate limit, time check, server validation." }
],

"handoff_instructions_for_agent": [
"Begin with M0 and proceed in order, reporting at the end of each module: what was built, files changed, how it was tested, and any open questions.",
"If a required input is marked awaiting_user_input, build around it with a clearly named placeholder and continue.",
"Ask the owner only when blocked; otherwise make the most reasonable choice consistent with this document and record it in docs/DECISIONS.md.",
"When the school information document is attached, run M9 immediately and produce VERIFY-LIST.md.",
"Never contradict the non-negotiables in agent_operating_rules."
]
}
