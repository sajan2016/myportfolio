import { Panel } from "@/components/ui/Panel";
import { Reveal } from "@/components/ui/Reveal";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { experience } from "@/data/experience";

export function ExperienceSection() {
  return (
    <Panel id="experience" className="section-anchor p-5">
      <SectionTitle>Experience</SectionTitle>
      <ol className="experience-timeline relative mt-5 space-y-5 pl-5">
        {experience.map((item, index) => (
          <li key={item.id} className="relative">
            <span className="experience-timeline__node" />
            <Reveal delayMs={index * 80}>
              <div className="experience-card">
                <span className="experience-card__mark">
                  {item.company.charAt(0)}
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink">{item.company}</p>
                  <p className="text-xs text-muted">
                    {item.role} · {item.start} – {item.end}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">{item.summary}</p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
