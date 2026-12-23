import { Shimmer } from "@/components/ui/Shimmer";
import { Container } from "@/components/ui/Container";
import { Panel } from "@/components/ui/Panel";

export function ProjectsSkeleton() {
  return (
    <main id="main-content" className="pb-10 pt-8" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading projects</span>
      <Container className="grid gap-6">
        <Shimmer className="h-4 w-28" />
        <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4">
          <Shimmer className="h-6 w-24 rounded-full" />
          <Shimmer className="h-10 w-56" />
          <Shimmer className="h-4 w-full max-w-lg" />
          <Shimmer className="h-4 w-4/5 max-w-md" />
        </div>
        <Panel className="p-5">
          <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3">
            {Array.from({ length: 8 }, (_, index) => (
              <div
                key={index}
                className="w-full sm:w-[calc(50%-0.375rem)] lg:w-[calc(33.333%-0.5rem)]"
              >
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
              </div>
            ))}
          </div>
        </Panel>
      </Container>
    </main>
  );
}
