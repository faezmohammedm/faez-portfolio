import Link from "next/link";
import { notFound } from "next/navigation";
import ProjectGallery from "@/components/ProjectGallery";
import ProjectImage from "@/components/ProjectImage";
import {
  getAllProjectSlugs,
  getProjectBySlug,
} from "@/lib/projects";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} | Faez Mohammed`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="project-detail">
      <div className="mx-auto max-w-5xl px-6 pb-24 pt-10">
        <Link href="/#projects" className="project-back-link group">
          <span
            aria-hidden
            className="transition-transform duration-300 group-hover:-translate-x-0.5"
          >
            &larr;
          </span>
          <span>Back to projects</span>
        </Link>

        <header className="mt-8">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent">
            {project.role} · {project.year}
          </p>
          <h1 className="font-display mt-3 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.75] text-muted sm:text-lg">
            {project.description}
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag} className="projects-tag">
                {tag}
              </li>
            ))}
          </ul>
        </header>

        <div className="project-detail-cover mt-10">
          <ProjectImage
            src={project.images[0].src}
            alt={project.images[0].alt}
            className="project-detail-cover-image"
            loading="eager"
          />
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground">
              About this project
            </h2>
            <p className="mt-4 text-base leading-[1.8] text-muted sm:text-lg">
              {project.overview}
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="project-detail-panel">
              <h2 className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
                Key features
              </h2>
              <ul className="mt-4 space-y-3">
                {project.features.map((feature) => (
                  <li key={feature} className="project-feature-item">
                    <span aria-hidden className="project-feature-dot" />
                    <span className="text-sm leading-relaxed text-muted sm:text-[0.9375rem]">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hero-cta-secondary mt-8 inline-flex"
                >
                  View on GitHub &rarr;
                </a>
              )}
            </div>
          </div>
        </div>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-foreground">
            Screenshots &amp; references
          </h2>
          <p className="mt-2 text-sm text-muted">
            Visual references from the project build process and final UI.
          </p>
          <div className="mt-8">
            <ProjectGallery images={project.images} />
          </div>
        </section>
      </div>
    </article>
  );
}
