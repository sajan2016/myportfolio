import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Panel } from "@/components/ui/Panel";
import { SectionTitle } from "@/components/ui/SectionTitle";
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
        {projects.map((project) => (
          <article
            key={project.id}
            className="overflow-hidden rounded-xl border border-line bg-navy-950/60"
          >
            <div className="relative aspect-[16/9] bg-navy-800">
              <Image
                src={project.thumbnail.src}
                alt={project.thumbnail.alt}
                fill
                unoptimized
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 240px"
              />
              {project.placeholder ? (
                <span className="absolute left-2 top-2 rounded-full bg-navy-950/80 px-2 py-0.5 text-[10px] uppercase tracking-wide text-electric-bright">
                  Placeholder
                </span>
              ) : null}
            </div>
            <div className="p-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-ink">{project.title}</h3>
                <a
                  href={project.detailsHref}
                  className="text-muted hover:text-ink"
                  aria-label={`View details for ${project.title}`}
                >
                  <ArrowUpRight className="size-4" />
                </a>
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
        ))}
      </div>
    </Panel>
  );
}
