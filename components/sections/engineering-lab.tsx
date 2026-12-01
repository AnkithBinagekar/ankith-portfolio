"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cpu,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ExternalLink,
  AlertTriangle,
  Layers,
  GitBranch,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { Container, Section } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionHeader } from "@/components/ui";
import { useInterface } from "@/components/providers/interface-provider";
import { easeOutExpo, fadeIn, viewportConfig } from "@/config/animations";
import {
  architectureLabSystems,
  type LabNode,
} from "@/data/architecture-labs";
import { cn } from "@/lib/utils";

function layerBadgeStyle(layerType: LabNode["layerType"]) {
  switch (layerType) {
    case "AI / LLM":
    case "Local Agent":
      return "border-violet/40 bg-violet/15 text-violet-soft";
    case "Deterministic":
      return "border-accent/40 bg-accent/15 text-accent-soft";
    case "Adapter":
      return "border-emerald-500/35 bg-emerald-500/10 text-emerald-300";
    default:
      return "border-border-strong bg-surface text-foreground/85";
  }
}

export function EngineeringLab() {
  const { activeLabSystemId, setActiveLabSystemId } = useInterface();
  const [selectedNodeIndex, setSelectedNodeIndex] = useState<number>(0);

  const activeSystem =
    architectureLabSystems.find((sys) => sys.id === activeLabSystemId) ??
    architectureLabSystems[0];

  const safeNodeIndex = Math.min(
    selectedNodeIndex,
    activeSystem.nodes.length - 1
  );
  const activeNode = activeSystem.nodes[safeNodeIndex];

  const handleSystemChange = (id: string) => {
    setActiveLabSystemId(id);
    setSelectedNodeIndex(0);
  };

  const handlePrevNode = () => {
    setSelectedNodeIndex((prev) =>
      prev <= 0 ? activeSystem.nodes.length - 1 : prev - 1
    );
  };

  const handleNextNode = () => {
    setSelectedNodeIndex((prev) =>
      prev >= activeSystem.nodes.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <Section
      id="engineering-lab"
      className="border-b border-border bg-surface/40 relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[280px] w-[680px] rounded-full bg-violet/[0.06] blur-[120px]"
      />

      <Container className="relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeader
            label="04 / Engineering Lab"
            title="Interactive System Architectures"
            description="Inspect how my multi-agent pipelines, RAG systems, and dual-mode backend services are architected—select any stage to inspect its role, contract, and design rationale."
            className="mb-0"
          />

          <div className="inline-flex items-center gap-2 rounded-lg border border-border bg-background/80 px-3.5 py-2 font-mono text-[11.5px] text-muted-foreground shrink-0">
            <Cpu aria-hidden="true" size={13} className="text-violet-soft" />
            <span>{architectureLabSystems.length} Documented Architectures</span>
          </div>
        </div>

        <motion.div
          initial="initial"
          whileInView="animate"
          viewport={viewportConfig}
          variants={fadeIn}
          className="glass-panel rounded-2xl border border-border overflow-hidden shadow-[0_24px_64px_-24px_rgba(0,0,0,0.8)]"
        >
          {/* System Selector Tabs */}
          <div
            role="tablist"
            aria-label="Select system architecture"
            className="flex flex-wrap items-center gap-2 border-b border-border bg-background/60 px-4 py-3.5 sm:px-6"
          >
            {architectureLabSystems.map((system, idx) => {
              const isSelected = system.id === activeSystem.id;
              return (
                <button
                  key={system.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => handleSystemChange(system.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-[12.5px] font-medium transition-all cursor-pointer",
                    isSelected
                      ? "border-accent/60 bg-accent/15 text-foreground"
                      : "border-border/80 bg-surface/70 text-muted-foreground hover:border-border-strong hover:text-foreground"
                  )}
                >
                  <span className="font-mono text-[10.5px] text-muted-foreground/75">
                    0{idx + 1}
                  </span>
                  <span>{system.shortName}</span>
                </button>
              );
            })}
          </div>

          {/* System Summary Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border/80 px-5 py-4 sm:px-7 bg-background/30">
            <div className="space-y-1">
              <h3 className="font-heading text-lg sm:text-xl font-semibold text-foreground tracking-tight">
                {activeSystem.name}
              </h3>
              <p className="text-[13.5px] text-muted-foreground max-w-2xl">
                {activeSystem.tagline}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handlePrevNode}
                aria-label="Previous architecture stage"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-foreground hover:border-border-strong transition-colors cursor-pointer"
              >
                <ChevronLeft aria-hidden="true" size={15} />
              </button>
              <span className="font-mono text-[11.5px] text-muted-foreground px-1.5">
                {activeNode.step} / 0{activeSystem.nodes.length}
              </span>
              <button
                type="button"
                onClick={handleNextNode}
                aria-label="Next architecture stage"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface text-muted-foreground hover:text-foreground hover:border-border-strong transition-colors cursor-pointer"
              >
                <ChevronRight aria-hidden="true" size={15} />
              </button>
            </div>
          </div>

          {/* Interactive Node Flow Canvas */}
          <div className="p-5 sm:p-7 bg-dot-matrix border-b border-border/80">
            <div className="flex flex-wrap items-center gap-y-3 gap-x-1.5">
              {activeSystem.nodes.map((node, idx) => {
                const isSelected = idx === safeNodeIndex;
                const isAI =
                  node.layerType === "AI / LLM" ||
                  node.layerType === "Local Agent";

                return (
                  <div key={node.id} className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setSelectedNodeIndex(idx)}
                      aria-pressed={isSelected}
                      className={cn(
                        "group relative rounded-xl border px-3.5 py-3 text-left transition-all duration-200 cursor-pointer min-w-[138px]",
                        isSelected
                          ? isAI
                            ? "border-violet/70 bg-violet/15 shadow-[0_0_24px_-8px_rgba(139,92,246,0.6)]"
                            : "border-accent/70 bg-accent/15 shadow-[0_0_24px_-8px_rgba(59,130,246,0.6)]"
                          : "border-border bg-background/90 hover:border-border-strong hover:bg-surface"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="font-mono text-[10px] text-muted-foreground/80">
                          {node.step}
                        </span>
                        <span
                          className={cn(
                            "rounded border px-1.5 py-0.5 font-mono text-[9.5px] leading-none",
                            layerBadgeStyle(node.layerType)
                          )}
                        >
                          {node.layerType}
                        </span>
                      </div>
                      <span className="block font-heading text-[13px] font-semibold text-foreground leading-snug">
                        {node.label}
                      </span>
                    </button>

                    {idx < activeSystem.nodes.length - 1 && (
                      <svg
                        aria-hidden="true"
                        width="24"
                        height="12"
                        viewBox="0 0 24 12"
                        className="shrink-0 hidden sm:block"
                      >
                        <line
                          x1="0"
                          y1="6"
                          x2="18"
                          y2="6"
                          stroke={isSelected ? "#60a5fa" : "#3f3f46"}
                          strokeWidth="1.5"
                          className={isSelected ? "animate-signal-flow" : undefined}
                        />
                        <polygon
                          points="18,3 24,6 18,9"
                          fill={isSelected ? "#60a5fa" : "#52525b"}
                        />
                      </svg>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Active Stage Inspector Panel */}
          <div className="p-5 sm:p-7 bg-background/50">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeSystem.id}-${activeNode.id}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: easeOutExpo }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6"
              >
                <div className="lg:col-span-7 space-y-4">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
                      Stage {activeNode.step}
                    </span>
                    <span
                      className={cn(
                        "rounded border px-2 py-0.5 font-mono text-[10.5px]",
                        layerBadgeStyle(activeNode.layerType)
                      )}
                    >
                      {activeNode.layerType}
                    </span>
                  </div>

                  <h4 className="font-heading text-xl font-semibold text-foreground">
                    {activeNode.label}
                  </h4>

                  <p className="text-[14.5px] leading-[1.7] text-foreground/85">
                    {activeNode.role}
                  </p>

                  <div className="rounded-xl border border-border/90 bg-surface/80 p-4 space-y-1.5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent-soft">
                      <GitBranch aria-hidden="true" size={12} />
                      Engineering Rationale
                    </span>
                    <p className="text-[13.5px] leading-relaxed text-muted-foreground">
                      {activeNode.rationale}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-xl border border-border bg-surface/80 p-5">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                        Input
                      </span>
                      <p className="font-mono text-[12.5px] text-foreground/90">
                        {activeNode.input}
                      </p>
                    </div>

                    <div className="space-y-1 pt-3 border-t border-border/70">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-accent-soft">
                        Output
                      </span>
                      <p className="font-mono text-[12.5px] text-foreground/90">
                        {activeNode.output}
                      </p>
                    </div>

                    <div className="space-y-2 pt-3 border-t border-border/70">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted-foreground">
                        <Layers aria-hidden="true" size={11} />
                        Components / Stack
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {activeNode.technologies.map((tech) => (
                          <Badge key={tech} variant="subtle">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Footer Scope Note & Actions */}
            <div className="mt-6 pt-5 border-t border-border/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
              {activeSystem.scopeNote ? (
                <div className="flex items-start gap-2 text-[12.5px] text-muted-foreground max-w-2xl">
                  <AlertTriangle
                    aria-hidden="true"
                    size={14}
                    className="text-amber-400 mt-0.5 shrink-0"
                  />
                  <span>{activeSystem.scopeNote}</span>
                </div>
              ) : (
                <span className="font-mono text-[11.5px] text-muted-foreground">
                  Architecture reflects documented repository implementation.
                </span>
              )}

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <Button asChild variant="primary" size="sm" className="group/btn">
                  <Link href={`/projects/${activeSystem.projectSlug}`}>
                    Full Case Study
                    <ArrowRight
                      aria-hidden="true"
                      size={14}
                      className="transition-transform group-hover/btn:translate-x-1"
                    />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="sm">
                  <a
                    href={activeSystem.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${activeSystem.name} GitHub repository (opens in a new tab)`}
                  >
                    <FaGithub aria-hidden="true" size={14} />
                    GitHub
                  </a>
                </Button>
                {activeSystem.live && (
                  <Button asChild variant="outline" size="sm">
                    <a
                      href={activeSystem.live}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${activeSystem.name} live demo (opens in a new tab)`}
                    >
                      <ExternalLink aria-hidden="true" size={13} className="text-accent-soft" />
                      Demo
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
