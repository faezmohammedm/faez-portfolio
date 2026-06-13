import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";

const highlights = [
  {
    index: "01",
    title: "Clean Architecture",
    description:
      "Scalable codebases with clear patterns — from Flutter widgets to full-stack APIs.",
  },
  {
    index: "02",
    title: "User-Centered Design",
    description:
      "Interfaces that feel fast, intuitive, and accessible across every screen size.",
  },
  {
    index: "03",
    title: "End-to-End Delivery",
    description:
      "From ideation and prototyping through deployment, monitoring, and iteration.",
  },
  {
    index: "04",
    title: "Cross-Platform Expertise",
    description:
      "Flutter mobile apps, responsive web frontends, and robust backend services.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative border-t border-border px-6 py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="about-glow absolute right-0 top-1/4 h-[360px] w-[360px] rounded-full" />
      </div>

      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <SectionHeading
            label="About"
            title="Building products that last"
            description="I'm a developer who sweats the details — from state management and API design to motion and micro-interactions. I collaborate with teams and clients to ship software that's fast, maintainable, and a joy to use."
          />
        </ScrollReveal>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <ScrollReveal className="lg:col-span-5" delay={80}>
            <div className="about-bio-card relative overflow-hidden rounded-2xl border border-border bg-surface/60 p-8 backdrop-blur-sm sm:p-10">
              <div aria-hidden className="about-bio-accent" />

              <p className="font-mono text-xs uppercase tracking-[0.24em] text-accent">
                My Story
              </p>

              <p className="mt-6 text-base leading-[1.8] text-muted sm:text-lg sm:leading-[1.85]">
                I specialize in{" "}
                <span className="font-medium text-foreground">
                  Flutter development
                </span>{" "}
                and{" "}
                <span className="font-medium text-foreground">
                  full-stack engineering
                </span>
                , turning ideas into production-ready applications used by real
                people.
              </p>

              <p className="mt-5 text-base leading-[1.8] text-muted sm:text-lg sm:leading-[1.85]">
                Whether it&apos;s a cross-platform mobile app or a scalable web
                platform, I focus on{" "}
                <span className="text-foreground/90">performance</span>,{" "}
                <span className="text-foreground/90">clarity</span>, and{" "}
                <span className="text-foreground/90">long-term maintainability</span>
                .
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {["Flutter", "Dart", "React", "Next.js", "Node.js"].map((tag) => (
                  <span key={tag} className="about-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7 lg:gap-5">
            {highlights.map((item, i) => (
              <ScrollReveal key={item.title} delay={120 + i * 90} className="h-full">
                <article className="about-card group h-full">
                  <span className="about-card-index font-mono">{item.index}</span>
                  <h3 className="font-display mt-4 text-lg font-semibold tracking-[-0.02em] text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted sm:text-[0.9375rem] sm:leading-[1.7]">
                    {item.description}
                  </p>
                  <span aria-hidden className="about-card-line" />
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
