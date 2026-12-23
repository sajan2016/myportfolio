import Link from "next/link";
import { AIMascot } from "@/components/AIMascot";
import { TechIcon } from "@/components/icons/TechIcon";
import { Panel } from "@/components/ui/Panel";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { aiCapabilities } from "@/data/ai";

export function AiSection() {
  return (
    <Panel id="ai" className="section-anchor relative z-30 overflow-visible p-5">
      <AIMascot />
      <SectionTitle>AI Engineering</SectionTitle>
      <div className="mt-4 grid gap-3">
        {aiCapabilities.map((item) => (
          <Link
            key={item.id}
            href={`/ai/${item.slug}`}
            className="block rounded-xl border border-line bg-navy-950/60 p-3 transition-[border-color,background-color] duration-200 hover:border-accent/40 hover:bg-overlay"
            aria-label={`Open ${item.title} details`}
          >
            <div className="flex items-center gap-2">
              <TechIcon name={item.icon} className="size-5" />
              <h3 className="text-sm font-medium text-ink">{item.title}</h3>
            </div>
            <p className="mt-2 text-xs leading-5 text-muted">{item.definition}</p>
          </Link>
        ))}
      </div>
    </Panel>
  );
}
