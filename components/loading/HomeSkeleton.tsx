import { Shimmer } from "@/components/ui/Shimmer";
import { Container } from "@/components/ui/Container";
import { Panel } from "@/components/ui/Panel";

function SectionTitleSkeleton() {
  return (
    <div className="flex items-center gap-2">
      <Shimmer className="h-4 w-0.5 rounded-full" />
      <Shimmer className="h-5 w-36" />
    </div>
  );
}

function ProjectCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-navy-900/90">
      <Shimmer className="aspect-[16/9] w-full rounded-none" />
      <div className="space-y-2 p-3">
        <Shimmer className="h-4 w-2/3" />
        <Shimmer className="h-3 w-full" />
        <Shimmer className="h-3 w-5/6" />
        <div className="flex gap-1.5 pt-1">
          <Shimmer className="h-4 w-14 rounded-full" />
          <Shimmer className="h-4 w-16 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function HomeSkeleton() {
  return (
    <main id="main-content" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading portfolio</span>

      <section className="portfolio-banner-section section-anchor relative isolate overflow-hidden">
        <div className="portfolio-banner-container relative z-10">
          <div className="portfolio-banner-left">
            <div className="portfolio-banner-copy space-y-3">
              <Shimmer className="h-4 w-24" />
              <Shimmer className="h-12 w-[min(100%,18rem)] sm:h-14" />
              <Shimmer className="h-5 w-56" />
              <Shimmer className="h-8 w-[min(100%,22rem)] rounded-full" />
              <Shimmer className="h-4 w-full max-w-md" />
              <Shimmer className="h-4 w-5/6 max-w-sm" />
            </div>
            <div className="portfolio-banner-actions">
              <Shimmer className="h-10 w-36 rounded-full" />
              <Shimmer className="h-10 w-28 rounded-full" />
            </div>
            <div className="portfolio-banner-stats">
              {Array.from({ length: 3 }, (_, index) => (
                <div key={index} className="space-y-2">
                  <Shimmer className="h-4 w-16" />
                  <Shimmer className="h-3 w-20" />
                </div>
              ))}
            </div>
          </div>

          <div className="portfolio-banner-visual">
            <div className="workplace-figure-container">
              <Shimmer className="absolute inset-[10%_8%_4%] rounded-[1.4rem]" />
            </div>
          </div>

          <div className="portfolio-banner-cards">
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="portfolio-banner-card">
                <Shimmer className="size-11 rounded-[0.85rem]" />
                <div className="min-w-0 flex-1 space-y-2">
                  <Shimmer className="h-4 w-32" />
                  <Shimmer className="h-3.5 w-40" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Container className="below-fold grid gap-4 pb-8 lg:grid-cols-2">
        <Panel className="p-5">
          <SectionTitleSkeleton />
          <div className="mt-4 grid gap-5 md:grid-cols-[1fr_1.05fr]">
            <div className="space-y-3">
              <Shimmer className="h-3 w-full" />
              <Shimmer className="h-3 w-11/12" />
              <Shimmer className="h-3 w-full" />
              <Shimmer className="h-3 w-4/5" />
              <div className="space-y-2 pt-3">
                {Array.from({ length: 4 }, (_, index) => (
                  <Shimmer key={index} className="h-4 w-40" />
                ))}
              </div>
            </div>
            <Shimmer className="min-h-64 w-full rounded-xl" />
          </div>
        </Panel>

        <Panel className="p-5">
          <SectionTitleSkeleton />
          <div className="mt-5 space-y-5">
            {Array.from({ length: 2 }, (_, index) => (
              <div key={index} className="experience-card">
                <Shimmer className="size-9 rounded-lg" />
                <div className="min-w-0 flex-1 space-y-2">
                  <Shimmer className="h-4 w-28" />
                  <Shimmer className="h-3 w-40" />
                  <Shimmer className="h-3 w-full" />
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </Container>

      <Container className="below-fold grid gap-4 pb-8 lg:grid-cols-[0.85fr_1.35fr]">
        <Panel className="flex h-full flex-col p-5">
          <SectionTitleSkeleton />
          <Shimmer className="mt-4 aspect-[3/2] w-full rounded-xl" />
        </Panel>

        <Panel className="flex h-full flex-col p-5">
          <SectionTitleSkeleton />
          <div className="grid flex-1 gap-3 py-4 md:grid-cols-3">
            {Array.from({ length: 3 }, (_, index) => (
              <ProjectCardSkeleton key={index} />
            ))}
          </div>
          <Shimmer className="mt-auto h-24 w-full rounded-xl" />
        </Panel>
      </Container>

      <Container className="below-fold pb-4">
        <Panel className="p-5">
          <div className="flex items-center justify-between gap-3">
            <SectionTitleSkeleton />
            <Shimmer className="h-4 w-36" />
          </div>
          <Shimmer className="mt-4 h-[13.75rem] w-full rounded-xl md:h-[18.5rem]" />
        </Panel>
      </Container>
      <Container className="below-fold grid gap-4 pb-10 lg:grid-cols-2">
        <Panel className="p-5">
          <SectionTitleSkeleton />
          <div className="mt-4 grid gap-3">
            {Array.from({ length: 3 }, (_, index) => (
              <Shimmer key={index} className="h-20 w-full rounded-xl" />
            ))}
          </div>
        </Panel>
        <Shimmer className="min-h-56 w-full rounded-2xl" />
      </Container>
    </main>
  );
}
