export const contact = {
  email: "mohammedfaez064@gmail.com",
  linkedin: "https://www.linkedin.com/in/faez-mohammed",
  github: "https://github.com",
  location: "Available for remote & on-site",
  availability: "Open to opportunities",
};

export const contactMethods = [
  {
    id: "email",
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    description: "Best for project inquiries and collaborations",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "Connect with me",
    href: contact.linkedin,
    description: "Let's network and discuss opportunities",
    external: true,
  },
  {
    id: "github",
    label: "GitHub",
    value: "View my code",
    href: contact.github,
    description: "Explore repositories and open-source work",
    external: true,
  },
] as const;
