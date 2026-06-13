import AnimatedSection from "@/components/AnimatedSection";
import SectionBridge from "@/components/SectionBridge";
import type { ReactNode } from "react";

interface PageSectionProps {
  children: ReactNode;
}

export default function PageSection({ children }: PageSectionProps) {
  return (
    <>
      <SectionBridge />
      <AnimatedSection>{children}</AnimatedSection>
    </>
  );
}
