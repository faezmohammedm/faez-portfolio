import ScrollReveal from "@/components/ScrollReveal";
import { contact, contactMethods } from "@/data/contact";

export default function Contact() {
  return (
    <section id="contact" className="relative border-t border-border px-6 py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="contact-glow absolute bottom-0 left-1/4 h-[320px] w-[320px] rounded-full" />
      </div>

      <div className="mx-auto max-w-5xl">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <ScrollReveal className="lg:col-span-5">
            <div className="contact-intro">
              <div className="flex items-center gap-3">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-40" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-emerald-400/90">
                  {contact.availability}
                </p>
              </div>

              <p className="mt-6 font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent">
                Contact
              </p>
              <h2 className="font-display mt-3 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
                Let&apos;s build something{" "}
                <span className="text-accent">together</span>
              </h2>
              <p className="mt-4 text-base leading-[1.75] text-muted sm:text-lg">
                Have a project in mind, need a Flutter developer, or want to
                collaborate? I&apos;d love to hear from you — I typically
                respond within 24 hours.
              </p>

              <p className="mt-6 font-mono text-xs text-muted">
                {contact.location}
              </p>

              <a
                href={`mailto:${contact.email}`}
                className="contact-email-cta group mt-8"
              >
                <MailIcon />
                <span>{contact.email}</span>
                <span
                  aria-hidden
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                >
                  &rarr;
                </span>
              </a>
            </div>
          </ScrollReveal>

          <div className="grid gap-3 sm:gap-4 lg:col-span-7">
            {contactMethods.map((method, index) => (
              <ScrollReveal key={method.id} delay={80 + index * 90}>
                <a
                  href={method.href}
                  {...("external" in method && method.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="contact-method group"
                >
                  <span className="contact-method-icon">
                    {method.id === "email" && <MailIcon />}
                    {method.id === "linkedin" && <LinkedInIcon />}
                    {method.id === "github" && <GitHubIcon />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-3">
                      <span className="font-display text-base font-semibold tracking-[-0.02em] text-foreground">
                        {method.label}
                      </span>
                      <span
                        aria-hidden
                        className="text-muted transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-accent"
                      >
                        &rarr;
                      </span>
                    </span>
                    <span className="mt-0.5 block text-sm text-accent">
                      {method.value}
                    </span>
                    <span className="mt-1 block text-sm leading-relaxed text-muted">
                      {method.description}
                    </span>
                  </span>
                  <span aria-hidden className="contact-method-line" />
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function MailIcon() {
  return (
    <svg
      aria-hidden
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      aria-hidden
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      aria-hidden
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
    </svg>
  );
}
