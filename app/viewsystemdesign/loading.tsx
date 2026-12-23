import { Shimmer } from "@/components/ui/Shimmer";
import { Container } from "@/components/ui/Container";
import { Panel } from "@/components/ui/Panel";

export default function Loading() {
  return (
    <main id="main-content" className="pb-10 pt-8" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading system design</span>
      <Container className="grid gap-6">
        <Shimmer className="h-4 w-40" />
        <div className="mx-auto flex w-full max-w-2xl flex-col items-center gap-4">
          <Shimmer className="h-6 w-28 rounded-full" />
          <Shimmer className="h-10 w-56" />
          <Shimmer className="h-4 w-full max-w-lg" />
        </div>
        {Array.from({ length: 3 }, (_, index) => (
          <Panel key={index} className="p-5">
            <Shimmer className="mb-3 h-6 w-32" />
            <Shimmer className="aspect-[16/10] w-full rounded-xl" />
          </Panel>
        ))}
      </Container>
    </main>
  );
}
