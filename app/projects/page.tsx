import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Container } from "@/components/ui/Container";
import { Panel } from "@/components/ui/Panel";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description: "All public projects and demos.",
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className="pb-10 pt-8">
      <Container className="grid gap-6">
        <Link
          href="/#projects"
          className="w-fit text-sm text-accent-strong hover:text-ink"
        >
          ← Back to home
        </Link>
        <div className="flex flex-col items-center gap-4 text-center">
          <SectionHeading
            eyebrow="Portfolio"
            title="All Projects"
            description="Browse every project in one place, including demos and source links where they are available."
            className="mx-auto"
          />
        </div>
        <Panel className="p-5">
          <div className="mx-auto flex max-w-5xl flex-wrap justify-center gap-3">
            {projects.map((project, index) => (
              <div
                key={`${project.id}-${index}`}
                className="w-full sm:w-[calc(50%-0.375rem)] lg:w-[calc(33.333%-0.5rem)]"
              >
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </Panel>
      </Container>
    </main>
  );
}
