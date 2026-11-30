import { cn } from "@/lib/utils";
import {
  ButtonHTMLAttributes,
  cloneElement,
  forwardRef,
  isValidElement,
  type ReactElement,
} from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  asChild?: boolean;
  variant?: "primary" | "secondary" | "accent" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ asChild = false, children, className, variant = "primary", size = "md", ...props }, ref) => {
    const variants = {
      primary:
        "bg-foreground text-background border border-foreground hover:bg-foreground/90 active:scale-[0.98]",
      accent:
        "bg-accent text-white border border-accent hover:bg-accent/90 shadow-[0_0_24px_-6px_rgba(59,130,246,0.55)] active:scale-[0.98]",
      secondary:
        "bg-surface text-foreground border border-border hover:bg-surface-elevated hover:border-border-strong active:scale-[0.98]",
      outline:
        "bg-transparent border border-border text-foreground hover:bg-surface hover:border-border-strong active:scale-[0.98]",
      ghost:
        "bg-transparent text-muted-foreground hover:text-foreground hover:bg-surface active:scale-[0.98]",
    };

    const sizes = {
      sm: "h-9 px-3.5 text-[13px]",
      md: "h-10 px-5 text-[14px]",
      lg: "h-12 px-6 text-[15px]",
    };

    const buttonClassName = cn(
      "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-soft focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
      variants[variant],
      sizes[size],
      className
    );

    if (asChild) {
      if (!isValidElement(children)) {
        throw new Error("Button with asChild requires a single React element child.");
      }

      const child = children as ReactElement<{ className?: string }>;

      return cloneElement(child, {
        ...props,
        className: cn(buttonClassName, child.props.className),
        ref,
      } as never);
    }

    return (
      <button ref={ref} className={buttonClassName} {...props}>
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
