import Link from "next/link";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { ShimmerImage } from "@/components/ui/ShimmerImage";
import { Panel } from "@/components/ui/Panel";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { FEATURED_PROJECT_LIMIT, projects } from "@/data/projects";

export function ProjectsSection() {
  const featuredProjects = projects.slice(0, FEATURED_PROJECT_LIMIT);
  const remainingProjects = projects.slice(FEATURED_PROJECT_LIMIT);
  const remainingCount = remainingProjects.length;

  return (
    <Panel id="projects" className="section-anchor flex h-full flex-col p-5">
      <div className="flex">
        <SectionTitle>Featured Projects</SectionTitle>
      </div>

      <div className="flex flex-1 items-center py-4">
        <div className="mx-auto grid w-full max-w-5xl gap-3 md:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={`${project.id}-${index}`} project={project} />
          ))}
        </div>
      </div>

      {remainingCount > 0 ? (
        <Link
          href="/projects"
          className="mt-auto flex flex-col items-center gap-3 rounded-xl border border-line bg-navy-950/40 px-4 py-4 text-center transition-colors hover:border-accent/40 hover:bg-overlay"
        >
          <div className="flex items-center justify-center">
            {remainingProjects.slice(0, 5).map((project, index) => (
              <span
                key={`${project.id}-more-${index}`}
                className="relative -ml-2 size-10 overflow-hidden rounded-full border-2 border-navy-900 bg-navy-800 first:ml-0"
              >
                <ShimmerImage
                  src={project.thumbnail.src}
                  alt=""
                  fill
                  unoptimized={project.thumbnail.src.endsWith(".svg")}
                  className="object-cover"
                  sizes="40px"
                  shimmerClassName="rounded-full"
                />
              </span>
            ))}
            {remainingCount > 5 ? (
              <span className="-ml-2 inline-flex size-10 items-center justify-center rounded-full border-2 border-navy-900 bg-navy-800 text-[10px] font-semibold text-ink">
                +{remainingCount - 5}
              </span>
            ) : null}
          </div>
          <p className="text-sm font-medium text-ink">
            {remainingCount} more {remainingCount === 1 ? "project" : "projects"}
          </p>
          <span className="text-xs text-accent-strong">
            View all {projects.length} projects →
          </span>
        </Link>
      ) : null}
    </Panel>
  );
}
