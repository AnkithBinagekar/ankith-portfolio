import { cn } from "@/lib/utils";

export const Container = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div className={cn("mx-auto w-full max-w-6xl px-6 md:px-8 lg:px-10", className)}>
    {children}
  </div>
);

export const Section = ({
  children,
  className,
  id,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
}) => (
  <section id={id} className={cn("scroll-mt-20 py-24 md:py-32", className)}>
    {children}
  </section>
);
