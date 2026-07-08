import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-sm border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider transition-colors",
  {
    variants: {
      variant: {
        default: "border-olive-500/40 bg-olive-500/10 text-olive-300",
        amber: "border-amber/40 bg-amber/10 text-amber",
        outline: "border-white/20 bg-white/[0.03] text-foreground/70",
        destructive: "border-red-500/40 bg-red-500/10 text-red-300",
        success: "border-emerald-500/40 bg-emerald-500/10 text-emerald-300",
        muted: "border-white/10 bg-white/[0.02] text-muted-foreground",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
