'use client'

import { SectionCard } from '../section-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { GitBranch, Plus, Trash2, Check } from 'lucide-react'
import type { ProjectData, MorphologicalAnalysis, Alternative } from '@/lib/types'
import { cn } from '@/lib/utils'

interface MorphologicalSectionProps {
  data: ProjectData
  onUpdate: (path: string, value: unknown) => void
}

export function MorphologicalSection({ data, onUpdate }: MorphologicalSectionProps) {
  const fns = data.c.fns || []
  const morfo = data.d.morfo || []

  // Ensure morfo array matches fns length
  const ensureMorfoExists = (fnIndex: number) => {
    if (!morfo[fnIndex]) {
      const newMorfo = [...morfo]
      while (newMorfo.length <= fnIndex) {
        newMorfo.push({ alts: [], sel: '', just: '' })
      }
      onUpdate('morfo', newMorfo)
      return newMorfo
    }
    return morfo
  }

  const addAlternative = (fnIndex: number) => {
    const currentMorfo = ensureMorfoExists(fnIndex)
    const newMorfo = [...currentMorfo]
    const newAlt: Alternative = {
      nombre: '',
      tipo: '',
      comp: '',
      eOK: '',
      sOK: '',
      nOK: '',
      cRF: '',
      cRNF: '',
      res: '',
      obs: ''
    }
    newMorfo[fnIndex] = {
      ...newMorfo[fnIndex],
      alts: [...(newMorfo[fnIndex]?.alts || []), newAlt]
    }
    onUpdate('morfo', newMorfo)
  }

  const deleteAlternative = (fnIndex: number, altIndex: number) => {
    const newMorfo = [...morfo]
    newMorfo[fnIndex] = {
      ...newMorfo[fnIndex],
      alts: newMorfo[fnIndex].alts.filter((_, i) => i !== altIndex)
    }
    onUpdate('morfo', newMorfo)
  }

  const updateAlternative = (fnIndex: number, altIndex: number, key: keyof Alternative, value: string) => {
    const currentMorfo = ensureMorfoExists(fnIndex)
    const newMorfo = [...currentMorfo]
    newMorfo[fnIndex] = {
      ...newMorfo[fnIndex],
      alts: newMorfo[fnIndex].alts.map((alt, i) =>
        i === altIndex ? { ...alt, [key]: value } : alt
      )
    }
    onUpdate('morfo', newMorfo)
  }

  const selectAlternative = (fnIndex: number, altName: string) => {
    const currentMorfo = ensureMorfoExists(fnIndex)
    const newMorfo = [...currentMorfo]
    newMorfo[fnIndex] = {
      ...newMorfo[fnIndex],
      sel: altName
    }
    onUpdate('morfo', newMorfo)
  }

  const updateJustification = (fnIndex: number, just: string) => {
    const currentMorfo = ensureMorfoExists(fnIndex)
    const newMorfo = [...currentMorfo]
    newMorfo[fnIndex] = {
      ...newMorfo[fnIndex],
      just
    }
    onUpdate('morfo', newMorfo)
  }

  if (fns.length === 0) {
    return (
      <SectionCard
        title="Análisis Morfológico"
        description="Para cada función de la Caja Transparente, evalúa alternativas tecnológicas frente a los RF y RNF definidos"
        icon={<GitBranch className="h-5 w-5" />}
      >
        <div className="rounded-lg border border-dashed border-border p-8 text-center">
          <p className="text-sm text-muted-foreground">
            ⬅ Define funciones en Caja Transparente primero
          </p>
        </div>
      </SectionCard>
    )
  }

  return (
    <div className="space-y-6">
      <SectionCard
        title="Análisis Morfológico"
        description="Para cada función de la Caja Transparente, evalúa alternativas tecnológicas frente a los RF y RNF definidos, y selecciona la mejor opción"
        icon={<GitBranch className="h-5 w-5" />}
      >
        <p className="text-sm text-muted-foreground">
          Analiza cada función y sus posibles soluciones tecnológicas. Selecciona la mejor alternativa para cada una.
        </p>
      </SectionCard>

      {fns.map((fn, fnIndex) => {
        const fnMorfo = morfo[fnIndex] || { alts: [], sel: '', just: '' }

        return (
          <div
            key={fnIndex}
            className="overflow-hidden rounded-lg border border-border bg-card"
          >
            {/* Function header */}
            <div className="flex items-center justify-between border-b border-border bg-primary/10 px-4 py-3">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
                  F{fnIndex + 1}
                </span>
                <span className="font-medium">{fn.nombre || '(sin nombre)'}</span>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => addAlternative(fnIndex)}
                className="gap-1.5"
              >
                <Plus className="h-4 w-4" />
                Alternativa
              </Button>
            </div>

            {/* Alternatives */}
            <div className="p-4">
              {fnMorfo.alts.length === 0 ? (
                <div className="rounded-lg border border-dashed border-border p-6 text-center">
                  <p className="text-sm text-muted-foreground">
                    No hay alternativas definidas. Agrega opciones tecnológicas para esta función.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {fnMorfo.alts.map((alt, altIndex) => {
                    const isSelected = fnMorfo.sel === alt.nombre

                    return (
                      <div
                        key={altIndex}
                        className={cn(
                          'rounded-lg border p-4 transition-colors',
                          isSelected
                            ? 'border-accent bg-accent/10'
                            : 'border-border bg-muted/30'
                        )}
                      >
                        <div className="mb-3 flex items-start justify-between gap-3">
                          <div className="flex flex-1 flex-wrap items-center gap-3">
                            <Input
                              value={alt.nombre}
                              onChange={(e) => updateAlternative(fnIndex, altIndex, 'nombre', e.target.value)}
                              placeholder="Nombre de la alternativa"
                              className="max-w-[200px] font-medium"
                            />
                            <Input
                              value={alt.tipo}
                              onChange={(e) => updateAlternative(fnIndex, altIndex, 'tipo', e.target.value)}
                              placeholder="Tipo (sensor, actuador...)"
                              className="max-w-[150px] text-sm"
                            />
                            <Input
                              value={alt.comp}
                              onChange={(e) => updateAlternative(fnIndex, altIndex, 'comp', e.target.value)}
                              placeholder="Componente específico"
                              className="max-w-[180px] text-sm"
                            />
                          </div>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              variant={isSelected ? 'default' : 'outline'}
                              onClick={() => selectAlternative(fnIndex, alt.nombre)}
                              className="gap-1.5"
                            >
                              <Check className="h-4 w-4" />
                              {isSelected ? 'Seleccionada' : 'Seleccionar'}
                            </Button>
                            <Button
                              size="icon"
                              variant="ghost"
                              className="h-8 w-8 text-destructive hover:bg-destructive/10"
                              onClick={() => deleteAlternative(fnIndex, altIndex)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>

                        {/* Evaluation fields */}
                        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                          <div>
                            <label className="text-xs font-medium text-muted-foreground">Cumple Entrada</label>
                            <Input
                              value={alt.eOK}
                              onChange={(e) => updateAlternative(fnIndex, altIndex, 'eOK', e.target.value)}
                              placeholder="Sí/No/Parcial"
                              className="mt-1 text-sm"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-medium text-muted-foreground">Cumple Salida</label>
                            <Input
                              value={alt.sOK}
                              onChange={(e) => updateAlternative(fnIndex, altIndex, 'sOK', e.target.value)}
                              placeholder="Sí/No/Parcial"
                              className="mt-1 text-sm"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-medium text-muted-foreground">Cumple RF</label>
                            <Input
                              value={alt.cRF}
                              onChange={(e) => updateAlternative(fnIndex, altIndex, 'cRF', e.target.value)}
                              placeholder="Evaluación RF"
                              className="mt-1 text-sm"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-medium text-muted-foreground">Cumple RNF</label>
                            <Input
                              value={alt.cRNF}
                              onChange={(e) => updateAlternative(fnIndex, altIndex, 'cRNF', e.target.value)}
                              placeholder="Evaluación RNF"
                              className="mt-1 text-sm"
                            />
                          </div>
                        </div>

                        <div className="mt-3">
                          <label className="text-xs font-medium text-muted-foreground">Observaciones</label>
                          <Input
                            value={alt.obs}
                            onChange={(e) => updateAlternative(fnIndex, altIndex, 'obs', e.target.value)}
                            placeholder="Notas adicionales..."
                            className="mt-1 text-sm"
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}

              {/* Justification */}
              {fnMorfo.sel && (
                <div className="mt-4 rounded-lg border border-accent/30 bg-accent/5 p-4">
                  <label className="text-sm font-medium text-accent-foreground">
                    Justificación de la selección: {fnMorfo.sel}
                  </label>
                  <Textarea
                    value={fnMorfo.just}
                    onChange={(e) => updateJustification(fnIndex, e.target.value)}
                    placeholder="Explica por qué se seleccionó esta alternativa..."
                    rows={2}
                    className="mt-2 text-sm"
                  />
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}
