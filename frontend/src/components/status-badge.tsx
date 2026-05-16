import { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "available" | "low" | "out" | "overdue" | "active" | "returned" | "neutral";

const tones: Record<Tone, string> = {
  available: "bg-success/10 text-success border-success/20",
  low: "bg-warning/15 text-warning-foreground border-warning/30",
  out: "bg-destructive/10 text-destructive border-destructive/20",
  overdue: "bg-destructive/10 text-destructive border-destructive/20",
  active: "bg-primary/10 text-primary border-primary/20",
  returned: "bg-muted text-muted-foreground border-border",
  neutral: "bg-secondary text-secondary-foreground border-border",
};

export function StatusBadge({ tone, children }: { tone: Tone; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", {
        "bg-success": tone === "available",
        "bg-warning": tone === "low",
        "bg-destructive": tone === "out" || tone === "overdue",
        "bg-primary": tone === "active",
        "bg-muted-foreground": tone === "returned" || tone === "neutral",
      })} />
      {children}
    </span>
  );
}
