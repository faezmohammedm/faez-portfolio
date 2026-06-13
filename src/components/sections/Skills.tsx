import ScrollReveal from "@/components/ScrollReveal";
import SectionHeading from "@/components/SectionHeading";

const skillGroups = [
  {
    category: "Flutter Development",
    skills: [
      "Flutter",
      "Dart",
      "Responsive UI",
      "Cross-Platform Development"
    ],
  },
  {
    category: "Web Development",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS"
    ],
  },
  {
    category: "State Management & APIs",
    skills: [
      "GetX",
      "Provider",
      "REST APIs",
      "Dio"
    ],
  },
  {
    category: "Backend & Integrations",
    skills: [
      "Firebase",
      "Firestore",
      "Firebase Auth",
      "WhatsApp Business API",
      "Cloud Functions",
      "Api Integrations"
    ],
  },
  {
    category: "Tools",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "Firebase Console",
      "Figma",
      "Chrome DevTools",
      "Xcode",
      "Jira"
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative border-t border-border px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal>
          <SectionHeading
            label="Skills"
            title="Technologies I work with"
            description="A focused toolkit for building fast, reliable products across mobile and web."
          />
        </ScrollReveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {skillGroups.map((group, index) => (
            <ScrollReveal
              key={group.category}
              delay={70 + index * 80}
              className="h-full"
            >
              <article className="skills-card group h-full">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
                    {group.category}
                  </h3>
                  <span className="skills-card-dot" aria-hidden />
                </div>
                <ul className="mt-3.5 flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <span className="skills-pill">{skill}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
