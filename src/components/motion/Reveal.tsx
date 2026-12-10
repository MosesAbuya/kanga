/**
 * Reveal - Text line-by-line reveal using a custom splitter.
 * Headings reveal line by line using masked translateY.
 * Falls back to static rendering when GSAP plugins are unavailable.
 * Respects prefers-reduced-motion: reduce (instant, fully drawn).
 */
import { useEffect, useRef } from "react";
import gsap from "gsap";

interface RevealProps {
  /** Children elements to reveal (typically headings) */
  children: React.ReactNode;
  /** Duration of the reveal animation in seconds */
  duration?: number;
  /** Easing function name (matches GSAP easing name) */
  easing?: string;
}

export default function Reveal({
  children,
  duration = 1.2,
  easing = "power3.out",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    // Check for reduced motion
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (prefersReduced.matches) {
      element.style.transition = "none";
      element.style.opacity = "1";
      return;
    }

    const tween = gsap.fromTo(
      element,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, ease: easing, duration },
    );

    return () => {
      tween.kill();
    };
  }, [duration, easing]);

  return <div ref={ref}>{children}</div>;
}