import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { TechIcon } from "@/components/icons/TechIcon";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { Panel } from "@/components/ui/Panel";
import { aiCapabilities, getAiCapability } from "@/data/ai";

export function generateStaticParams() {
  return aiCapabilities.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const capability = getAiCapability(slug);

  if (!capability) {
    return {
      title: "AI Engineering",
    };
  }

  return {
    title: capability.title,
    description: capability.definition,
  };
}

export default async function AiCapabilityPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const capability = getAiCapability(slug);

  if (!capability) {
    notFound();
  }

  return (
    <main id="main-content" className="pb-12 pt-24">
      <Container className="grid max-w-3xl gap-6">
        <Link
          href="/#ai"
          className="w-fit text-sm text-accent-strong transition-colors duration-200 hover:text-ink"
        >
          ← Back to AI Engineering
        </Link>
        <div>
          <Badge tone="accent">AI Engineering</Badge>
          <div className="mt-4 flex items-center gap-3">
            <TechIcon name={capability.icon} className="size-8 shrink-0" />
            <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {capability.title}
            </h1>
          </div>
          {capability.subtitle ? (
            <p className="mt-3 text-base leading-7 text-muted">
              {capability.subtitle}
            </p>
          ) : null}
        </div>
        <Panel className="p-5 sm:p-6">
          <p className="text-base leading-7 text-muted">{capability.definition}</p>
          <section className="mt-6">
            <h2 className="text-sm font-semibold tracking-wide text-ink">
              Key concepts
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {capability.keyConcepts.map((concept) => (
                <li
                  key={concept}
                  className="rounded-full border border-line px-3 py-1 text-xs text-muted"
                >
                  {concept}
                </li>
              ))}
            </ul>
          </section>
        </Panel>
        <Panel className="p-5 sm:p-6">
          <h2 className="text-sm font-semibold tracking-wide text-ink">
            Learning resources
          </h2>
          <ul className="mt-4 grid gap-2">
            {capability.learningResources.map((resource) => (
              <li key={resource.href}>
                <a
                  href={resource.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="flex items-center justify-between gap-3 rounded-xl border border-line bg-navy-950/60 px-4 py-3 text-sm text-ink transition-[border-color,background-color] duration-200 hover:border-accent/40 hover:bg-overlay"
                >
                  <span>{resource.label}</span>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-accent-strong"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Panel>
      </Container>
    </main>
  );
}
