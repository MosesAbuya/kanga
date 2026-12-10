import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";

interface ImageRevealProps {
  children: ReactNode;
  duration?: number;
}

export default function ImageReveal({
  children,
  duration = 1.2,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let tween: gsap.core.Tween | undefined;
    const reveal = () => {
      tween = gsap.fromTo(
        element,
        { clipPath: "inset(100% 0 0 0)", scale: 1.08 },
        {
          clipPath: "inset(0 0 0 0)",
          scale: 1,
          duration,
          ease: "power3.out",
        },
      );
    };

    if (!("IntersectionObserver" in window)) {
      reveal();
      return () => {
        tween?.kill();
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        reveal();
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      tween?.kill();
    };
  }, [duration]);

  return <div ref={ref}>{children}</div>;
}
