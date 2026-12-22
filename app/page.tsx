import { SiteHeader } from "@/components/navigation/SiteHeader";
import { AboutSection } from "@/components/sections/AboutSection";
import { AiSection } from "@/components/sections/AiSection";
import { ArchitectureSection } from "@/components/sections/ArchitectureSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { Container } from "@/components/ui/Container";

export const ensureStatic = "navigation";

export default function Home() {
  return (
    <>
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-3 focus:py-2 focus:text-navy-950"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main>
        <HeroSection />
        <Container className="below-fold grid gap-4 pb-8 lg:grid-cols-2">
          <AboutSection />
          <ExperienceSection />
        </Container>
        <Container className="below-fold grid gap-4 pb-8 lg:grid-cols-[0.85fr_1.35fr]">
          <SkillsSection />
          <ProjectsSection />
        </Container>
        <Container className="below-fold grid gap-4 pb-10 lg:grid-cols-[1.05fr_1fr_0.95fr]">
          <ArchitectureSection />
          <AiSection />
          <ContactSection />
        </Container>
      </main>
    </>
  );
}
