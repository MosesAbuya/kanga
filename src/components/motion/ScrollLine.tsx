"use client";

import { useEffect } from "react";
import { getSectionLineProgress } from "@/lib/motion/sectionProgress";

export default function ScrollLine() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let segments: Array<{ section: HTMLElement; line: HTMLElement }> = [];
    let frame = 0;
    let rebuildFrame = 0;
    let disposed = false;

    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const headY = window.scrollY + window.innerHeight * 0.6;
        segments.forEach(({ section, line }) => {
          const bounds = section.getBoundingClientRect();
          const progress = getSectionLineProgress(
            bounds.top + window.scrollY,
            bounds.height,
            headY,
            reducedMotion.matches,
          );
          line.style.setProperty("--scroll-line-progress", String(progress));
        });
      });
    };

    const rebuild = () => {
      if (disposed) return;

      segments = Array.from(
        document.querySelectorAll<HTMLElement>("[data-scrollline-segment]"),
      ).flatMap((line) => {
        const section = line.closest<HTMLElement>("[data-scrollline-section]");
        return section ? [{ section, line }] : [];
      });
      resizeObserver.disconnect();
      resizeObserver.observe(document.body);
      segments.forEach(({ section }) => resizeObserver.observe(section));
      update();
    };

    const scheduleRebuild = () => {
      if (disposed) return;
      cancelAnimationFrame(rebuildFrame);
      rebuildFrame = requestAnimationFrame(rebuild);
    };
    const resizeObserver = new ResizeObserver(update);
    const mutations = new MutationObserver(scheduleRebuild);
    mutations.observe(document.body, { childList: true, subtree: true });
    const onImageLoad = () => scheduleRebuild();

    document.addEventListener("load", onImageLoad, true);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", scheduleRebuild);
    reducedMotion.addEventListener("change", update);
    scheduleRebuild();
    void document.fonts.ready.then(scheduleRebuild);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      cancelAnimationFrame(rebuildFrame);
      resizeObserver.disconnect();
      mutations.disconnect();
      document.removeEventListener("load", onImageLoad, true);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", scheduleRebuild);
      reducedMotion.removeEventListener("change", update);
      segments.forEach(({ line }) =>
        line.style.removeProperty("--scroll-line-progress"),
      );
    };
  }, []);

  return null;
}
