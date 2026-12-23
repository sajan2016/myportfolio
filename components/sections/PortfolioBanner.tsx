import { PortfolioBannerIntro } from "@/components/portfoliobanner/PortfolioBannerIntro";
import { PortfolioBannerTechCards } from "@/components/portfoliobanner/PortfolioBannerTechCards";
import { PortfolioBannerVisual } from "@/components/portfoliobanner/PortfolioBannerVisual";
import {
  WorkplaceScene,
  WorkplaceSceneBackgrounds,
} from "@/components/portfoliobanner/WorkplaceSceneAnimation";

export function PortfolioBanner() {
  return (
    <WorkplaceScene>
      <section
        id="home"
        className="portfolio-banner-section section-anchor relative isolate overflow-hidden bg-[var(--background)]"
      >
        <div className="portfolio-banner-decor pointer-events-none absolute inset-0 z-0" aria-hidden="true">
          <WorkplaceSceneBackgrounds />
          <div className="portfolio-banner-overlay absolute inset-0" />
        </div>

        <div className="portfolio-banner-container relative z-10">
          <PortfolioBannerIntro />
          <PortfolioBannerVisual />
          <PortfolioBannerTechCards />
        </div>
      </section>
    </WorkplaceScene>
  );
}
