"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  X,
  ArrowRight,
  FileText,
  Mail,
  Copy,
  Terminal,
  Cpu,
  FolderGit2,
  Briefcase,
  User,
  Wrench,
  GraduationCap,
  Home,
  ExternalLink,
} from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useInterface } from "@/components/providers/interface-provider";
import { easeOutExpo } from "@/config/animations";
import { projects } from "@/data/projects";
import { socials } from "@/data/socials";
import { cn } from "@/lib/utils";

interface CommandItem {
  id: string;
  label: string;
  subtitle?: string;
  group: "Navigation" | "Case Studies" | "Actions";
  keywords: string[];
  icon: React.ComponentType<{ size?: number; className?: string }>;
  perform: () => void;
}

export function CommandPalette() {
  const router = useRouter();
  const { commandOpen, setCommandOpen, setTerminalOpen } = useInterface();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const navigateTo = (href: string) => {
    setCommandOpen(false);
    router.push(href);
  };

  const openExternal = (url: string) => {
    setCommandOpen(false);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const commands = useMemo<CommandItem[]>(() => {
    const navCommands: CommandItem[] = [
      {
        id: "nav-home",
        label: "Go to Home",
        subtitle: "Top of portfolio",
        group: "Navigation",
        keywords: ["home", "top", "hero", "start"],
        icon: Home,
        perform: () => navigateTo("/#home"),
      },
      {
        id: "nav-about",
        label: "Navigate to About",
        subtitle: "Background & engineering focus",
        group: "Navigation",
        keywords: ["about", "bio", "profile", "summary"],
        icon: User,
        perform: () => navigateTo("/#about"),
      },
      {
        id: "nav-experience",
        label: "Navigate to Experience",
        subtitle: "Mevreon.ai, The Grit City, Hexcoderz",
        group: "Navigation",
        keywords: ["experience", "work", "internship", "mevreon", "career"],
        icon: Briefcase,
        perform: () => navigateTo("/#experience"),
      },
      {
        id: "nav-projects",
        label: "Open Projects Explorer",
        subtitle: "Filter personal, hackathon & internship work",
        group: "Navigation",
        keywords: ["projects", "work", "portfolio", "explorer"],
        icon: FolderGit2,
        perform: () => navigateTo("/#projects"),
      },
      {
        id: "nav-lab",
        label: "Open Engineering Lab",
        subtitle: "Interactive architecture visualizations",
        group: "Navigation",
        keywords: ["lab", "engineering", "architecture", "pipeline", "agents"],
        icon: Cpu,
        perform: () => navigateTo("/#engineering-lab"),
      },
      {
        id: "nav-skills",
        label: "Navigate to Skills",
        subtitle: "Languages, backend, cloud, databases & AI/ML",
        group: "Navigation",
        keywords: ["skills", "stack", "tech", "python", "react", "fastapi", "aws"],
        icon: Wrench,
        perform: () => navigateTo("/#skills"),
      },
      {
        id: "nav-education",
        label: "Navigate to Education",
        subtitle: "PCCE (Jul 2026) & Agnel Polytechnic",
        group: "Navigation",
        keywords: ["education", "college", "degree", "pcce"],
        icon: GraduationCap,
        perform: () => navigateTo("/#education"),
      },
      {
        id: "nav-contact",
        label: "Navigate to Contact",
        subtitle: "Direct channels & availability",
        group: "Navigation",
        keywords: ["contact", "hire", "connect", "reach"],
        icon: Mail,
        perform: () => navigateTo("/#contact"),
      },
    ];

    const projectCommands: CommandItem[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      label: project.title,
      subtitle: project.affiliation
        ? `Internship Work · ${project.affiliation}`
        : project.platform,
      group: "Case Studies",
      keywords: [
        project.title.toLowerCase(),
        project.platform.toLowerCase(),
        ...project.technologies.map((t) => t.toLowerCase()),
      ],
      icon: FolderGit2,
      perform: () => navigateTo(`/projects/${project.slug}`),
    }));

    const actionCommands: CommandItem[] = [
      {
        id: "action-terminal",
        label: "Open Interactive Terminal",
        subtitle: "Query portfolio data via commands (help, projects, skills)",
        group: "Actions",
        keywords: ["terminal", "cli", "console", "commands"],
        icon: Terminal,
        perform: () => {
          setCommandOpen(false);
          setTerminalOpen(true);
        },
      },
      {
        id: "action-resume",
        label: "Download Resume (PDF)",
        subtitle: "Open Ankith-Binagekar.pdf in a new tab",
        group: "Actions",
        keywords: ["resume", "cv", "pdf", "download"],
        icon: FileText,
        perform: () => openExternal("/Ankith-Binagekar.pdf"),
      },
      {
        id: "action-github",
        label: "Open GitHub Profile",
        subtitle: "github.com/AnkithBinagekar",
        group: "Actions",
        keywords: ["github", "code", "repos", "source"],
        icon: FaGithub,
        perform: () => openExternal(socials.links[0].url),
      },
      {
        id: "action-linkedin",
        label: "Open LinkedIn Profile",
        subtitle: "linkedin.com/in/ankithbinagekar",
        group: "Actions",
        keywords: ["linkedin", "social", "network"],
        icon: FaLinkedin,
        perform: () => openExternal(socials.links[1].url),
      },
      {
        id: "action-email",
        label: "Contact via Email",
        subtitle: socials.email,
        group: "Actions",
        keywords: ["email", "mail", "send", "contact"],
        icon: Mail,
        perform: () => {
          setCommandOpen(false);
          window.location.href = `mailto:${socials.email}`;
        },
      },
      {
        id: "action-copy-email",
        label: "Copy Email Address",
        subtitle: socials.email,
        group: "Actions",
        keywords: ["copy", "email", "clipboard"],
        icon: Copy,
        perform: async () => {
          try {
            await navigator.clipboard.writeText(socials.email);
            setStatusMessage("Email copied to clipboard");
            setTimeout(() => {
              setStatusMessage(null);
              setCommandOpen(false);
            }, 900);
          } catch {
            setCommandOpen(false);
          }
        },
      },
    ];

    return [...navCommands, ...actionCommands, ...projectCommands];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  const filteredCommands = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return commands;

    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(trimmed) ||
        cmd.subtitle?.toLowerCase().includes(trimmed) ||
        cmd.keywords.some((kw) => kw.includes(trimmed))
    );
  }, [commands, query]);

  const safeIndex = Math.min(
    activeIndex,
    Math.max(0, filteredCommands.length - 1)
  );

  useEffect(() => {
    if (!commandOpen) return;

    const timer = setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    return () => clearTimeout(timer);
  }, [commandOpen]);

  useEffect(() => {
    if (!commandOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setCommandOpen(false);
      } else if (event.key === "ArrowDown") {
        event.preventDefault();
        setActiveIndex((prev) =>
          filteredCommands.length === 0 ? 0 : (prev + 1) % filteredCommands.length
        );
      } else if (event.key === "ArrowUp") {
        event.preventDefault();
        setActiveIndex((prev) =>
          filteredCommands.length === 0
            ? 0
            : (prev - 1 + filteredCommands.length) % filteredCommands.length
        );
      } else if (event.key === "Enter" && filteredCommands[safeIndex]) {
        event.preventDefault();
        filteredCommands[safeIndex].perform();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [commandOpen, filteredCommands, safeIndex, setCommandOpen]);

  const groups: Array<CommandItem["group"]> = [
    "Navigation",
    "Actions",
    "Case Studies",
  ];

  const handleClose = () => {
    setQuery("");
    setActiveIndex(0);
    setStatusMessage(null);
    setCommandOpen(false);
  };

  return (
    <AnimatePresence>
      {commandOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-start justify-center p-4 sm:p-6 pt-[10vh] sm:pt-[14vh]"
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Command Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.2, ease: easeOutExpo }}
            className="relative z-10 w-full max-w-xl rounded-2xl border border-border-strong bg-surface/95 backdrop-blur-xl shadow-[0_24px_80px_-16px_rgba(0,0,0,0.95)] overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-border px-4 py-3.5">
              <Search aria-hidden="true" size={17} className="text-accent-soft shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder="Type a command, section, or project..."
                aria-label="Search commands"
                className="w-full bg-transparent text-[15px] text-foreground placeholder:text-muted-foreground/80 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close command palette"
                className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-muted-foreground hover:text-foreground cursor-pointer shrink-0"
              >
                <X aria-hidden="true" size={14} />
              </button>
            </div>

            {statusMessage && (
              <div
                role="status"
                aria-live="polite"
                className="border-b border-border bg-emerald-500/10 px-4 py-2 font-mono text-[12px] text-emerald-300"
              >
                {statusMessage}
              </div>
            )}

            {/* Results List */}
            <div className="max-h-[58vh] overflow-y-auto p-2 space-y-3">
              {filteredCommands.length === 0 ? (
                <div className="py-10 text-center font-mono text-[13px] text-muted-foreground">
                  No matching commands for &ldquo;{query}&rdquo;
                </div>
              ) : (
                groups.map((groupName) => {
                  const groupItems = filteredCommands.filter(
                    (cmd) => cmd.group === groupName
                  );
                  if (groupItems.length === 0) return null;

                  return (
                    <div key={groupName} className="space-y-1">
                      <div className="px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground/75">
                        {groupName}
                      </div>

                      {groupItems.map((cmd) => {
                        const globalIdx = filteredCommands.findIndex(
                          (item) => item.id === cmd.id
                        );
                        const isHighlighted = globalIdx === safeIndex;
                        const Icon = cmd.icon;

                        return (
                          <button
                            key={cmd.id}
                            type="button"
                            onMouseEnter={() => setActiveIndex(globalIdx)}
                            onClick={() => cmd.perform()}
                            className={cn(
                              "w-full flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors cursor-pointer",
                              isHighlighted
                                ? "bg-accent/15 text-foreground border border-accent/40"
                                : "text-muted-foreground border border-transparent hover:bg-surface-elevated"
                            )}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={cn(
                                  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border",
                                  isHighlighted
                                    ? "border-accent/40 bg-background text-accent-soft"
                                    : "border-border bg-background/70 text-muted-foreground"
                                )}
                              >
                                <Icon size={15} />
                              </span>
                              <div className="min-w-0">
                                <span className="block text-[14px] font-medium text-foreground truncate">
                                  {cmd.label}
                                </span>
                                {cmd.subtitle && (
                                  <span className="block text-[12px] text-muted-foreground truncate">
                                    {cmd.subtitle}
                                  </span>
                                )}
                              </div>
                            </div>

                            {cmd.group === "Actions" &&
                            (cmd.id === "action-github" ||
                              cmd.id === "action-linkedin" ||
                              cmd.id === "action-resume") ? (
                              <ExternalLink
                                aria-hidden="true"
                                size={13}
                                className="text-muted-foreground shrink-0"
                              />
                            ) : (
                              <ArrowRight
                                aria-hidden="true"
                                size={14}
                                className={cn(
                                  "shrink-0 transition-transform",
                                  isHighlighted
                                    ? "text-accent-soft translate-x-0.5"
                                    : "text-muted-foreground/50"
                                )}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Key Hints */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-background/60 px-4 py-2.5 font-mono text-[11px] text-muted-foreground">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
                <span>Esc Close</span>
              </div>
              <span>ANKITH BINAGEKAR.</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
