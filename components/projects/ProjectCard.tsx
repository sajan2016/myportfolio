"use client";

import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import { ShimmerImage } from "@/components/ui/ShimmerImage";
import { TiltCard } from "@/components/ui/TiltCard";
import type { Project } from "@/types";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const demoUrl = project.demoUrl.trim();
  const githubUrl = project.githubUrl.trim();

  const openDemo = () => {
    if (!demoUrl) {
      return;
    }
    window.open(demoUrl, "_blank", "noopener,noreferrer");
  };

  const onCardClick = (event: React.MouseEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("a")) {
      return;
    }
    openDemo();
  };

  const onCardKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (!demoUrl) {
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openDemo();
    }
  };

  return (
    <TiltCard
      className={`project-card${demoUrl ? " cursor-pointer" : ""}`}
      intensity={9}
    >
      <article
        className="relative overflow-hidden rounded-xl"
        onClick={demoUrl ? onCardClick : undefined}
        onKeyDown={demoUrl ? onCardKeyDown : undefined}
        role={demoUrl ? "link" : undefined}
        tabIndex={demoUrl ? 0 : undefined}
        aria-label={demoUrl ? `Open demo for ${project.title}` : undefined}
      >
        <div className="project-card__media relative aspect-[16/9] bg-navy-800">
          <ShimmerImage
            src={project.thumbnail.src}
            alt={project.thumbnail.alt}
            fill
            unoptimized={project.thumbnail.src.endsWith(".svg")}
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 240px"
          />
        </div>
        <div className="p-3">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-sm font-semibold text-ink">{project.title}</h3>
            <div className="relative z-[2] flex items-center gap-1.5">
              {githubUrl ? (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted hover:text-ink"
                  aria-label={`Open GitHub for ${project.title}`}
                >
                  <GitHubIcon className="size-4" />
                </a>
              ) : null}
              <ArrowUpRight className="size-4 text-muted" />
            </div>
          </div>
          <p className="mt-2 line-clamp-2 text-xs leading-5 text-muted">
            {project.description}
          </p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {project.stack.map((item) => (
              <li
                key={item}
                className="rounded-full border border-line px-2 py-0.5 text-[10px] text-muted"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </TiltCard>
  );
}
