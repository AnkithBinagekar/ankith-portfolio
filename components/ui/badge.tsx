import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "accent" | "subtle";
}

export function Badge({ children, className, variant = "default" }: BadgeProps) {
  const variants = {
    default: "border-border bg-surface text-foreground/85",
    accent: "border-accent/30 bg-accent/10 text-accent-soft",
    subtle: "border-border/70 bg-background/80 text-muted-foreground",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2.5 py-1 text-[11.5px] font-mono font-medium tracking-[0.02em] transition-colors duration-200",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
