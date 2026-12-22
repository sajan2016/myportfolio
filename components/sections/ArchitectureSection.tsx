import { ArchitectureDiagram } from "@/components/architecture/ArchitectureDiagram";
import { Panel } from "@/components/ui/Panel";
import { SectionTitle } from "@/components/ui/SectionTitle";

export function ArchitectureSection() {
  return (
    <Panel id="architecture" className="section-anchor p-5">
      <SectionTitle>System Architecture</SectionTitle>
      <div className="mt-4">
        <ArchitectureDiagram />
      </div>
      <p className="mt-3 text-[11px] text-muted">
        Interactive architecture diagram of a typical application flow. Select a
        node to view details.
      </p>
    </Panel>
  );
}
