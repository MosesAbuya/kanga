import { DM_Sans, Instrument_Serif, Playwrite_CZ } from "next/font/google";

/**
 * Font configuration for Kanga High School.
 * Working substitutes for the fonts seen in the Brentwood reference screenshot.
 * Owner may confirm exact fonts later (see open_items FONTS-CONFIRM).
 * All fonts are self-hosted automatically by next/font with display: swap.
 */

// Primary sans: DM Sans
// Role: Primary headings, navigation, body copy, UI labels
// Weights: 300, 400, 500, 600
// Notes: Geometric sans. Large headings use weight 300-400 with tight tracking.
export const sans = DM_Sans({
  variable: "--font-sans-loaded",
  display: "swap",
  weight: ["300", "400", "500", "600"],
  preload: true,
});

// Serif: Instrument Serif
// Role: Pull quotes, big statements, editorial moments, numbers in stats
// Notes: Light, high-contrast, tight letter-spacing like the quote in the screenshot.
export const serif = Instrument_Serif({
  variable: "--font-serif-loaded",
  display: "swap",
  weight: "400",
  preload: false,
});

// Script: Playwrite CZ (alternative: Caveat)
// Role: Very sparing use: button labels or tiny signature accents
// Notes: In the screenshot the script is used on buttons. Use only on primary
// call-to-action buttons if it tests well for legibility; otherwise fall back to sans.
export const script = Playwrite_CZ({
  variable: "--font-script-loaded",
  display: "swap",
  weight: "400",
});
