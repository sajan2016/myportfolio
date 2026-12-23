import { Shimmer } from "@/components/ui/Shimmer";
import { Container } from "@/components/ui/Container";
import { Panel } from "@/components/ui/Panel";

export default function Loading() {
  return (
    <main id="main-content" className="pb-12 pt-24" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading AI Engineering details</span>
      <Container className="grid max-w-3xl gap-6">
        <Shimmer className="h-4 w-48" />
        <div className="space-y-3">
          <Shimmer className="h-6 w-28 rounded-full" />
          <Shimmer className="h-10 w-64" />
          <Shimmer className="h-4 w-52" />
        </div>
        <Panel className="space-y-4 p-5 sm:p-6">
          <Shimmer className="h-4 w-full" />
          <Shimmer className="h-4 w-11/12" />
          <Shimmer className="h-4 w-5/6" />
          <div className="flex flex-wrap gap-2 pt-2">
            <Shimmer className="h-6 w-20 rounded-full" />
            <Shimmer className="h-6 w-24 rounded-full" />
            <Shimmer className="h-6 w-16 rounded-full" />
          </div>
        </Panel>
        <Panel className="space-y-3 p-5 sm:p-6">
          <Shimmer className="h-4 w-36" />
          <Shimmer className="h-12 w-full rounded-xl" />
          <Shimmer className="h-12 w-full rounded-xl" />
          <Shimmer className="h-12 w-full rounded-xl" />
        </Panel>
      </Container>
    </main>
  );
}
