import { ArrowRight, BriefcaseBusiness, Code2, Layers3 } from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import { Button } from "@/components/ui/Button";
import { profile } from "@/data/profile";

const statIcons = [Code2, Layers3, BriefcaseBusiness];

export function HeroIntro() {
  return (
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
  );
}
