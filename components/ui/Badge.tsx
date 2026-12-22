import { cn } from "@/lib/utils";

type BadgeProps = {
  children: React.ReactNode;
  tone?: "neutral" | "accent" | "placeholder";
  className?: string;
};

const toneClasses = {
  neutral: "border-line bg-navy-800/80 text-muted",
  accent: "border-accent/30 bg-accent/10 text-accent-strong",
  placeholder: "border-electric/30 bg-electric/10 text-electric-bright",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em]",
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
