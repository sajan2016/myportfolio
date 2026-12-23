import type { ExperienceItem } from "@/types";

type ExperienceCardProps = {
  item: ExperienceItem;
};

export function ExperienceCard({ item }: ExperienceCardProps) {
  return (
    <div className="experience-card">
      <span className="experience-card__mark">{item.company.charAt(0)}</span>
      <div>
        <p className="text-sm font-semibold text-ink">{item.company}</p>
        <p className="text-xs text-muted">
          {item.role} · {item.start} – {item.end}
        </p>
        <p className="mt-2 text-sm leading-6 text-muted">{item.summary}</p>
      </div>
    </div>
  );
}
