import { Camera, Hand, ScanFace, Cpu, Monitor, MousePointerClick } from "lucide-react";
import { cn } from "@/lib/utils";

interface GestureSyncVisualProps {
  compact?: boolean;
  className?: string;
}

const pipelineSteps = [
  {
    step: "01",
    label: "Webcam Feed",
    tech: "OpenCV",
    icon: Camera,
  },
  {
    step: "02",
    label: "Landmark & Vision",
    tech: "MediaPipe · TFLite",
    icon: Cpu,
  },
  {
    step: "03",
    label: "OS Input Control",
    tech: "PyQt5 · PyAutoGUI",
    icon: MousePointerClick,
  },
];

export function GestureSyncVisual({
  compact = false,
  className,
}: GestureSyncVisualProps) {
  return (
    <div
      className={cn(
        "relative w-full rounded-xl border border-border/90 bg-[#0b0b0e] overflow-hidden flex flex-col justify-between",
        compact ? "p-5 sm:p-6 min-h-[300px]" : "p-6 sm:p-8 min-h-[340px]",
        className
      )}
    >
      {/* Subtle engineering dot matrix */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dot-matrix opacity-70"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-0 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
      />

      {/* Desktop App Chrome Bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-border/80 pb-3.5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-md border border-accent/30 bg-accent/10 text-accent-soft">
            <Monitor aria-hidden="true" size={13} />
          </span>
          <span className="font-mono text-[11.5px] font-medium text-foreground/90">
            GestureSync.exe — PyQt5 Desktop App
          </span>
        </div>
        <span className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-accent-soft">
          Offline · Real-Time
        </span>
      </div>

      {/* Control Modes Grid */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 my-5">
        <div className="rounded-xl border border-border bg-surface/90 p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-heading text-[13.5px] font-semibold text-foreground">
              <Hand aria-hidden="true" size={14} className="text-accent-soft" />
              Hand Gesture Mode
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">
              MediaPipe
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["Cursor Navigation", "Left / Right Click", "Drag & Drop", "Idle State"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded border border-border/80 bg-background px-2 py-0.5 font-mono text-[10.5px] text-muted-foreground"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>

        <div className="rounded-xl border border-border bg-surface/90 p-4 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-2 font-heading text-[13.5px] font-semibold text-foreground">
              <ScanFace aria-hidden="true" size={14} className="text-accent-soft" />
              Head Tracking Mode
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">
              TFLite
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {["Head Cursor", "Blink Clicking", "Expression Scroll", "Neutral State"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded border border-border/80 bg-background px-2 py-0.5 font-mono text-[10.5px] text-muted-foreground"
                >
                  {item}
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* Pipeline Stages Footer */}
      <div className="relative z-10 grid grid-cols-3 gap-2 pt-3.5 border-t border-border/80">
        {pipelineSteps.map((stage) => {
          const Icon = stage.icon;
          return (
            <div
              key={stage.step}
              className="rounded-lg border border-border/70 bg-background/80 px-3 py-2.5"
            >
              <div className="flex items-center gap-1.5 mb-1">
                <Icon aria-hidden="true" size={12} className="text-accent-soft shrink-0" />
                <span className="font-mono text-[10px] text-muted-foreground/70">
                  {stage.step}
                </span>
              </div>
              <p className="text-[11.5px] font-medium text-foreground leading-tight">
                {stage.label}
              </p>
              <p className="font-mono text-[10px] text-muted-foreground mt-0.5 truncate">
                {stage.tech}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
