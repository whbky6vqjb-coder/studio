
"use client"

import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

interface ScoreMetricProps {
  label: string;
  score: number;
  className?: string;
}

export function ScoreMetric({ label, score, className }: ScoreMetricProps) {
  const getScoreColor = (s: number) => {
    if (s >= 80) return "text-emerald-600"
    if (s >= 60) return "text-amber-500"
    return "text-destructive"
  }

  return (
    <div className={cn("space-y-2 p-4 bg-white/50 rounded-xl border", className)}>
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{label}</span>
        <span className={cn("font-bold text-lg", getScoreColor(score))}>{score}%</span>
      </div>
      <Progress value={score} className="h-2" />
    </div>
  )
}
