import { ChevronRight } from "lucide-react";
import { TechIcon } from "@/components/icons/TechIcon";
import { TiltCard } from "@/components/ui/TiltCard";
import { profile } from "@/data/profile";

export function HeroTechCards() {
  return (
    <div className="hero-cards">
      {profile.highlights.map((item) => (
        <TiltCard key={item.title} className="hero-card" intensity={7}>
          <span className="hero-card__icon">
            <TechIcon name={item.icon} className="size-5" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium text-ink">{item.title}</p>
            <p className="text-xs leading-5 text-muted">{item.description}</p>
          </div>
          <ChevronRight className="hero-card__chevron size-4" aria-hidden="true" />
        </TiltCard>
      ))}
    </div>
  );
}
