/**
 * SectionHeader - Revealed heading component for section intros.
 * Uses the Reveal motion primitive from M5 with line-by-line reveal.
 * Falls back to static text in reduced motion.
 *
 * Design system compliance:
 *   - Zero border radius
 *   - Colors from CSS variables
 *   - WCAG 2.2 AA accessible
 */
import { cn } from "@/lib/utils";
import Reveal from "@/components/motion/Reveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { ElementType } from "react";

interface SectionHeaderProps {
  /** Heading text content */
  children: React.ReactNode;
  /** Heading level (1-6, default 2) */
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  /** Optional easing override */
  easing?: string;
  /** Optional duration override in seconds */
  duration?: number;
}

export default function SectionHeader({
  children,
  level = 2,
  easing = "power3.out",
  duration = 1.2,
}: SectionHeaderProps) {
  const reducedMotion = useReducedMotion();

  // Map level to HTML tag names
  const TagNames: Record<number, string> = {
    1: "h1",
    2: "h2",
    3: "h3",
    4: "h4",
    5: "h5",
    6: "h6",
  };

  const Tag: ElementType = (TagNames[level] || "h2") as ElementType;

  // In reduced motion, render static text without animation
  if (reducedMotion) {
    return (
      <Tag
        className={cn(
          "text-xl md:text-2xl lg:text-3xl font-medium",
          "mb-4",
          "tracking-tight",
          "prose:prose-headings:mb-0",
          "prose:prose-headings:font-medium"
        )}
      >
        {children}
      </Tag>
    );
  }

  // With GSAP: use Reveal for line-by-line reveal
  return (
    <Reveal duration={duration} easing={easing}>
      <Tag
        className={cn(
          "text-xl md:text-2xl lg:text-3xl font-medium",
          "mb-4",
          "tracking-tight",
          "prose:prose-headings:mb-0",
          "prose:prose-headings:font-medium"
        )}
      >
        {children}
      </Tag>
    </Reveal>
  );
}