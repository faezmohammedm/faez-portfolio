"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface HeroScrollFadeProps {
  children: ReactNode;
}

export default function HeroScrollFade({ children }: HeroScrollFadeProps) {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const content = contentRef.current;
    const section = content?.closest<HTMLElement>("#hero");
    if (!content || !section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) return;

    let frameId = 0;

    const update = () => {
      const rect = section.getBoundingClientRect();
      const sectionHeight = section.offsetHeight || 1;
      const scrolled = Math.max(0, -rect.top);
      const progress = Math.min(1, scrolled / (sectionHeight * 0.65));

      content.style.setProperty("--hero-scroll-progress", String(progress));
      content.style.opacity = String(1 - progress * 0.55);
      content.style.transform = `translateY(${progress * -32}px) scale(${1 - progress * 0.02})`;
      content.style.filter = `blur(${progress * 2}px)`;
    };

    const onScroll = () => {
      cancelAnimationFrame(frameId);
      frameId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={contentRef} className="hero-scroll-content">
      {children}
    </div>
  );
}
