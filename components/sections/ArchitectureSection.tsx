import Link from "next/link";
import { ArchitectureMarquee } from "@/components/architecture/ArchitectureMarquee";
import { Panel } from "@/components/ui/Panel";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function ArchitectureSection() {
  return (
    <Panel id="architecture" className="section-anchor overflow-hidden p-5">
      <div className="flex items-center justify-between gap-3">
        <SectionTitle>System Architecture</SectionTitle>
        <Link
          href="/viewsystemdesign"
          className="shrink-0 text-xs font-medium text-accent-strong transition-colors duration-200 hover:text-ink sm:text-sm"
        >
          View System Design →
        </Link>
      </div>
      <div className="mt-4">
        <ArchitectureMarquee />
      </div>
    </Panel>
  );
}
