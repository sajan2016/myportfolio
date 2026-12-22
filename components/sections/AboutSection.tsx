import { BriefcaseBusiness, GraduationCap, Heart, MapPin } from "lucide-react";
import { GlassCube3D } from "@/components/about/GlassCube3D";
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
        <div className="about-visual relative min-h-64 overflow-hidden rounded-xl border border-line">
          <GlassCube3D />
        </div>
      </div>
    </Panel>
  );
}
