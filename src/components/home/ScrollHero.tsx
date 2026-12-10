"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import ScrollLineSegment from "@/components/motion/ScrollLineSegment";

const slides = [
  { slug: "the-school-gate", alt: "The main entrance at Kanga High School" },
  { slug: "students-assembled", alt: "Kanga students gathered at school" },
  { slug: "central-arena", alt: "The central arena at Kanga High School" },
];

export default function ScrollHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const counterRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    section.classList.add("scroll-hero-enhanced");
    let frame = 0;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollRange = section.offsetHeight - window.innerHeight;
        const progress =
          scrollRange > 0
            ? Math.max(
                0,
                Math.min(1, -section.getBoundingClientRect().top / scrollRange),
              )
            : 0;
        const position = progress * (slides.length - 1);
        const activeIndex = Math.min(
          slides.length - 1,
          Math.floor(position + 0.5),
        );

        slideRefs.current.forEach((slide, index) => {
          if (!slide) return;
          slide.style.opacity = String(Math.max(0, 1 - Math.abs(position - index)));
          slide.style.transform = `scale(${1.06 - progress * 0.025})`;
        });

        if (counterRef.current) {
          counterRef.current.textContent = String(activeIndex + 1).padStart(2, "0");
        }
        if (progressRef.current) {
          progressRef.current.style.transform = `scaleX(${progress})`;
        }
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      section.classList.remove("scroll-hero-enhanced");
    };
  }, []);

  return (
    <section
      className="scroll-hero"
      data-scrollline-section
      ref={sectionRef}
      aria-labelledby="home-hero-title"
    >
      <ScrollLineSegment />
      <div className="scroll-hero-stage">
        <div className="scroll-hero-images" aria-hidden="true">
          {slides.map((slide, index) => (
            <div
              className="scroll-hero-slide"
              key={slide.slug}
              ref={(element) => {
                slideRefs.current[index] = element;
              }}
              style={{ opacity: index === 0 ? 1 : 0 }}
            >
              <Image
                src={`/media/${slide.slug}/${slide.slug}-1440w.webp`}
                alt={slide.alt}
                fill
                priority={index === 0}
                sizes="100vw"
              />
            </div>
          ))}
        </div>
        <div className="scroll-hero-shade" aria-hidden="true" />
        <div className="scroll-hero-copy">
          <h1 className="scroll-hero-title" id="home-hero-title">
            <span className="scroll-hero-school-name">Kanga School</span>
            <span className="scroll-hero-motto">Excellence and Faithful Service</span>
          </h1>
        </div>
        <div className="scroll-hero-actions">
          <Link className="hero-action hero-action-primary" href="/admissions">
            Explore admissions <span aria-hidden="true">→</span>
          </Link>
          <Link className="hero-action hero-action-secondary" href="/academics">
            Discover academics <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="scroll-hero-meta" aria-hidden="true">
          <span ref={counterRef}>01</span>
          <span className="scroll-hero-progress">
            <span ref={progressRef} />
          </span>
          <span>03</span>
        </div>
        <p className="scroll-hero-cue" aria-hidden="true">
          Scroll to see Kanga <span>↓</span>
        </p>
      </div>
    </section>
  );
}
