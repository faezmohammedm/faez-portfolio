import PageSection from "@/components/PageSection";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Resume from "@/components/sections/Resume";
import Skills from "@/components/sections/Skills";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <PageSection>
        <About />
      </PageSection>
      <PageSection>
        <Resume />
      </PageSection>
      <PageSection>
        <Skills />
      </PageSection>
      <PageSection>
        <Projects />
      </PageSection>
      <PageSection>
        <Contact />
      </PageSection>
    </main>
  );
}
