import { TechStackAnimation } from "@/components/skills/TechStackAnimation";
import { Panel } from "@/components/ui/Panel";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function SkillsSection() {
  return (
    <Panel id="skills" className="section-anchor flex h-full flex-col p-5">
      <SectionTitle>Tech Stack</SectionTitle>
      <div className="mt-4 flex min-h-0 flex-1 items-center">
        <TechStackAnimation />
      </div>
    </Panel>
  );
}
