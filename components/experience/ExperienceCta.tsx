import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { experienceCta } from "@/data/experience";

export function ExperienceCta() {
  return (
    <div className="experience-cta">
      <div data-cta-item>
        <Badge tone="accent">{experienceCta.eyebrow}</Badge>
      </div>
      <h3
        className="experience-cta__heading font-display text-2xl font-semibold tracking-tight text-ink sm:text-[1.7rem]"
        data-cta-item
      >
        {experienceCta.heading}
      </h3>
      <p className="experience-cta__message text-base font-medium text-ink" data-cta-item>
        {experienceCta.message}
      </p>
      <p className="experience-cta__support text-sm leading-6 text-muted" data-cta-item>
        {experienceCta.supporting}
      </p>
      <div data-cta-item>
        <Button href={experienceCta.href} variant="primary">
          {experienceCta.actionLabel}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Button>
      </div>
    </div>
  );
}
