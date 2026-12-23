import { AboutSection } from "@/components/sections/AboutSection";
import { AiSection } from "@/components/sections/AiSection";
import { ArchitectureSection } from "@/components/sections/ArchitectureSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { PortfolioBanner } from "@/components/sections/PortfolioBanner";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { Container } from "@/components/ui/Container";

export const ensureStatic = "navigation";

export default function Home() {
  return (
    <main id="main-content">
      <PortfolioBanner />
      <Container className="below-fold grid gap-4 pb-8 lg:grid-cols-2">
        <AboutSection />
        <ExperienceSection />
      </Container>
      <Container className="below-fold grid gap-4 pb-8 lg:grid-cols-[0.85fr_1.35fr]">
        <SkillsSection />
        <ProjectsSection />
      </Container>
      <Container className="below-fold pb-4">
        <ArchitectureSection />
      </Container>
      <Container className="below-fold grid gap-4 pb-10 lg:grid-cols-2">
        <AiSection />
        <ContactSection />
      </Container>
    </main>
  );
}
