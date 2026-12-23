import type { Metadata } from "next";
import Link from "next/link";
import { SystemDesignCard } from "@/components/architecture/SystemDesignCard";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projectSystemDesigns } from "@/data/project-system-designs";

export const metadata: Metadata = {
  title: "System Design",
  description:
    "System architecture for projects designed and built for this portfolio.",
};

export default function ViewSystemDesignPage() {
  return (
    <main id="main-content" className="pb-12 pt-8">
      <Container className="grid gap-8">
        <Link
          href="/#architecture"
          className="w-fit text-sm text-accent-strong transition-colors duration-200 hover:text-ink"
        >
          ← Back to architecture
        </Link>
        <div className="flex flex-col items-center gap-4 text-center">
          <SectionHeading
            eyebrow="Architecture"
            title="System Design"
            description="A selection of system architecture for worked projects, covering hosting, request flow, and deployment."
            className="mx-auto"
          />
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projectSystemDesigns.map((design, index) => (
            <SystemDesignCard
              key={design.slug}
              design={design}
              priority={index === 0}
            />
          ))}
        </div>
      </Container>
    </main>
  );
}
