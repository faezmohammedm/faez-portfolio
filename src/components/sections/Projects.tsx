import Link from "next/link";
import ProjectImage from "@/components/ProjectImage";
import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="relative border-t border-border px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <SectionHeading
            label="Projects"
            title="Selected work"
            description="Click a project to explore the full breakdown, features, and reference screenshots."
          />
        </ScrollReveal>

        <ul className="mt-10 grid gap-4">
          {projects.map((project, index) => (
            <ScrollReveal key={project.id} delay={70 + index * 90}>
              <li>
                <Link href={`/projects/${project.slug}`} className="projects-card group block">
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div className="project-card-thumb shrink-0 overflow-hidden rounded-lg border border-border">
                      <ProjectImage
                        src={project.images[0].src}
                        alt={project.images[0].alt}
                        className="project-card-image"
                        loading="lazy"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-foreground transition-colors group-hover:text-accent">
                          {project.title}
                        </h3>
                        <span
                          aria-hidden
                          className="shrink-0 text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-accent"
                        >
                          &rarr;
                        </span>
                      </div>
                      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted sm:text-[0.9375rem] sm:leading-[1.7]">
                        {project.description}
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <li key={tag}>
                            <span className="projects-tag">{tag}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                  <span aria-hidden className="projects-card-line" />
                </Link>
              </li>
            </ScrollReveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
