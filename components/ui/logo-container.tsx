import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoContainerProps {
  src: string;
  alt: string;
  surface?: "dark" | "light" | "neutral";
  wide?: boolean;
  className?: string;
}

export function LogoContainer({
  src,
  alt,
  surface = "dark",
  wide = false,
  className,
}: LogoContainerProps) {
  const surfaceStyles = {
    dark: "bg-[#09090B] border-border",
    light: "bg-zinc-100 border-zinc-300/80",
    neutral: "bg-surface-elevated border-border",
  };

  return (
    <div
      className={cn(
        "shrink-0 rounded-xl border flex items-center justify-center overflow-hidden transition-colors duration-300",
        wide ? "h-12 w-28 px-2.5 py-2" : "h-12 w-12 p-2",
        surfaceStyles[surface],
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        width={wide ? 112 : 48}
        height={48}
        className="w-full h-full object-contain"
      />
    </div>
  );
}
