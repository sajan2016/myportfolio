"use client";

import { useState } from "react";
import { User } from "lucide-react";
import { TechIcon } from "@/components/icons/TechIcon";
import { architectureNodes } from "@/data/architecture";
import { cn } from "@/lib/utils";

const nodeIcons: Record<string, string | "user"> = {
  user: "user",
  frontend: "react",
  backend: "nodejs",
  database: "mongodb",
};

export function ArchitectureDiagram() {
  const [selectedId, setSelectedId] = useState(
    architectureNodes[1]?.id ?? "frontend",
  );
  const selected = architectureNodes.find((node) => node.id === selectedId);

  return (
    <div>
      <div className="grid grid-cols-2 gap-2">
        {architectureNodes.map((node, index) => {
          const icon = nodeIcons[node.id];
          const isSelected = node.id === selectedId;

          return (
            <button
              key={node.id}
              type="button"
              onClick={() => setSelectedId(node.id)}
              className={cn(
                "flex items-center gap-2 rounded-xl border px-3 py-2 text-left transition-colors",
                isSelected
                  ? "border-accent/60 bg-accent/10 shadow-glow"
                  : "border-line bg-navy-950/70 hover:border-accent/40",
              )}
              aria-pressed={isSelected}
            >
              <span className="inline-flex size-8 items-center justify-center rounded-lg bg-navy-900">
                {icon === "user" ? (
                  <User className="size-4 text-accent" aria-hidden="true" />
                ) : (
                  <TechIcon name={icon ?? "api"} className="size-4" />
                )}
              </span>
              <span>
                <span className="block text-[11px] font-medium text-ink">
                  {index + 1}. {node.label}
                </span>
                <span className="block text-[10px] text-muted">
                  {node.technology}
                </span>
              </span>
            </button>
          );
        })}
      </div>
      {selected ? (
        <p className="mt-3 text-xs leading-5 text-muted">{selected.summary}</p>
      ) : null}
    </div>
  );
}
