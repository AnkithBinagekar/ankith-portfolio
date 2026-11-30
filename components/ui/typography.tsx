import { cn } from "@/lib/utils";

export const H1 = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <h1
    className={cn(
      "font-heading text-4xl sm:text-5xl md:text-6xl lg:text-[4.5rem] font-semibold tracking-[-0.035em] leading-[1.03] text-balance text-foreground",
      className
    )}
  >
    {children}
  </h1>
);

export const H2 = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <h2
    className={cn(
      "font-heading text-3xl sm:text-4xl lg:text-[2.625rem] font-semibold tracking-[-0.03em] leading-[1.12] text-balance text-foreground",
      className
    )}
  >
    {children}
  </h2>
);

export const Text = ({
  children,
  className,
  muted = false,
}: {
  children: React.ReactNode;
  className?: string;
  muted?: boolean;
}) => (
  <p
    className={cn(
      "text-[15.5px] md:text-[16.5px] font-normal leading-[1.7] font-sans",
      muted ? "text-muted-foreground" : "text-foreground/90",
      className
    )}
  >
    {children}
  </p>
);
