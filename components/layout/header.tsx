"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, FileText, ArrowUpRight, Search, Terminal } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { navItems } from "@/components/layout/navigation";
import { useInterface } from "@/components/providers/interface-provider";
import { easeOutExpo } from "@/config/animations";
import { socials } from "@/data/socials";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const { toggleCommandPalette, toggleTerminal } = useInterface();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const menuRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const shouldRestoreFocusRef = useRef(false);

  const isProjectPage = pathname?.startsWith("/projects");
  const currentActive = isProjectPage ? "projects" : activeSection;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);

      if (pathname !== "/") return;

      if (window.scrollY < 160) {
        setActiveSection("home");
        return;
      }

      const scrollBottom = window.innerHeight + window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      if (docHeight - scrollBottom < 80) {
        setActiveSection("contact");
        return;
      }

      const sectionIds = navItems.map((item) => item.id);
      const offset = 160;
      let matched = "home";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          matched = id;
        }
      }

      setActiveSection(matched);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) {
      if (shouldRestoreFocusRef.current) {
        menuButtonRef.current?.focus();
        shouldRestoreFocusRef.current = false;
      }
      return;
    }

    const firstMenuLink = menuRef.current?.querySelector<HTMLAnchorElement>("a");
    firstMenuLink?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        shouldRestoreFocusRef.current = true;
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const closeMenu = (restoreFocus = true) => {
    shouldRestoreFocusRef.current = restoreFocus;
    setIsOpen(false);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 border-b",
        scrolled
          ? "bg-background/85 backdrop-blur-xl border-border/90 shadow-[0_8px_32px_-16px_rgba(0,0,0,0.8)]"
          : "bg-background/65 backdrop-blur-md border-transparent"
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-4">
        {/* Primary Personal Brand Wordmark + Supporting AB Monogram */}
        <Link
          href="/#home"
          onClick={() => {
            if (pathname === "/") setActiveSection("home");
          }}
          className="group inline-flex items-center gap-2.5 shrink-0"
        >
          <span
            aria-hidden="true"
            className="flex h-7 w-7 items-center justify-center rounded-md border border-border-strong/80 bg-surface font-mono text-[11px] font-semibold tracking-tight text-foreground transition-colors group-hover:border-accent/60 group-hover:text-accent-soft"
          >
            AB
          </span>
          <span className="font-heading text-[14.5px] sm:text-[15.5px] font-bold tracking-[0.06em] text-foreground transition-colors group-hover:text-foreground/90">
            ANKITH BINAGEKAR<span className="text-accent">.</span>
          </span>
        </Link>

        {/* Primary Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden xl:flex items-center">
          <ul className="flex items-center gap-0.5 rounded-full border border-border/80 bg-surface/85 p-1 backdrop-blur-md">
            {navItems.map((item) => {
              const isActive = currentActive === item.id;
              return (
                <li key={item.id} className="relative">
                  <Link
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative z-10 block px-3 py-1.5 rounded-full text-[13px] font-medium transition-colors duration-200",
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ duration: 0.3, ease: easeOutExpo }}
                        className="absolute inset-0 -z-10 rounded-full bg-surface-elevated border border-border-strong/80"
                      />
                    )}
                    {item.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop Command, Terminal & Resume Actions */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleCommandPalette}
            aria-label="Open command palette (Ctrl+K)"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-border bg-surface/90 px-3 text-[12.5px] text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground cursor-pointer"
          >
            <Search aria-hidden="true" size={13} className="text-accent-soft" />
            <span className="hidden xl:inline">Search</span>
            <kbd className="rounded border border-border-strong/80 bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
              Ctrl K
            </kbd>
          </button>

          <button
            type="button"
            onClick={toggleTerminal}
            aria-label="Open interactive terminal"
            title="Interactive Terminal"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-surface/90 text-muted-foreground transition-colors hover:border-violet/50 hover:text-violet-soft cursor-pointer"
          >
            <Terminal aria-hidden="true" size={15} />
          </button>

          <Button asChild variant="secondary" size="sm" className="rounded-lg">
            <a
              href="/Ankith-Binagekar.pdf"
              target="_blank"
              rel="noreferrer"
              aria-label="Download Resume (opens in a new tab)"
            >
              <FileText aria-hidden="true" size={14} className="text-accent-soft" />
              Resume
            </a>
          </Button>
        </div>

        {/* Mobile Actions */}
        <div className="flex xl:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleCommandPalette}
            aria-label="Open command palette"
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-foreground hover:border-border-strong transition-colors cursor-pointer"
          >
            <Search aria-hidden="true" size={17} />
          </button>

          <button
            ref={menuButtonRef}
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-foreground hover:border-border-strong transition-colors cursor-pointer"
            onClick={() => (isOpen ? closeMenu() : setIsOpen(true))}
            aria-controls="mobile-navigation"
            aria-expanded={isOpen}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          >
            {isOpen ? <X aria-hidden="true" size={20} /> : <Menu aria-hidden="true" size={20} />}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: easeOutExpo }}
            className="xl:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border-b border-border shadow-2xl"
          >
            <Container className="py-5">
              <nav
                ref={menuRef}
                id="mobile-navigation"
                aria-label="Mobile navigation"
                className="flex flex-col gap-1"
              >
                {navItems.map((item, idx) => {
                  const isActive = currentActive === item.id;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={() => closeMenu(false)}
                      aria-current={isActive ? "location" : undefined}
                      className={cn(
                        "flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[15px] font-medium transition-colors",
                        isActive
                          ? "bg-surface text-foreground border border-border"
                          : "text-muted-foreground hover:text-foreground hover:bg-surface/60"
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono text-[11px] text-muted-foreground/70">
                          0{idx + 1}
                        </span>
                        {item.name}
                      </span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-accent"
                        />
                      )}
                    </Link>
                  );
                })}

                <div className="mt-4 pt-4 border-t border-border flex flex-col gap-3">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        closeMenu(false);
                        toggleCommandPalette();
                      }}
                      className="flex items-center justify-center gap-2 h-10 rounded-lg border border-border bg-surface text-sm font-medium text-foreground hover:border-accent/50 transition-colors cursor-pointer"
                    >
                      <Search aria-hidden="true" size={14} className="text-accent-soft" />
                      Command
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        closeMenu(false);
                        toggleTerminal();
                      }}
                      className="flex items-center justify-center gap-2 h-10 rounded-lg border border-border bg-surface text-sm font-medium text-foreground hover:border-violet/50 transition-colors cursor-pointer"
                    >
                      <Terminal aria-hidden="true" size={14} className="text-violet-soft" />
                      Terminal
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={socials.links[0].url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => closeMenu(false)}
                      aria-label="GitHub (opens in a new tab)"
                      className="flex-1 flex items-center justify-center gap-2 h-10 rounded-lg border border-border bg-surface text-sm font-medium text-foreground hover:border-border-strong transition-colors"
                    >
                      <FaGithub aria-hidden="true" size={16} />
                      GitHub
                      <ArrowUpRight aria-hidden="true" size={14} className="text-muted-foreground" />
                    </a>
                    <a
                      href={socials.links[1].url}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => closeMenu(false)}
                      aria-label="LinkedIn (opens in a new tab)"
                      className="flex-1 flex items-center justify-center gap-2 h-10 rounded-lg border border-border bg-surface text-sm font-medium text-foreground hover:border-border-strong transition-colors"
                    >
                      <FaLinkedin aria-hidden="true" size={16} />
                      LinkedIn
                      <ArrowUpRight aria-hidden="true" size={14} className="text-muted-foreground" />
                    </a>
                  </div>

                  <Button asChild variant="primary" size="md" className="w-full rounded-lg">
                    <a
                      href="/Ankith-Binagekar.pdf"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Download resume (opens in a new tab)"
                      onClick={() => closeMenu(false)}
                    >
                      <FileText aria-hidden="true" size={16} />
                      Download Resume
                    </a>
                  </Button>
                </div>
              </nav>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
