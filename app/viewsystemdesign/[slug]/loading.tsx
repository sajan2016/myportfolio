import { Shimmer } from "@/components/ui/Shimmer";
import { Container } from "@/components/ui/Container";

export default function Loading() {
  return (
    <main id="main-content" className="pb-10 pt-8" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading system design diagram</span>
      <Container className="grid gap-6">
        <Shimmer className="h-4 w-44" />
        <Shimmer className="aspect-[1024/523] w-full rounded-2xl" />
      </Container>
    </main>
  );
}
