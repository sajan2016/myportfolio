import { BriefcaseBusiness, Code2, Layers3 } from "lucide-react";
import { GitHubIcon, LeetCodeIcon } from "@/components/icons/BrandIcons";
import { Button } from "@/components/ui/Button";
import { profile } from "@/data/profile";

const statIcons = [Code2, Layers3, BriefcaseBusiness];

export function PortfolioBannerIntro() {
  return (
    <div className="portfolio-banner-left">
      <div className="portfolio-banner-copy">
        <p className="text-sm text-accent-strong">{profile.greeting}</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.15rem] xl:text-[3.35rem]">
          <span className="text-ink">{profile.firstName} </span>
          <span className="bg-gradient-to-r from-accent to-electric bg-clip-text text-transparent">
            {profile.lastName}
          </span>
        </h1>
        <p className="mt-3 text-base text-muted">{profile.headline}</p>
        <p className="portfolio-banner-availability mt-3">
          <span className="portfolio-banner-availability__status">
            <span className="portfolio-banner-availability__dot" aria-hidden="true" />
            {profile.availability.status}
          </span>
          <span className="portfolio-banner-availability__divider" aria-hidden="true" />
          <span className="portfolio-banner-availability__modes">
            {profile.availability.modes.join(" · ")}
          </span>
        </p>
        <p className="portfolio-banner-intro mt-4 text-sm leading-6 text-muted">{profile.intro}</p>
      </div>

      <div className="portfolio-banner-actions">
        <Button
          href="https://leetcode.com/u/sajanmylife/"
          className="rounded-full px-5"
        >
          <LeetCodeIcon className="size-4" />
          View Leetcode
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

      <dl className="portfolio-banner-stats">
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
