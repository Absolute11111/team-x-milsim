import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-11 w-full rounded-sm border border-white/15 bg-black/40 px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-colors font-mono",
          "focus:border-olive-400/60 focus:bg-black/60 focus:ring-1 focus:ring-olive-400/30",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className
        )}
        ref={ref}
        {...props}
      />
    );
  }
);
Input.displayName = "Input";

export { Input };
