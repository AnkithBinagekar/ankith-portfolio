import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface PremiumCardProps {
  children: ReactNode;
  className?: string;
  interactive?: boolean;
}

export function PremiumCard({ children, className, interactive = false }: PremiumCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-border bg-surface transition-all duration-300",
        interactive
          ? "hover:border-border-strong hover:bg-surface-elevated"
          : "hover:border-border-strong/70",
        className
      )}
    >
      {children}
    </div>
  );
}
