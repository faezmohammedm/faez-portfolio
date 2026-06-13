import ScrollReveal from "@/components/ScrollReveal";
import { resume } from "@/data/resume";

export default function Resume() {
  return (
    <section id="resume" className="relative border-t border-border px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <div className="resume-banner">
            <div
              aria-hidden
              className="resume-banner-glow pointer-events-none absolute inset-0"
            />

            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-2 lg:gap-12">
              <div>
                <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent">
                  Resume
                </p>
                <h2 className="font-display mt-3 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
                  See the full picture —{" "}
                  <span className="text-accent">one click away</span>
                </h2>
                <p className="mt-4 max-w-md text-base leading-[1.75] text-muted sm:text-lg">
                  A concise breakdown of my experience, projects, and skills.
                  Perfect for recruiters and hiring managers who want the
                  details fast.
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {resume.highlights.map((item) => (
                    <li key={item.label} className="resume-highlight">
                      <span className="text-muted">{item.label}</span>
                      <span className="font-medium text-foreground">
                        {item.value}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={resume.fileUrl}
                    download={resume.fileName}
                    className="resume-cta-primary group"
                  >
                    <DownloadIcon />
                    <span>Download PDF</span>
                  </a>
                  <a
                    href={resume.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resume-cta-secondary group"
                  >
                    <span>View Resume</span>
                    <span
                      aria-hidden
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    >
                      &rarr;
                    </span>
                  </a>
                </div>

                <p className="mt-4 font-mono text-xs text-muted">
                  Updated {resume.lastUpdated} · PDF format
                </p>
              </div>

              <div className="resume-preview-wrap" aria-hidden>
                <div className="resume-preview">
                  <div className="resume-preview-toolbar">
                    <span />
                    <span />
                    <span />
                    <p className="font-mono text-[10px] text-muted">
                      {resume.fileName}
                    </p>
                  </div>
                  <div className="resume-preview-body">
                    <p className="font-display text-sm font-semibold text-foreground">
                      Faez Mohammed
                    </p>
                    <p className="mt-1 text-xs text-accent">{resume.role}</p>
                    <div className="resume-preview-lines mt-5">
                      <span className="w-full" />
                      <span className="w-[92%]" />
                      <span className="w-[88%]" />
                      <span className="w-full" />
                      <span className="w-[75%]" />
                      <span className="w-[95%]" />
                      <span className="w-[60%]" />
                    </div>
                    <div className="resume-preview-badge">PDF</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

function DownloadIcon() {
  return (
    <svg
      aria-hidden
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}
