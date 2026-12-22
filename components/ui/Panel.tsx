import { cn } from "@/lib/utils";

type PanelProps = {
  children: React.ReactNode;
  className?: string;
  id?: string;
};

export function Panel({ children, className, id }: PanelProps) {
  return (
    <div
      id={id}
      className={cn(
        "rounded-2xl border border-line bg-navy-900/80 shadow-[0_0_0_1px_var(--theme-overlay)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
