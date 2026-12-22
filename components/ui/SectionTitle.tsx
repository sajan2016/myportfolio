import { cn } from "@/lib/utils";

type SectionTitleProps = {
  children: React.ReactNode;
  className?: string;
};

export function SectionTitle({ children, className }: SectionTitleProps) {
  return (
    <h2
      className={cn(
        "flex items-center gap-2 font-display text-lg font-semibold tracking-tight text-ink",
        className,
      )}
    >
      <span className="h-4 w-0.5 rounded-full bg-accent" aria-hidden="true" />
      {children}
    </h2>
  );
}
