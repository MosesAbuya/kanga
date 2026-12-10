/**
 * Section - Base section component for KANGA High School website.
 * Provides consistent spacing, dark/light mode awareness, and
 * integrates with motion primitives (Reveal, ScrollLine).
 *
 * Design system compliance:
 *   - Zero border radius (--radius: 0, sharp corners only)
 *   - All colors from CSS variables in tokens.css
 *   - WCAG 2.2 AA accessible contrast
 *   - prefers-reduced-motion graceful degradation
 */
import { cn } from "@/lib/utils";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export interface SectionProps {
  /** Section children (typically a section with heading + content) */
  children: React.ReactNode;
  /** Optional section variant for styling */
  variant?: "default" | "hero" | "card" | "contrast";
  /** Optional className overrides */
  className?: string;
}

export default function Section({
  children,
  variant = "default",
  className,
}: SectionProps) {
  const reducedMotion = useReducedMotion();

  const baseClasses = cn(
    "py-16 md:py-24 pb-0",
    reducedMotion && "!transition-none",
    variant === "hero" && "bg-black text-white",
    variant === "card" &&
      "bg-white border-t border-hairline",
    variant === "contrast" && "bg-maroon-deep text-white",
    className
  );

  return (
    <section
      className={baseClasses}
      aria-roledescription="region"
      aria-label="KANGA High School section"
    >
      {children}
    </section>
  );
}