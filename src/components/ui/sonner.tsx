"use client";

import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="dark"
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast bg-[#0d0f0a] border border-white/10 text-foreground font-mono shadow-[0_10px_40px_rgba(0,0,0,0.6)] rounded-sm",
          description: "text-muted-foreground",
          actionButton: "bg-olive-500 text-black",
          cancelButton: "bg-white/10 text-foreground",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
