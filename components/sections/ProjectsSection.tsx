import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { GitHubIcon } from "@/components/icons/BrandIcons";
import { Panel } from "@/components/ui/Panel";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { TiltCard } from "@/components/ui/TiltCard";
import { projects } from "@/data/projects";

export function ProjectsSection() {
  return (
    <Panel id="projects" className="section-anchor p-5">
      <div className="flex items-center justify-between gap-3">
        <SectionTitle>Featured Projects</SectionTitle>
        <a href="#projects" className="text-xs text-accent-strong hover:text-ink">
          View All Projects →
        </a>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {projects.map((project) => {
          const demoUrl = project.demoUrl.trim();
          const githubUrl = project.githubUrl.trim();

          return (
            <TiltCard
              key={project.id}
              className={`project-card${demoUrl ? " cursor-pointer" : ""}`}
              intensity={9}
            >
              <article className="relative overflow-hidden rounded-xl">
                {demoUrl ? (
                  <a
                    href={demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="absolute inset-0 z-[1]"
                    aria-label={`Open demo for ${project.title}`}
                  />
                ) : null}
                <div className="project-card__media relative aspect-[16/9] bg-navy-800">
                  <Image
                    src={project.thumbnail.src}
                    alt={project.thumbnail.alt}
                    fill
                    unoptimized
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
        })}
      </div>
    </Panel>
  );
}
