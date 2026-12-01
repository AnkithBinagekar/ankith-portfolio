"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Terminal as TerminalIcon, X, CornerDownLeft } from "lucide-react";
import { useInterface } from "@/components/providers/interface-provider";
import { easeOutExpo } from "@/config/animations";
import { experiences } from "@/data/experience";
import { projects } from "@/data/projects";
import { skillsData } from "@/data/skills";
import { socials } from "@/data/socials";

interface TerminalLine {
  text: string;
  href?: string;
  external?: boolean;
  tone?: "default" | "muted" | "accent" | "violet";
}

interface TerminalEntry {
  id: number;
  command: string;
  lines: TerminalLine[];
}

const SUPPORTED_COMMANDS = [
  "help",
  "about",
  "projects",
  "experience",
  "skills",
  "contact",
  "resume",
  "github",
  "clear",
] as const;

function buildCommandOutput(rawCommand: string): TerminalLine[] {
  const cmd = rawCommand.trim().toLowerCase();

  switch (cmd) {
    case "help":
      return [
        { text: "Available portfolio commands:", tone: "accent" },
        { text: "  about       — Professional profile & focus areas" },
        { text: "  projects    — Featured personal, hackathon & internship work" },
        { text: "  experience  — Internship timeline & verified achievements" },
        { text: "  skills      — Technical skill inventory by category" },
        { text: "  contact     — Email, LinkedIn, GitHub & location" },
        { text: "  resume      — Direct link to latest PDF resume" },
        { text: "  github      — Open GitHub profile URL" },
        { text: "  clear       — Clear terminal output" },
      ];

    case "about":
      return [
        { text: "Ankith Binagekar — Full-Stack Developer", tone: "accent" },
        {
          text: "Full-Stack Developer with internship and project experience building web applications, REST APIs, and AI-powered products.",
        },
        {
          text: "Core stack: React, Python, FastAPI, SQL databases, Docker, and AWS deployment.",
          tone: "muted",
        },
        {
          text: "Education: B.E. in Information Technology, PCCE Goa (July 2026).",
          tone: "muted",
        },
      ];

    case "projects":
      return [
        { text: `Indexed ${projects.length} documented systems:`, tone: "accent" },
        ...projects.map((project, idx) => ({
          text: `  0${idx + 1}. ${project.title} [${
            project.affiliation
              ? `Internship · ${project.affiliation}`
              : project.platform
          }]`,
          href: `/projects/${project.slug}`,
          tone: project.category === "professional" ? ("violet" as const) : ("default" as const),
        })),
        {
          text: "Click any project above to open its full engineering case study.",
          tone: "muted",
        },
      ];

    case "experience":
      return [
        { text: "Work Experience:", tone: "accent" },
        ...experiences.flatMap((job) => [
          {
            text: `  • ${job.role} — ${job.company} (${job.dateRange} · ${job.location})`,
            tone: "default" as const,
          },
          {
            text: `    ${job.description[0]}`,
            tone: "muted" as const,
          },
        ]),
      ];

    case "skills":
      return [
        { text: "Technical Skills:", tone: "accent" },
        ...skillsData.map((group) => ({
          text: `  ${group.title}: ${group.skills.join(", ")}`,
          tone: "default" as const,
        })),
      ];

    case "contact":
      return [
        { text: "Direct Contact Channels:", tone: "accent" },
        {
          text: `  Email:    ${socials.email}`,
          href: `mailto:${socials.email}`,
        },
        {
          text: `  GitHub:   ${socials.links[0].url}`,
          href: socials.links[0].url,
          external: true,
        },
        {
          text: `  LinkedIn: ${socials.links[1].url}`,
          href: socials.links[1].url,
          external: true,
        },
        {
          text: `  Location: ${socials.location} (Open to Opportunities)`,
          tone: "muted",
        },
      ];

    case "resume":
      return [
        { text: "Latest Resume PDF:", tone: "accent" },
        {
          text: "  Open / Download Ankith-Binagekar.pdf",
          href: "/Ankith-Binagekar.pdf",
          external: true,
        },
      ];

    case "github":
      return [
        { text: "GitHub Profile:", tone: "accent" },
        {
          text: `  ${socials.links[0].url}`,
          href: socials.links[0].url,
          external: true,
        },
      ];

    default:
      return [
        {
          text: `Unknown command: "${rawCommand.trim()}". Type "help" to view supported portfolio commands.`,
          tone: "muted",
        },
      ];
  }
}

export function InteractiveTerminal() {
  const { terminalOpen, setTerminalOpen } = useInterface();
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyCursor, setHistoryCursor] = useState<number>(-1);
  const [entries, setEntries] = useState<TerminalEntry[]>([
    {
      id: 0,
      command: "help",
      lines: buildCommandOutput("help"),
    },
  ]);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (!terminalOpen) return;

    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setTerminalOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [terminalOpen, setTerminalOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [entries, terminalOpen]);

  const runCommand = (raw: string) => {
    const trimmed = raw.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev.slice(0, 24)]);
    setHistoryCursor(-1);
    setInput("");

    if (trimmed.toLowerCase() === "clear") {
      setEntries([]);
      return;
    }

    const lines = buildCommandOutput(trimmed);
    setEntries((prev) => [
      ...prev,
      { id: nextIdRef.current++, command: trimmed, lines },
    ]);
  };

  const handleInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp" && history.length > 0) {
      event.preventDefault();
      const nextCursor = Math.min(historyCursor + 1, history.length - 1);
      setHistoryCursor(nextCursor);
      setInput(history[nextCursor]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (historyCursor <= 0) {
        setHistoryCursor(-1);
        setInput("");
      } else {
        const nextCursor = historyCursor - 1;
        setHistoryCursor(nextCursor);
        setInput(history[nextCursor]);
      }
    }
  };

  return (
    <AnimatePresence>
      {terminalOpen && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Interactive Portfolio Terminal"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setTerminalOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.22, ease: easeOutExpo }}
            className="relative z-10 w-full max-w-2xl rounded-2xl border border-border-strong bg-[#0a0a0d] shadow-[0_24px_80px_-16px_rgba(0,0,0,0.95)] overflow-hidden flex flex-col max-h-[82vh]"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between border-b border-border bg-surface/90 px-4 py-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded border border-violet/40 bg-violet/15 text-violet-soft">
                  <TerminalIcon aria-hidden="true" size={13} />
                </span>
                <span className="font-mono text-[12px] font-medium text-foreground">
                  ankith-binagekar — Portfolio Inspector
                </span>
              </div>
              <button
                type="button"
                onClick={() => setTerminalOpen(false)}
                aria-label="Close interactive terminal"
                className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-background text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X aria-hidden="true" size={14} />
              </button>
            </div>

            {/* Quick Command Chips */}
            <div className="flex flex-wrap items-center gap-1.5 border-b border-border/80 bg-background/60 px-4 py-2.5">
              {SUPPORTED_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-muted-foreground hover:border-accent/50 hover:text-foreground transition-colors cursor-pointer"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Output Scroll Area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 font-mono text-[12.5px] leading-relaxed"
            >
              <p className="text-muted-foreground/80">
                Interactive portfolio query interface. Data is read directly from
                portfolio records (no shell execution).
              </p>

              {entries.map((entry) => (
                <div key={entry.id} className="space-y-1.5">
                  <div className="flex items-center gap-2 text-foreground">
                    <span className="text-accent-soft">$</span>
                    <span className="font-semibold">{entry.command}</span>
                  </div>
                  <div className="pl-4 space-y-1">
                    {entry.lines.map((line, idx) => {
                      const toneClass =
                        line.tone === "accent"
                          ? "text-accent-soft font-medium"
                          : line.tone === "violet"
                            ? "text-violet-soft"
                            : line.tone === "muted"
                              ? "text-muted-foreground"
                              : "text-foreground/90";

                      if (line.href) {
                        if (line.external || line.href.startsWith("mailto:")) {
                          return (
                            <div key={idx}>
                              <a
                                href={line.href}
                                target={line.external ? "_blank" : undefined}
                                rel={line.external ? "noreferrer" : undefined}
                                className="text-accent-soft underline underline-offset-4 hover:text-foreground transition-colors"
                              >
                                {line.text}
                              </a>
                            </div>
                          );
                        }

                        return (
                          <div key={idx}>
                            <Link
                              href={line.href}
                              onClick={() => setTerminalOpen(false)}
                              className="text-foreground/90 underline decoration-border-strong underline-offset-4 hover:text-accent-soft hover:decoration-accent-soft transition-colors"
                            >
                              {line.text}
                            </Link>
                          </div>
                        );
                      }

                      return (
                        <div key={idx} className={toneClass}>
                          {line.text}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(event) => {
                event.preventDefault();
                runCommand(input);
              }}
              className="flex items-center gap-2.5 border-t border-border bg-surface/80 px-4 py-3"
            >
              <span className="font-mono text-[13px] text-accent-soft select-none">
                $
              </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder='Enter command (e.g. "projects", "skills", "resume")...'
                aria-label="Terminal command input"
                className="w-full bg-transparent font-mono text-[13px] text-foreground placeholder:text-muted-foreground/70 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Run command"
                className="inline-flex h-7 items-center gap-1 rounded-md border border-border bg-background px-2.5 font-mono text-[11px] text-muted-foreground hover:text-foreground hover:border-accent/50 transition-colors cursor-pointer shrink-0"
              >
                <CornerDownLeft aria-hidden="true" size={12} />
                Run
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
