export interface Project {
  id: string;
  slug: string;
  title: string;
  description: string;
  overview: string;
  role: string;
  year: string;
  tags: string[];
  features: string[];
  images: { src: string; alt: string }[];
  github?: string;
}
