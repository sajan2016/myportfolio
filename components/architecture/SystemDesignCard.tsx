"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ShimmerImage } from "@/components/ui/ShimmerImage";
import { TiltCard } from "@/components/ui/TiltCard";
import type { ProjectSystemDesign } from "@/types";

type SystemDesignCardProps = {
  design: ProjectSystemDesign;
  priority?: boolean;
};

function CardBody({
  design,
  priority,
}: {
  design: ProjectSystemDesign;
  priority: boolean;
}) {
  const isPlaceholder = Boolean(design.placeholder);

  return (
    <>
      <div
        className={`project-card__media relative aspect-[16/9] ${
          isPlaceholder ? "bg-navy-800" : "bg-white"
        }`}
      >
        <ShimmerImage
          src={design.thumbnail.src}
          alt={design.thumbnail.alt}
          fill
          unoptimized={design.thumbnail.src.endsWith(".svg")}
          className="object-contain"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "low"}
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-base font-semibold text-ink">{design.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">
          {design.summary}
        </p>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {design.stack.map((item) => (
            <li
              key={item}
              className="rounded-full border border-line px-2 py-0.5 text-[11px] text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
        {isPlaceholder ? (
          <button
            type="button"
            disabled
            className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg border border-line bg-overlay px-3 py-1.5 text-sm text-muted opacity-60"
          >
            View design
            <ArrowUpRight className="size-3.5" />
          </button>
        ) : (
          <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-lg border border-line bg-overlay px-3 py-1.5 text-sm text-ink">
            View design
            <ArrowUpRight className="size-3.5" />
          </span>
        )}
      </div>
    </>
  );
}

export function SystemDesignCard({
  design,
  priority = false,
}: SystemDesignCardProps) {
  if (design.placeholder) {
    return (
      <article className="project-card project-card--disabled flex h-full flex-col overflow-hidden">
        <CardBody design={design} priority={priority} />
      </article>
    );
  }

  return (
    <TiltCard className="project-card h-full cursor-pointer" intensity={9}>
      <Link
        href={`/viewsystemdesign/${design.slug}`}
        className="relative flex h-full flex-col overflow-hidden rounded-xl"
        aria-label={`Open system design for ${design.title}`}
      >
        <CardBody design={design} priority={priority} />
      </Link>
    </TiltCard>
  );
}
