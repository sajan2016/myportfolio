import { TechIcon } from "@/components/icons/TechIcon";
import { Panel } from "@/components/ui/Panel";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { aiCapabilities } from "@/data/ai";

export function AiSection() {
  return (
    <Panel id="ai" className="section-anchor p-5">
      <SectionTitle>AI Engineering</SectionTitle>
      <div className="mt-4 grid gap-3">
        {aiCapabilities.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-line bg-navy-950/60 p-3"
          >
            <div className="flex items-center gap-2">
              <TechIcon name={item.icon} className="size-5" />
              <h3 className="text-sm font-medium text-ink">{item.title}</h3>
            </div>
            <p className="mt-2 text-xs leading-5 text-muted">{item.description}</p>
          </article>
        ))}
      </div>
    </Panel>
  );
}
