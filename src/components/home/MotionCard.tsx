"use client";

import { useEffect, useRef, type ReactNode } from "react";

type RevealDirection = "left" | "right" | "up" | "down";

export default function MotionCard({
  children,
  className = "",
  direction = "up",
}: {
  children: ReactNode;
  className?: string;
  direction?: RevealDirection;
}) {
  const cardRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.documentElement.classList.add("has-scroll-reveal");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        card.classList.add("is-visible");
        observer.unobserve(card);
      },
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" },
    );

    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      className={`motion-card ${className}`.trim()}
      data-scroll-reveal={direction}
      ref={cardRef}
    >
      {children}
    </article>
  );
}
