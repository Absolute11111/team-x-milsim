import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm text-sm font-semibold uppercase tracking-wider transition-all duration-200 disabled:pointer-events-none disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-olive-400/50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-olive-500 text-black hover:bg-olive-400 shadow-[0_0_0_1px_rgba(113,121,62,0.4)] hover:shadow-[0_0_20px_rgba(143,154,86,0.35)]",
        amber:
          "bg-amber text-black hover:bg-amber/90 shadow-[0_0_0_1px_rgba(224,164,88,0.4)] hover:shadow-[0_0_20px_rgba(224,164,88,0.35)]",
        outline:
          "border border-white/15 bg-white/[0.02] text-foreground hover:border-olive-400/60 hover:bg-white/[0.05]",
        ghost: "text-foreground/80 hover:bg-white/5 hover:text-foreground",
        destructive: "bg-red-900/80 text-red-50 hover:bg-red-800",
        link: "text-olive-400 underline-offset-4 hover:underline normal-case tracking-normal font-medium",
      },
      size: {
        default: "h-11 px-6 py-2",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-10 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
