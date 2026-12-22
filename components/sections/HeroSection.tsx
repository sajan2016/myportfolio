import Image from "next/image";
import { ArrowRight, BriefcaseBusiness, Code2, Layers3 } from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import { TechIcon } from "@/components/icons/TechIcon";
import { Button } from "@/components/ui/Button";
import { ProfileImage } from "@/components/ui/ProfileImage";
import { profile } from "@/data/profile";

const statIcons = [Code2, Layers3, BriefcaseBusiness];

export function HeroSection() {
  return (
    <section
      id="home"
      className="hero-section section-anchor relative isolate overflow-hidden bg-[var(--background)]"
    >
      <div className="hero-decor pointer-events-none absolute inset-0 z-0" aria-hidden="true">
        <div className="hero-wave absolute inset-x-0 bottom-0">
          <Image
            src="/images/hero-particle-wave.png"
            alt=""
            fill
            sizes="100vw"
            loading="eager"
            className="hero-wave__image object-cover object-[center_bottom]"
          />
          <div className="hero-wave__tint absolute inset-0" />
          <div className="hero-wave__fade absolute inset-0" />
        </div>
        <div className="hero-overlay absolute inset-0" />
      </div>

      <div className="hero-container relative z-10">
        <div className="hero-left">
          <div className="hero-copy">
            <p className="text-sm text-accent-strong">{profile.greeting}</p>
            <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.15rem] xl:text-[3.35rem]">
              <span className="text-ink">{profile.firstName} </span>
              <span className="bg-gradient-to-r from-accent to-electric bg-clip-text text-transparent">
                {profile.lastName}
              </span>
            </h1>
            <p className="mt-3 text-base text-muted">{profile.headline}</p>
            <p className="hero-intro mt-4 text-sm leading-6 text-muted">{profile.intro}</p>
          </div>

          <div className="hero-actions">
            <Button href="#projects" className="rounded-full px-5">
              View Projects
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
            <Button
              href={profile.links.github.href || undefined}
              variant="secondary"
              disabled={!profile.links.github.href}
              className="rounded-full px-5"
            >
              <GitHubIcon className="size-4" />
              GitHub
            </Button>
          </div>

          <dl className="hero-stats">
            {profile.stats.map((stat, index) => {
              const Icon = statIcons[index] ?? Code2;
              return (
                <div key={stat.label} className="flex items-start gap-2">
                  <Icon className="mt-0.5 size-4 text-accent" aria-hidden="true" />
                  <div>
                    <dt className="sr-only">{stat.label}</dt>
                    <dd className="text-sm font-semibold text-ink">{stat.value}</dd>
                    <p className="text-[11px] text-muted">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </dl>
        </div>

        <div className="hero-visual">
          <div className="portrait-container">
            <div className="hero-glow" />
            <div className="hero-glow hero-glow--secondary" />
            <div className="hero-globe" aria-hidden="true">
              <Image
                src="/images/hero-network-globe.png"
                alt=""
                fill
                sizes="(max-width: 767px) 78vw, (max-width: 1023px) 42vw, 28vw"
                loading="eager"
                className="hero-globe__image object-contain"
              />
              <div className="hero-globe__tint absolute inset-0" />
              <div className="hero-globe__shade absolute inset-0" />
            </div>
            <ProfileImage />
          </div>
        </div>

        <div className="hero-cards">
          {profile.highlights.map((item) => (
            <div key={item.title} className="hero-card">
              <span className="hero-card__icon">
                <TechIcon name={item.icon} className="size-5" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-ink">{item.title}</p>
                <p className="text-xs leading-5 text-muted">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
