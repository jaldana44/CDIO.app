'use client'

import { cn } from '@/lib/utils'
import type { Phase } from '@/lib/types'

const PHASES: { id: Phase; label: string; shortLabel: string }[] = [
  { id: 'conceive', label: 'CONCEBIR', shortLabel: 'C' },
  { id: 'design', label: 'DISEÑAR', shortLabel: 'D' },
  { id: 'implement', label: 'IMPLEMENTAR', shortLabel: 'I' },
  { id: 'operate', label: 'OPERAR', shortLabel: 'O' }
]

const PHASE_COLORS: Record<Phase, string> = {
  conceive: 'bg-[oklch(0.65_0.18_220)]',
  design: 'bg-[oklch(0.65_0.15_200)]',
  implement: 'bg-[oklch(0.7_0.15_170)]',
  operate: 'bg-[oklch(0.75_0.15_80)]'
}

interface PhaseTabsProps {
  activePhase: Phase
  onPhaseChange: (phase: Phase) => void
}

export function PhaseTabs({ activePhase, onPhaseChange }: PhaseTabsProps) {
  return (
    <div className="flex overflow-x-auto border-b border-border bg-secondary/30 scrollbar-hide">
      {PHASES.map((phase) => (
        <button
          key={phase.id}
          onClick={() => onPhaseChange(phase.id)}
          className={cn(
            'flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider transition-all md:px-6 md:py-3.5 md:text-sm',
            activePhase === phase.id
              ? 'border-primary bg-background/50 text-foreground'
              : 'border-transparent text-muted-foreground hover:bg-background/30 hover:text-foreground'
          )}
        >
          <span
            className={cn(
              'flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold text-white md:h-7 md:w-7',
              PHASE_COLORS[phase.id]
            )}
          >
            {phase.shortLabel}
          </span>
          <span className="hidden sm:inline">{phase.label}</span>
        </button>
      ))}
    </div>
  )
}
