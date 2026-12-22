import { Panel } from "@/components/ui/Panel";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { experience } from "@/data/experience";

export function ExperienceSection() {
  return (
    <Panel id="experience" className="section-anchor p-5">
      <SectionTitle>Experience</SectionTitle>
      <ol className="relative mt-5 space-y-6 border-l border-accent/30 pl-5">
        {experience.map((item) => (
          <li key={item.id} className="relative">
            <span className="absolute -left-[1.54rem] top-1.5 size-2.5 rounded-full bg-accent shadow-glow" />
            <div className="flex items-start gap-3">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-line bg-navy-800 font-display text-sm font-semibold text-accent-strong">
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
          </li>
        ))}
      </ol>
    </Panel>
  );
}
