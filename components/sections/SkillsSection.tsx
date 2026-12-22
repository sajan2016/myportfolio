import { SkillsConstellation3D } from "@/components/skills/SkillsConstellation3D";
import { TechIcon } from "@/components/icons/TechIcon";
import { Panel } from "@/components/ui/Panel";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { skillCategories } from "@/data/skills";

export function SkillsSection() {
  return (
    <Panel id="skills" className="section-anchor p-5">
      <SectionTitle>Tech Stack</SectionTitle>
      <SkillsConstellation3D />
      <div className="mt-4 space-y-4">
        {skillCategories.map((category) => (
          <div
            key={category.id}
            className="grid grid-cols-[7.5rem_1fr] items-center gap-3"
          >
            <p className="text-xs text-muted">{category.title}</p>
            <ul className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <li
                  key={skill.name}
                  title={skill.name}
                  className="skill-chip inline-flex size-9 items-center justify-center rounded-lg border border-line bg-navy-950/70"
                >
                  <TechIcon name={skill.icon} className="size-5" />
                  <span className="sr-only">{skill.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Panel>
  );
}
