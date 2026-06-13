"use client";

import { useEffect, useRef } from "react";

export default function SectionBridge() {
  const bridgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bridge = bridgeRef.current;
    if (!bridge) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      bridge.style.setProperty("--bridge-progress", "1");
      return;
    }

    let frameId = 0;

    const update = () => {
      const rect = bridge.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = Math.max(
        0,
        Math.min(1, (viewport - rect.top) / (viewport * 0.7)),
      );

      bridge.style.setProperty("--bridge-progress", String(progress));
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
    <div
      ref={bridgeRef}
      aria-hidden
      className="section-bridge pointer-events-none relative z-10 mx-auto max-w-5xl px-6"
    >
      <div className="section-bridge-line" />
      <div className="section-bridge-glow" />
    </div>
  );
}
