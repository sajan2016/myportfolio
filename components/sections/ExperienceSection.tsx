import { ExperienceJourney } from "@/components/experience/ExperienceJourney";
import { Panel } from "@/components/ui/Panel";

export function ExperienceSection() {
  return (
    <Panel
      id="experience"
      className="section-anchor relative isolate overflow-hidden p-5"
    >
      <ExperienceJourney />
    </Panel>
  );
}
