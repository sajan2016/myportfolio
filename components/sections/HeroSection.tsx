import { HeroIntro } from "@/components/hero/HeroIntro";
import { HeroTechCards } from "@/components/hero/HeroTechCards";
import { HeroVisual } from "@/components/hero/HeroVisual";
import { HeroWaves } from "@/components/hero/HeroWaves";

export function HeroSection() {
  return (
    <section
      id="home"
      className="hero-section section-anchor relative isolate overflow-hidden bg-[var(--background)]"
    >
      <div className="hero-decor pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <HeroWaves />
        <div className="hero-overlay absolute inset-0" />
      </div>

      <div className="hero-container relative z-10">
    
        <HeroIntro />
        <HeroVisual />
        <HeroTechCards />
      </div>
    </section>
  );
}
