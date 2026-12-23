import { ChevronRight } from "lucide-react";
import { TechIcon } from "@/components/icons/TechIcon";
import { TiltCard } from "@/components/ui/TiltCard";
import { profile } from "@/data/profile";

export function PortfolioBannerTechCards() {
  return (
    <div className="portfolio-banner-cards">
      {profile.highlights.map((item) => (
        <TiltCard key={item.title} className="portfolio-banner-card" intensity={7}>
          <span className="portfolio-banner-card__icon">
            <TechIcon name={item.icon} className="size-6" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="portfolio-banner-card__title">{item.title}</p>
            <p className="portfolio-banner-card__desc">{item.description}</p>
          </div>
          <ChevronRight className="portfolio-banner-card__chevron" aria-hidden="true" />
        </TiltCard>
      ))}
    </div>
  );
}
