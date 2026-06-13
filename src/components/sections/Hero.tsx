import HeroCursorLight from "@/components/HeroCursorLight";
import HeroScrollFade from "@/components/HeroScrollFade";
import RoleRotator from "@/components/RoleRotator";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-4.5rem)] overflow-hidden px-6 pb-20 pt-16 sm:pt-24"
    >
      <HeroCursorLight />

      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20">
        <div className="hero-grid absolute inset-0 opacity-35" />
        <div className="hero-glow absolute left-1/2 top-[-10%] h-[520px] w-[820px] -translate-x-1/2 rounded-full" />
        <div className="hero-glow-secondary absolute bottom-0 right-[-10%] h-[320px] w-[420px] rounded-full" />
      </div>

      <HeroScrollFade>
      <div className="hero-stagger mx-auto flex max-w-5xl flex-col justify-center">
        <div className="hero-item flex items-center gap-3">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted sm:text-sm sm:tracking-[0.22em]">
            <span className="inline-flex items-center rounded-full border border-border/80 bg-surface/70 px-4 py-1.5 backdrop-blur-sm">
              Open to freelance &amp; full-time opportunities
            </span>
          </p>
        </div>

        <h1 className="hero-item font-display mt-9 max-w-4xl text-[2.35rem] font-medium leading-[1.06] tracking-[-0.03em] sm:text-6xl lg:text-[4.5rem] lg:leading-[1.04]">
          <span className="hero-title-line block text-foreground">
            Hi, I&apos;m{" "}
            <span className="font-semibold tracking-[-0.04em]">Faez Mohammed</span>.
          </span>
          <span className="hero-title-line mt-4 flex items-center gap-3 text-lg text-muted sm:mt-6 sm:text-2xl lg:text-3xl">
            <RoleRotator />
          </span>
        </h1>

        <p className="hero-item mt-8 max-w-2xl text-base leading-[1.75] text-muted sm:text-lg sm:leading-[1.8]">
          Senior-minded developer with a focus on{" "}
          <span className="font-medium text-foreground/90">clean architecture</span>,{" "}
          <span className="font-medium text-foreground/90">pixel-perfect UI</span>, and{" "}
          <span className="font-medium text-foreground/90">shipping with confidence</span>.
          I turn complex requirements into elegant, maintainable software.
        </p>

        <div className="hero-item mt-12 flex flex-wrap items-center gap-4">
          <a href="#projects" className="hero-cta-primary group">
            <span>View Selected Work</span>
            <span
              aria-hidden
              className="inline-block transition-transform duration-300 group-hover:translate-x-1"
            >
              &rarr;
            </span>
          </a>
          <a href="#resume" className="hero-cta-secondary">
            View Resume
          </a>
        </div>

        <div className="hero-item mt-16 flex flex-wrap gap-x-10 gap-y-4 border-t border-border/60 pt-8">
          {[
            { value: "1+", label: "Years Experience" },
            { value: "20+", label: "Projects Delivered" },
            { value: "100%", label: "Commitment to Quality" },
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-2xl font-semibold tracking-[-0.03em] text-foreground sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm tracking-wide text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
      </HeroScrollFade>

      <a
        href="#about"
        aria-label="Scroll to about section"
        className="hero-scroll-indicator absolute bottom-8 left-1/2 hidden -translate-x-1/2 sm:flex"
      >
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-border p-1.5">
          <span className="h-2 w-1 rounded-full bg-muted" />
        </span>
      </a>
    </section>
  );
}
