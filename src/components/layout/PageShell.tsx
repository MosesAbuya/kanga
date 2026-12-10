/**
 * PageShell - Wraps each page with:
 * - Skip-to-content link (in page markup)
 * - Main landmark
 * - SmoothScroll via Lenis
 * - Page-level flags: showScrollLine, theme
 */
import { useEffect } from "react";
import Lenis from "lenis";

interface PageShellProps {
  children: React.ReactNode;
  showScrollLine?: boolean;
  theme?: "light" | "dark" | "paper" | "maroon-deep";
}

export default function PageShell({
  children,
  theme,
}: PageShellProps) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t: number) => 1 - Math.pow(1 - t, 3),
    });

    function raf(time: number) {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    }
    let frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, []);

  return (
    <div data-theme={theme}>
      {children}
    </div>
  );
}