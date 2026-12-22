import { BriefcaseBusiness, GraduationCap, Heart, MapPin } from "lucide-react";
import { Panel } from "@/components/ui/Panel";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { profile } from "@/data/profile";

const factIcons = [MapPin, GraduationCap, BriefcaseBusiness, Heart];

export function AboutSection() {
  return (
    <Panel id="about" className="section-anchor p-5">
      <SectionTitle>{profile.about.title}</SectionTitle>
      <div className="mt-4 grid gap-5 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          {profile.about.paragraphs.map((paragraph) => (
            <p key={paragraph} className="mb-3 text-sm leading-6 text-muted">
              {paragraph}
            </p>
          ))}
          <ul className="mt-4 space-y-2">
            {profile.about.facts.map((fact, index) => {
              const Icon = factIcons[index] ?? MapPin;
              return (
                <li key={fact.label} className="flex items-center gap-2 text-sm text-ink">
                  <Icon className="size-4 text-accent" aria-hidden="true" />
                  <span className={fact.placeholder ? "text-muted" : undefined}>
                    {fact.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="relative min-h-40 overflow-hidden rounded-xl border border-line bg-[radial-gradient(circle_at_30%_20%,color-mix(in_oklab,var(--theme-accent)_25%,transparent),transparent_45%),linear-gradient(180deg,var(--theme-navy-800),var(--theme-navy-950))]">
          <div className="absolute inset-x-8 bottom-6 h-16 rounded-[100%] bg-accent/20 blur-xl" />
          <div className="absolute left-1/2 top-8 h-20 w-28 -translate-x-1/2 rounded-md border border-accent/40 bg-navy-950/80 shadow-glow">
            <div className="flex h-full items-center justify-center font-mono text-lg text-accent-strong">
              {"</>"}
            </div>
          </div>
          <div className="absolute bottom-8 left-10 h-8 w-8 rounded-full bg-electric/30" />
          <div className="absolute bottom-10 right-12 h-6 w-10 rounded-full border border-hairline bg-overlay" />
        </div>
      </div>
    </Panel>
  );
}
