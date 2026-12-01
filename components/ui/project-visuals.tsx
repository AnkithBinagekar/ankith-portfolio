import {
  ShieldCheck,
  Sparkles,
  FileSearch,
  Scale,
  Database,
  RefreshCw,
  Bot,
  FileText,
  Cpu,
  AlertCircle,
} from "lucide-react";
import { GestureSyncVisual } from "@/components/ui/gesturesync-visual";
import type { ProjectVisualType } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectVisualProps {
  type: ProjectVisualType;
  compact?: boolean;
  className?: string;
}

function ClaimsArchitectureVisual({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const aiStages = ["01 Classify", "02 Verify", "03 Gemini OCR"];
  const ruleStages = [
    "04 Cross-Validate",
    "05 Fraud Checks",
    "06 Policy Engine",
    "07 Decision Trace",
  ];

  return (
    <div
      className={cn(
        "relative w-full rounded-xl border border-border/90 bg-[#0b0b0f] overflow-hidden flex flex-col justify-between",
        compact ? "p-5 min-h-[290px]" : "p-6 sm:p-8 min-h-[340px]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-0 h-44 w-44 rounded-full bg-accent/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 right-0 h-44 w-44 rounded-full bg-violet/12 blur-3xl"
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-3.5">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-foreground/90">
          <ShieldCheck aria-hidden="true" size={14} className="text-accent-soft" />
          7-Agent Claims Adjudication Pipeline
        </span>
        <span className="rounded-full border border-violet/35 bg-violet/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-violet-soft">
          LLM + Deterministic Boundary
        </span>
      </div>

      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
        <div className="rounded-xl border border-accent/30 bg-accent/[0.06] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-heading text-[13px] font-semibold text-foreground">
              <FileSearch aria-hidden="true" size={13} className="text-accent-soft" />
              LLM Understanding
            </span>
            <span className="font-mono text-[10px] text-accent-soft">Gemini Vision</span>
          </div>
          <div className="space-y-1.5">
            {aiStages.map((stage) => (
              <div
                key={stage}
                className="rounded border border-border/80 bg-background/85 px-2.5 py-1.5 font-mono text-[11px] text-foreground/85"
              >
                {stage}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-violet/30 bg-violet/[0.06] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-heading text-[13px] font-semibold text-foreground">
              <Scale aria-hidden="true" size={13} className="text-violet-soft" />
              Deterministic Rules
            </span>
            <span className="font-mono text-[10px] text-violet-soft">Policy Engine</span>
          </div>
          <div className="space-y-1.5">
            {ruleStages.map((stage) => (
              <div
                key={stage}
                className="rounded border border-border/80 bg-background/85 px-2.5 py-1.5 font-mono text-[11px] text-foreground/85"
              >
                {stage}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border/80 font-mono text-[10.5px] text-muted-foreground">
        <span>Tenacity Retries · MD5 Cache · Graceful Degradation</span>
        <span className="text-foreground/80">Azure Container Apps · Vercel</span>
      </div>
    </div>
  );
}

function PimArchitectureVisual({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative w-full rounded-xl border border-border/90 bg-[#0b0b0f] overflow-hidden flex flex-col justify-between",
        compact ? "p-5 min-h-[290px]" : "p-6 sm:p-8 min-h-[340px]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-0 h-44 w-44 rounded-full bg-accent/12 blur-3xl"
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-3.5">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] font-medium text-foreground/90">
          <RefreshCw aria-hidden="true" size={13} className="text-accent-soft" />
          Dual-Mode CommerceAdapter &amp; HITL Enrichment
        </span>
        <span className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-accent-soft">
          61 Tests Passing
        </span>
      </div>

      <div className="relative z-10 space-y-3 my-4">
        <div className="grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-border bg-surface/90 p-3.5">
            <span className="font-mono text-[10px] text-accent-soft uppercase tracking-wider">
              Default Mode
            </span>
            <p className="font-heading text-[13.5px] font-semibold text-foreground mt-1">
              Local Demo Adapter
            </p>
            <p className="font-mono text-[10.5px] text-muted-foreground mt-1">
              SQLite demo_remote_products · demo-wc-* IDs
            </p>
          </div>

          <div className="rounded-xl border border-violet/30 bg-violet/[0.06] p-3.5">
            <span className="font-mono text-[10px] text-violet-soft uppercase tracking-wider">
              Live Mode
            </span>
            <p className="font-heading text-[13.5px] font-semibold text-foreground mt-1">
              WooCommerce REST v3
            </p>
            <p className="font-mono text-[10.5px] text-muted-foreground mt-1">
              HTTP Basic Auth · Dynamic Store Currency
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-background/85 p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent-soft">
              <Sparkles aria-hidden="true" size={13} />
            </span>
            <div className="min-w-0">
              <p className="text-[12.5px] font-medium text-foreground truncate">
                Groq AI Enrichment (Human-in-the-Loop)
              </p>
              <p className="font-mono text-[10.5px] text-muted-foreground truncate">
                Strict JSON Schema · Opt-in Approve &amp; Apply
              </p>
            </div>
          </div>
          <Database aria-hidden="true" size={15} className="text-muted-foreground shrink-0" />
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border/80 font-mono text-[10.5px] text-muted-foreground">
        <span>React · TypeScript · FastAPI · SQLAlchemy</span>
        <span className="text-foreground/80">409 Cross-Mode Guard</span>
      </div>
    </div>
  );
}

function MultiAgentArchitectureVisual({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  const agents = [
    {
      index: "01",
      name: "Researcher",
      detail: "Topic exploration & structured outline",
      icon: Bot,
    },
    {
      index: "02",
      name: "Analyst",
      detail: "Theme extraction & synthesis",
      icon: Cpu,
    },
    {
      index: "03",
      name: "Writer",
      detail: "Coherent final report generation",
      icon: FileText,
    },
  ];

  return (
    <div
      className={cn(
        "relative w-full rounded-xl border border-border/90 bg-[#0b0b0f] overflow-hidden flex flex-col justify-between",
        compact ? "p-5 min-h-[260px]" : "p-6 sm:p-8 min-h-[320px]",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 left-1/3 h-40 w-40 rounded-full bg-violet/12 blur-3xl"
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-3.5">
        <span className="font-mono text-[11px] font-medium text-foreground/90">
          CrewAI · LangGraph · Ollama Local Runtime
        </span>
        <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[10px] text-amber-300">
          Local LLM · No Web Search
        </span>
      </div>

      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-2.5 my-5">
        {agents.map((agent) => {
          const Icon = agent.icon;
          return (
            <div
              key={agent.index}
              className="rounded-xl border border-border bg-surface/90 p-3.5 space-y-2"
            >
              <div className="flex items-center justify-between">
                <Icon aria-hidden="true" size={14} className="text-violet-soft" />
                <span className="font-mono text-[10px] text-muted-foreground/70">
                  {agent.index}
                </span>
              </div>
              <p className="font-heading text-[14px] font-semibold text-foreground">
                {agent.name}
              </p>
              <p className="font-mono text-[10.5px] leading-relaxed text-muted-foreground">
                {agent.detail}
              </p>
            </div>
          );
        })}
      </div>

      <div className="relative z-10 flex items-center gap-2 pt-3 border-t border-border/80 font-mono text-[10.5px] text-muted-foreground">
        <AlertCircle aria-hidden="true" size={12} className="text-amber-400 shrink-0" />
        <span>
          Sequential reasoning demo on local models (TinyLlama / Phi-3 / Llama 3)
        </span>
      </div>
    </div>
  );
}

export function ProjectVisual({ type, compact = false, className }: ProjectVisualProps) {
  switch (type) {
    case "gesturesync-architecture":
      return <GestureSyncVisual compact={compact} className={className} />;
    case "claims-architecture":
      return <ClaimsArchitectureVisual compact={compact} className={className} />;
    case "pim-architecture":
      return <PimArchitectureVisual compact={compact} className={className} />;
    case "multi-agent-architecture":
      return <MultiAgentArchitectureVisual compact={compact} className={className} />;
  }
}
