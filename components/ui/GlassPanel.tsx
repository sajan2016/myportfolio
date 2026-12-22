import { cn } from "@/lib/utils";

type GlassPanelProps = {
  children: React.ReactNode;
  className?: string;
};

export function GlassPanel({ children, className }: GlassPanelProps) {
  return (
    <div
      className={cn(
        "rounded-[var(--radius-panel)] border border-line bg-navy-900/60 shadow-glow backdrop-blur-md",
        className,
      )}
    >
      {children}
    </div>
  );
}
