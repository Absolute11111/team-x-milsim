"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={cn(align === "center" && "text-center mx-auto", "max-w-2xl", className)}
    >
      {eyebrow && (
        <div className={cn("mb-3 flex items-center gap-3", align === "center" && "justify-center")}>
          <span className="h-px w-8 bg-olive-400/60" />
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-olive-400">
            {eyebrow}
          </span>
          <span className="h-px w-8 bg-olive-400/60" />
        </div>
      )}
      <h2 className="font-display text-3xl font-bold uppercase tracking-wide text-foreground sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-balance text-muted-foreground">{description}</p>
      )}
    </motion.div>
  );
}
