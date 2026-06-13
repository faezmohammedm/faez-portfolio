"use client";

import { useEffect, useState } from "react";

const roles = [
  "Flutter Developer",
  "Full Stack Developer",
  "Software Engineer",
];

const BAR_COUNT = 7;

export default function RoleRotator() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout>;

    const interval = setInterval(() => {
      setVisible(false);
      timeoutId = setTimeout(() => {
        setIndex((current) => (current + 1) % roles.length);
        setVisible(true);
      }, 400);
    }, 3200);

    return () => {
      clearInterval(interval);
      clearTimeout(timeoutId);
    };
  }, []);

  return (
    <span className="inline-flex flex-wrap items-center gap-3 sm:gap-4">
      <span aria-hidden className="role-bars">
        {Array.from({ length: BAR_COUNT }, (_, i) => (
          <span
            key={i}
            className="role-bar"
            style={{ animationDelay: `${i * 0.12}s` }}
          />
        ))}
        <span className="role-bar-dots">··</span>
      </span>

      <span
        className="relative inline-block h-[1.2em] min-w-[12rem] sm:min-w-[16rem]"
        aria-live="polite"
      >
        {roles.map((role, roleIndex) => (
          <span
            key={role}
            className={`absolute left-0 top-0 whitespace-nowrap font-medium text-foreground transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              roleIndex === index && visible
                ? "translate-y-0 opacity-100"
                : "translate-y-2 opacity-0"
            }`}
            aria-hidden={roleIndex !== index}
          >
            {role}
          </span>
        ))}
      </span>
    </span>
  );
}
