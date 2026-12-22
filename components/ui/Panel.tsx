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
        "rounded-2xl border border-line bg-navy-900/90 shadow-[0_10px_30px_rgb(15_23_42_/_0.06)]",
        className,
      )}
    >
      {children}
    </div>
  );
}
