'use client'

import { useState } from 'react'
import { Header } from './header'
import { PhaseTabs } from './phase-tabs'
import { Sidebar } from './sidebar'
import { useProjectStore } from '@/hooks/use-project-store'
import type { Phase } from '@/lib/types'
import { SECTIONS } from '@/lib/types'

// Sections
import { ProblemSection } from './sections/problem-section'
import { ObjectivesSection } from './sections/objectives-section'
import { StakeholdersSection } from './sections/stakeholders-section'
import { BlackBoxSection } from './sections/blackbox-section'
import { WhiteBoxSection } from './sections/whitebox-section'
import { RequirementsSection } from './sections/requirements-section'
import { MorphologicalSection } from './sections/morphological-section'
import { DesignSections } from './sections/design-sections'
import { ImplementSections } from './sections/implement-sections'
import { OperateSections } from './sections/operate-sections'

export function CDIOApp() {
  const { data, isLoaded, updateField, exportJSON, importJSON } = useProjectStore()
  const [phase, setPhase] = useState<Phase>('conceive')
  const [activeSection, setActiveSection] = useState(SECTIONS.conceive[0].id)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handlePhaseChange = (newPhase: Phase) => {
    setPhase(newPhase)
    setActiveSection(SECTIONS[newPhase][0].id)
  }

  const handleUpdateField = (path: string, value: unknown) => {
    const phaseKey = phase === 'conceive' ? 'c' : phase === 'design' ? 'd' : phase === 'implement' ? 'i' : 'o'
    updateField(phaseKey as 'c' | 'd' | 'i' | 'o', path, value)
  }

  if (!isLoaded) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto"></div>
          <p className="text-sm text-muted-foreground">Cargando proyecto...</p>
        </div>
      </div>
    )
  }

  const renderSection = () => {
    // Conceive phase
    if (phase === 'conceive') {
      switch (activeSection) {
        case 'problem':
          return <ProblemSection data={data} onUpdate={handleUpdateField} />
        case 'objectives':
          return <ObjectivesSection data={data} onUpdate={handleUpdateField} />
        case 'stakeholders':
          return <StakeholdersSection data={data} onUpdate={handleUpdateField} />
        case 'blackbox':
          return <BlackBoxSection data={data} onUpdate={handleUpdateField} />
        case 'whitebox':
          return <WhiteBoxSection data={data} onUpdate={handleUpdateField} />
        case 'requirements':
          return <RequirementsSection data={data} onUpdate={handleUpdateField} />
        case 'morphological':
          return <MorphologicalSection data={data} onUpdate={handleUpdateField} />
        default:
          return <ProblemSection data={data} onUpdate={handleUpdateField} />
      }
    }

    // Design phase
    if (phase === 'design') {
      return <DesignSections data={data} onUpdate={handleUpdateField} section={activeSection} />
    }

    // Implement phase
    if (phase === 'implement') {
      return <ImplementSections data={data} onUpdate={handleUpdateField} section={activeSection} />
    }

    // Operate phase
    if (phase === 'operate') {
      return <OperateSections data={data} onUpdate={handleUpdateField} section={activeSection} />
    }

    return null
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background">
      {/* Header */}
      <Header
        projectTitle={data.project.title}
        onTitleChange={(title) => updateField('project', 'title', title)}
        onExport={exportJSON}
        onImport={importJSON}
        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
      />

      {/* Phase tabs */}
      <PhaseTabs activePhase={phase} onPhaseChange={handlePhaseChange} />

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar
          phase={phase}
          activeSection={activeSection}
          onSectionChange={setActiveSection}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Content area */}
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-5xl px-4 py-6 md:px-6 lg:px-8">
            {renderSection()}
          </div>
        </main>
      </div>
    </div>
  )
}
