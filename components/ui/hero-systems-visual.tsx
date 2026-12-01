"use client";

import { useState } from "react";
import { Layers, Server, Cpu, Search, Terminal } from "lucide-react";
import { useInterface } from "@/components/providers/interface-provider";
import { cn } from "@/lib/utils";

const architectureNodes = [
  {
    id: "interfaces",
    index: "01",
    label: "Interfaces",
    role: "Full-Stack Product UI",
    stack: ["React.js", "TypeScript", "Tailwind CSS", "REST Integration"],
    detail:
      "Responsive web dashboards, typed editors, human-in-the-loop review flows, and clean state management.",
    accent: "blue" as const,
    icon: Layers,
  },
  {
    id: "backend",
    index: "02",
    label: "APIs & Cloud",
    role: "Backend & Deployment",
    stack: ["FastAPI", "Node.js", "Docker", "AWS EC2 / API Gateway"],
    detail:
      "Containerized REST APIs, deterministic business rules, SQL/NoSQL data modeling, and Linux systemd automation.",
    accent: "violet" as const,
    icon: Server,
  },
  {
    id: "ai",
    index: "03",
    label: "AI Systems",
    role: "Applied AI & Vision",
    stack: ["RAG / ChromaDB", "Gemini Vision", "CrewAI / LangGraph", "MONAI"],
    detail:
      "Document OCR, semantic retrieval, multi-agent pipelines, medical MRI inference, and offline computer vision.",
    accent: "blue" as const,
    icon: Cpu,
  },
];

export function HeroSystemsVisual() {
  const [selectedId, setSelectedId] = useState<string>("interfaces");
  const { toggleCommandPalette, toggleTerminal } = useInterface();
  const activeNode =
    architectureNodes.find((node) => node.id === selectedId) ?? architectureNodes[0];

  return (
    <div className="glass-panel rounded-2xl border border-border overflow-hidden shadow-[0_24px_64px_-24px_rgba(0,0,0,0.85)]">
      {/* Top Bar with AB Monogram & Engineering Motif */}
      <div className="flex items-center justify-between border-b border-border/80 bg-background/55 px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded border border-accent/40 bg-accent/10 font-mono text-[10px] font-semibold text-accent-soft">
            AB
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            Systems Stack Map
          </span>
        </div>
        <span className="font-mono text-[10.5px] text-violet-soft">
          Select a layer
        </span>
      </div>

      {/* Connected Interactive Node Diagram */}
      <div className="relative p-5 bg-dot-matrix">
        {/* Connecting Animated SVG Line */}
        <svg
          aria-hidden="true"
          viewBox="0 0 320 18"
          className="w-full h-4 mb-1 overflow-visible hidden sm:block"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="heroFlowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#8b5cf6" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.8" />
            </linearGradient>
          </defs>
          <line
            x1="52"
            y1="9"
            x2="268"
            y2="9"
            stroke="url(#heroFlowGrad)"
            strokeWidth="1.5"
            className="animate-signal-flow"
          />
          <circle cx="52" cy="9" r="3" fill="#60a5fa" />
          <circle cx="160" cy="9" r="3" fill="#a78bfa" />
          <circle cx="268" cy="9" r="3" fill="#60a5fa" />
        </svg>

        <div className="grid grid-cols-3 gap-2">
          {architectureNodes.map((node) => {
            const Icon = node.icon;
            const isSelected = node.id === activeNode.id;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setSelectedId(node.id)}
                aria-pressed={isSelected}
                className={cn(
                  "rounded-xl border p-3 text-left transition-all duration-200 cursor-pointer",
                  isSelected
                    ? node.accent === "violet"
                      ? "border-violet/60 bg-violet/10 shadow-[0_0_24px_-10px_rgba(139,92,246,0.55)]"
                      : "border-accent/60 bg-accent/10 shadow-[0_0_24px_-10px_rgba(59,130,246,0.55)]"
                    : "border-border bg-background/75 hover:border-border-strong"
                )}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <Icon
                    aria-hidden="true"
                    size={14}
                    className={cn(
                      isSelected
                        ? node.accent === "violet"
                          ? "text-violet-soft"
                          : "text-accent-soft"
                        : "text-muted-foreground"
                    )}
                  />
                  <span className="font-mono text-[10px] text-muted-foreground/70">
                    {node.index}
                  </span>
                </div>
                <span className="block font-heading text-[12.5px] font-semibold text-foreground leading-tight">
                  {node.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Node Details */}
        <div className="mt-4 rounded-xl border border-border/90 bg-background/85 p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="font-heading text-[14px] font-semibold text-foreground">
              {activeNode.role}
            </span>
            <span className="font-mono text-[10.5px] text-accent-soft">
              Layer {activeNode.index}
            </span>
          </div>

          <p className="text-[12.5px] leading-relaxed text-muted-foreground">
            {activeNode.detail}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {activeNode.stack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[10.5px] text-foreground/85"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Footer Shortcuts */}
      <div className="border-t border-border/80 bg-background/50 px-5 py-3 flex items-center justify-between gap-3 text-[11.5px] font-mono">
        <button
          type="button"
          onClick={toggleCommandPalette}
          className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-accent-soft transition-colors cursor-pointer"
        >
          <Search aria-hidden="true" size={12} />
          <span>Ctrl+K Palette</span>
        </button>

        <span aria-hidden="true" className="h-3 w-px bg-border" />

        <button
          type="button"
          onClick={toggleTerminal}
          className="inline-flex items-center gap-1.5 text-muted-foreground hover:text-violet-soft transition-colors cursor-pointer"
        >
          <Terminal aria-hidden="true" size={12} />
          <span>Open Terminal</span>
        </button>
      </div>
    </div>
  );
}
