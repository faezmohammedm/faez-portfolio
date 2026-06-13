"use client";

import { useEffect, useRef } from "react";

interface HeroCursorLightProps {
  className?: string;
}

export default function HeroCursorLight({ className = "" }: HeroCursorLightProps) {
  const lightRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const position = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const isActive = useRef(false);

  useEffect(() => {
    const section = lightRef.current?.closest("section");
    if (!section) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let frameId = 0;

    const setOpacity = (value: number) => {
      if (lightRef.current) lightRef.current.style.opacity = String(value);
      if (glowRef.current) glowRef.current.style.opacity = String(value * 0.55);
    };

    const animate = () => {
      const ease = 0.065;
      position.current.x += (target.current.x - position.current.x) * ease;
      position.current.y += (target.current.y - position.current.y) * ease;

      const transform = `translate3d(${position.current.x}px, ${position.current.y}px, 0) translate(-50%, -50%)`;

      if (lightRef.current) lightRef.current.style.transform = transform;
      if (glowRef.current) glowRef.current.style.transform = transform;

      frameId = requestAnimationFrame(animate);
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      target.current = {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };

      if (!isActive.current) {
        isActive.current = true;
        setOpacity(1);
      }
    };

    const handlePointerLeave = () => {
      isActive.current = false;
      setOpacity(0);
    };

    section.addEventListener("pointermove", handlePointerMove);
    section.addEventListener("pointerleave", handlePointerLeave);

    if (!prefersReduced) {
      frameId = requestAnimationFrame(animate);
    }

    return () => {
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 overflow-hidden ${className}`}
    >
      <div
        ref={glowRef}
        className="absolute left-0 top-0 h-[560px] w-[560px] rounded-full opacity-0 transition-opacity duration-700 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--accent) 14%, transparent) 0%, transparent 68%)",
        }}
      />
      <div
        ref={lightRef}
        className="absolute left-0 top-0 h-[280px] w-[280px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--accent) 28%, transparent) 0%, transparent 72%)",
        }}
      />
    </div>
  );
}
