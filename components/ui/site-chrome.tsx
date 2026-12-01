"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion";
import { ArrowUp, Search, Terminal } from "lucide-react";
import { useInterface } from "@/components/providers/interface-provider";

export function SiteChrome() {
  const { toggleCommandPalette, toggleTerminal } = useInterface();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  const [showBackToTop, setShowBackToTop] = useState(false);
  const [pointerActive, setPointerActive] = useState(false);
  const pointerX = useMotionValue(-600);
  const pointerY = useMotionValue(-600);

  const spotlightBackground = useMotionTemplate`radial-gradient(520px circle at ${pointerX}px ${pointerY}px, rgba(59, 130, 246, 0.055), rgba(139, 92, 246, 0.025) 42%, transparent 72%)`;

  useEffect(() => {
    const onScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!finePointer || reducedMotion) return;

    const handleMove = (event: MouseEvent) => {
      pointerX.set(event.clientX);
      pointerY.set(event.clientY);
      setPointerActive(true);
    };

    const handleLeave = () => setPointerActive(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [pointerX, pointerY]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Top Scroll Progress Indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 z-[65] h-[2px] origin-left bg-gradient-to-r from-accent via-violet-soft to-accent-soft pointer-events-none"
      />

      {/* Subtle Desktop Ambient Pointer Glow */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBackground }}
        className={`pointer-events-none fixed inset-0 z-30 transition-opacity duration-500 hidden lg:block ${
          pointerActive ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Compact Bottom-Right Quick Utility Dock */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={toggleCommandPalette}
          aria-label="Open command palette (Ctrl+K)"
          title="Command Palette (Ctrl+K)"
          className="hidden sm:flex h-10 items-center gap-1.5 rounded-xl border border-border bg-surface/90 px-3 font-mono text-[11px] text-muted-foreground backdrop-blur-md shadow-lg transition-colors hover:border-accent/50 hover:text-foreground cursor-pointer"
        >
          <Search aria-hidden="true" size={13} className="text-accent-soft" />
          <span>Ctrl K</span>
        </button>

        <button
          type="button"
          onClick={toggleTerminal}
          aria-label="Open interactive terminal"
          title="Interactive Terminal"
          className="hidden sm:flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface/90 text-muted-foreground backdrop-blur-md shadow-lg transition-colors hover:border-violet/50 hover:text-violet-soft cursor-pointer"
        >
          <Terminal aria-hidden="true" size={15} />
        </button>

        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface/95 text-foreground backdrop-blur-md shadow-lg transition-colors hover:border-accent/60 hover:text-accent-soft cursor-pointer"
            >
              <ArrowUp aria-hidden="true" size={16} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
