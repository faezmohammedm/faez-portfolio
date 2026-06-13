import Link from "next/link";

export default function ProjectNotFound() {
  return (
    <div className="mx-auto flex min-h-[50vh] max-w-5xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        404
      </p>
      <h1 className="font-display mt-3 text-3xl font-semibold text-foreground">
        Project not found
      </h1>
      <p className="mt-3 text-muted">
        The project you&apos;re looking for doesn&apos;t exist.
      </p>
      <Link href="/#projects" className="hero-cta-primary mt-8">
        Back to projects
      </Link>
    </div>
  );
}
