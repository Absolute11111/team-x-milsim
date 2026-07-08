import { cn } from "@/lib/utils";

export function CornerBrackets({
  className,
  color = "border-olive-400/50",
}: {
  className?: string;
  color?: string;
}) {
  const base = "absolute h-4 w-4 border-olive-400/50";
  return (
    <div className={cn("pointer-events-none absolute inset-0", className)} aria-hidden>
      <span className={cn(base, color, "left-0 top-0 border-l-2 border-t-2")} />
      <span className={cn(base, color, "right-0 top-0 border-r-2 border-t-2")} />
      <span className={cn(base, color, "bottom-0 left-0 border-b-2 border-l-2")} />
      <span className={cn(base, color, "bottom-0 right-0 border-b-2 border-r-2")} />
    </div>
  );
}
