import { Shimmer } from "@/components/ui/Shimmer";
import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <main id="main-content" className="pb-12 pt-8" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading system design</span>
      <Container className="grid gap-8">
        <Shimmer className="h-4 w-40" />
        <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4">
          <Shimmer className="h-6 w-28 rounded-full" />
          <Shimmer className="h-10 w-56" />
          <Shimmer className="h-4 w-full max-w-lg" />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-line bg-navy-900/90"
            >
              <Shimmer className="aspect-[16/9] w-full rounded-none" />
              <div className="space-y-2 p-4">
                <Shimmer className="h-5 w-2/3" />
                <Shimmer className="h-3 w-full" />
                <Shimmer className="h-3 w-5/6" />
                <div className="flex gap-1.5 pt-1">
                  <Shimmer className="h-4 w-14 rounded-full" />
                  <Shimmer className="h-4 w-16 rounded-full" />
                </div>
                <Shimmer className="mt-2 h-8 w-28 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </Container>
    </main>
  );
}
