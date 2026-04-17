'use client'

import { cn } from '@/lib/utils'
import type { Phase } from '@/lib/types'
import { SECTIONS } from '@/lib/types'
import {
  Target,
  Goal,
  Users,
  Box,
  Layers,
  ListChecks,
  GitBranch,
  Lightbulb,
  Scale,
  CheckCircle,
  LayoutGrid,
  Kanban,
  ClipboardList,
  BookOpen,
  BarChart3,
  FileText,
  Wrench,
  DollarSign,
  X
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Target,
  Goal,
  Users,
  Box,
  Layers,
  ListChecks,
  GitBranch,
  Lightbulb,
  Scale,
  CheckCircle,
  LayoutGrid,
  Kanban,
  ClipboardList,
  BookOpen,
  BarChart3,
  FileText,
  Wrench,
  DollarSign
}

interface SidebarProps {
  phase: Phase
  activeSection: string
  onSectionChange: (section: string) => void
  isOpen: boolean
  onClose: () => void
}

export function Sidebar({
  phase,
  activeSection,
  onSectionChange,
  isOpen,
  onClose
}: SidebarProps) {
  const sections = SECTIONS[phase] || []

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-border bg-sidebar transition-transform duration-300 lg:static lg:z-auto lg:w-56 lg:translate-x-0 xl:w-64',
          isOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        {/* Mobile close button */}
        <div className="flex h-14 items-center justify-between border-b border-sidebar-border px-4 lg:hidden">
          <span className="font-semibold text-sidebar-foreground">Navegación</span>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Section navigation */}
        <nav className="flex-1 overflow-y-auto p-3">
          <div className="space-y-1">
            {sections.map((section, index) => {
              const Icon = ICONS[section.icon] || Target
              const isActive = activeSection === section.id

              return (
                <button
                  key={section.id}
                  onClick={() => {
                    onSectionChange(section.id)
                    onClose()
                  }}
                  className={cn(
                    'flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-all',
                    isActive
                      ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent'
                  )}
                >
                  <span
                    className={cn(
                      'flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold',
                      isActive
                        ? 'bg-sidebar-primary-foreground/20 text-sidebar-primary-foreground'
                        : 'bg-sidebar-accent text-sidebar-foreground'
                    )}
                  >
                    {index + 1}
                  </span>
                  <Icon className="h-4 w-4 shrink-0" />
                  <span className="truncate">{section.label}</span>
                </button>
              )
            })}
          </div>
        </nav>

        {/* Footer info */}
        <div className="border-t border-sidebar-border p-4">
          <p className="text-xs text-muted-foreground">
            Metodología CDIO v2.0
          </p>
        </div>
      </aside>
    </>
  )
}
