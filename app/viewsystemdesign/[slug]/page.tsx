import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ShimmerImage } from "@/components/ui/ShimmerImage";
import { Container } from "@/components/ui/Container";
import {
  getProjectSystemDesign,
  projectSystemDesigns,
} from "@/data/project-system-designs";

export function generateStaticParams() {
  return projectSystemDesigns
    .filter((design) => !design.placeholder)
    .map((design) => ({ slug: design.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const design = getProjectSystemDesign(slug);

  if (!design) {
    return {
      title: "System Design",
    };
  }

  return {
    title: `${design.title} System Design`,
    description: design.summary,
  };
}

export default async function ProjectSystemDesignPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const design = getProjectSystemDesign(slug);

  if (!design?.diagram) {
    notFound();
  }

  return (
    <main id="main-content" className="pb-10 pt-8">
      <Container className="grid min-w-0 gap-6">
        <Link
          href="/viewsystemdesign"
          className="w-fit text-sm text-accent-strong transition-colors duration-200 hover:text-ink"
        >
          ← Back to system design
        </Link>
        <div className="relative w-full overflow-hidden rounded-2xl border border-line bg-white">
          <div
            className="relative w-full"
            style={{
              aspectRatio: `${design.diagram.width} / ${design.diagram.height}`,
            }}
          >
            <ShimmerImage
              src={design.diagram.src}
              alt={design.diagram.alt}
              fill
              sizes="(max-width: 1280px) calc(100vw - 2rem), 1216px"
              preload
              fetchPriority="high"
              className="object-contain"
            />
          </div>
        </div>
      </Container>
    </main>
  );
}
