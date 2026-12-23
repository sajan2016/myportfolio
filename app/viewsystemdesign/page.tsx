import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Panel } from "@/components/ui/Panel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { architectureShowcase } from "@/data/architecture";

export const metadata: Metadata = {
  title: "System Design",
  description:
    "Company system architecture diagrams for Amazon, Atlassian, WhatsApp, YouTube, and Uber.",
};

export default function ViewSystemDesignPage() {
  return (
    <main id="main-content" className="pb-10 pt-8">
      <Container className="grid gap-6">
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
            description="Reference architecture diagrams for Amazon, Atlassian, WhatsApp, YouTube, and Uber."
            className="mx-auto"
          />
        </div>
        <div className="grid gap-4">
          {architectureShowcase.map((item, index) => (
            <Panel key={item.id} className="overflow-hidden p-4 sm:p-5">
              <h2 className="mb-3 font-display text-lg font-semibold tracking-tight text-ink">
                {item.company}
              </h2>
              <div className="overflow-hidden rounded-xl border border-line bg-navy-950/50">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "low"}
                  sizes="(max-width: 768px) 100vw, 1100px"
                  className="h-auto w-full object-contain"
                />
              </div>
            </Panel>
          ))}
        </div>
      </Container>
    </main>
  );
}
