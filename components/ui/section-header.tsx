"use client";

import { motion } from "framer-motion";
import { H2, Text } from "@/components/ui/typography";
import { fadeIn, viewportConfig } from "@/config/animations";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  label?: string;
  title: string;
  description?: string;
  className?: string;
  titleClassName?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  label,
  title,
  description,
  className,
  titleClassName,
  align = "left",
}: SectionHeaderProps) {
  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={viewportConfig}
      variants={fadeIn}
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "flex flex-col items-center text-center",
        className
      )}
    >
      {label && (
        <div
          className={cn(
            "mb-4 inline-flex items-center gap-3 text-[11px] font-mono font-medium uppercase tracking-[0.18em] text-accent-soft",
            align === "center" && "justify-center"
          )}
        >
          <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
          <span>{label}</span>
        </div>
      )}
      <H2 className={cn("mb-4", titleClassName)}>{title}</H2>
      {description && (
        <Text
          muted
          className={cn(
            "max-w-2xl",
            align === "center" && "mx-auto text-center"
          )}
        >
          {description}
        </Text>
      )}
    </motion.div>
  );
}
