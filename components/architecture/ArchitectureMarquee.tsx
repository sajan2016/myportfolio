import Image from "next/image";
import { architectureShowcase } from "@/data/architecture";
import "./ArchitectureMarquee.css";

function ArchitecturePanels({ decorative = false }: { decorative?: boolean }) {
  return (
    <>
      {architectureShowcase.map((item) => (
        <figure
          key={`${decorative ? "loop" : "main"}-${item.id}`}
          className="architecture-marquee__panel"
          tabIndex={decorative ? undefined : 0}
        >
          <Image
            src={item.src}
            alt={decorative ? "" : item.alt}
            width={item.width}
            height={item.height}
            loading="eager"
            sizes="(max-width: 767px) 280px, (max-width: 1199px) 420px, 480px"
            className="architecture-marquee__image"
          />
        </figure>
      ))}
    </>
  );
}

export function ArchitectureMarquee() {
  return (
    <div
      className="architecture-marquee"
      aria-label="Company system architecture diagrams"
    >
      <div className="architecture-marquee__track">
        <div className="architecture-marquee__group">
          <ArchitecturePanels />
        </div>
        <div className="architecture-marquee__group" aria-hidden="true">
          <ArchitecturePanels decorative />
        </div>
      </div>
    </div>
  );
}
