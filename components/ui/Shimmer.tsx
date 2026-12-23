import { cn } from "@/lib/utils";

type ShimmerProps = {
  className?: string;
};

export function Shimmer({ className }: ShimmerProps) {
  return <span aria-hidden="true" className={cn("shimmer", className)} />;
}
