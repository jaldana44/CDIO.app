'use client'

import { SectionCard } from '../section-card'
import { FormField } from '../form-field'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Lightbulb, Scale, CheckCircle, LayoutGrid, Plus, Trash2, X } from 'lucide-react'
import type { ProjectData, Concept, Criterion } from '@/lib/types'
import { cn } from '@/lib/utils'

interface DesignSectionsProps {
  data: ProjectData
  onUpdate: (path: string, value: unknown) => void
  section: string
}

export function DesignSections({ data, onUpdate, section }: DesignSectionsProps) {
  switch (section) {
    case 'concepts':
      return <ConceptsSection data={data} onUpdate={onUpdate} />
    case 'evaluation':
      return <EvaluationSection data={data} onUpdate={onUpdate} />
    case 'solution':
      return <SolutionSection data={data} onUpdate={onUpdate} />
    case 'canvas':
      return <CanvasSection data={data} onUpdate={onUpdate} />
    default:
      return null
  }
}

// Concepts Section
function ConceptsSection({ data, onUpdate }: { data: ProjectData; onUpdate: (path: string, value: unknown) => void }) {
  const conceptos = data.d.conceptos || []
  const fns = data.c.fns || []
  const morfo = data.d.morfo || []

  const addConcept = () => {
    const newConcept: Concept = {
      nombre: `Concepto ${conceptos.length + 1}`,
      sels: {}
    }
    onUpdate('conceptos', [...conceptos, newConcept])
  }

  const deleteConcept = (index: number) => {
    const newConceptos = conceptos.filter((_, i) => i !== index)
    onUpdate('conceptos', newConceptos)
  }

  const updateConceptName = (index: number, nombre: string) => {
    const newConceptos = [...conceptos]
    newConceptos[index] = { ...newConceptos[index], nombre }
    onUpdate('conceptos', newConceptos)
  }

  const updateConceptSelection = (conceptIndex: number, fnIndex: number, altName: string) => {
    const newConceptos = [...conceptos]
    newConceptos[conceptIndex] = {
      ...newConceptos[conceptIndex],
      sels: { ...newConceptos[conceptIndex].sels, [fnIndex]: altName }
    }
    onUpdate('conceptos', newConceptos)
  }

  return (
    <SectionCard
      title="Generación de Conceptos de Solución"
      description="Cada concepto combina una alternativa por función. Las opciones vienen del Análisis Morfológico."
      icon={<Lightbulb className="h-5 w-5" />}
    >
      <div className="mb-4 flex gap-2">
        <Button onClick={addConcept} className="gap-2">
          <Plus className="h-4 w-4" />
          Nuevo Concepto
        </Button>
      </div>

      {fns.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-8 text-center">
          <p className="text-sm text-muted-foreground">
            Define funciones en Caja Transparente primero
          </p>
        </div>
      ) : conceptos.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-8 text-center">
          <p className="text-sm text-muted-foreground">
            No hay conceptos. Crea el primero con el botón de arriba.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Función
                </th>
                {conceptos.map((c, i) => (
                  <th key={i} className="min-w-[150px] px-3 py-2">
                    <div className="flex items-center gap-2">
                      <Input
                        value={c.nombre}
                        onChange={(e) => updateConceptName(i, e.target.value)}
                        className="h-7 text-xs font-medium"
                      />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 shrink-0 text-destructive"
                        onClick={() => deleteConcept(i)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {fns.map((fn, fnIndex) => {
                const fnMorfo = morfo[fnIndex] || { alts: [] }
                return (
                  <tr key={fnIndex} className="border-b border-border">
                    <td className="px-3 py-2 font-medium">
                      F{fnIndex + 1}: {fn.nombre || '(sin nombre)'}
                    </td>
                    {conceptos.map((c, cIndex) => (
                      <td key={cIndex} className="px-3 py-2">
                        <select
                          value={c.sels[fnIndex] || ''}
                          onChange={(e) => updateConceptSelection(cIndex, fnIndex, e.target.value)}
                          className="w-full rounded-md border border-border bg-input px-2 py-1.5 text-xs"
                        >
                          <option value="">Seleccionar...</option>
                          {fnMorfo.alts.map((alt, aIndex) => (
                            <option key={aIndex} value={alt.nombre}>
                              {alt.nombre || `Alt ${aIndex + 1}`}
                            </option>
                          ))}
                        </select>
                      </td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </SectionCard>
  )
}

// Evaluation Section
function EvaluationSection({ data, onUpdate }: { data: ProjectData; onUpdate: (path: string, value: unknown) => void }) {
  const evalData = data.d.eval || { criterios: [], puntos: {} }
  const conceptos = data.d.conceptos || []

  const addCriterion = () => {
    const newCrit: Criterion = { nombre: '', peso: 10 }
    const newCriterios = [...(evalData.criterios || []), newCrit]
    onUpdate('eval.criterios', newCriterios)
  }

  const deleteCriterion = (index: number) => {
    const newCriterios = evalData.criterios.filter((_, i) => i !== index)
    onUpdate('eval.criterios', newCriterios)
  }

  const updateCriterion = (index: number, key: keyof Criterion, value: unknown) => {
    const newCriterios = [...evalData.criterios]
    newCriterios[index] = { ...newCriterios[index], [key]: value }
    onUpdate('eval.criterios', newCriterios)
  }

  const updateScore = (critIndex: number, conceptIndex: number, score: number) => {
    const newPuntos = { ...evalData.puntos }
    if (!newPuntos[critIndex]) newPuntos[critIndex] = {}
    newPuntos[critIndex][conceptIndex] = score
    onUpdate('eval.puntos', newPuntos)
  }

  const calculateTotal = (conceptIndex: number) => {
    return evalData.criterios.reduce((total, crit, critIndex) => {
      const score = evalData.puntos[critIndex]?.[conceptIndex] || 0
      return total + (score * (crit.peso || 0)) / 100
    }, 0)
  }

  const totals = conceptos.map((_, i) => calculateTotal(i))
  const maxTotal = Math.max(...totals)

  return (
    <SectionCard
      title="Evaluación Ponderada de Conceptos"
      description="Asigna peso (%) a cada criterio RF/RNF y puntúa cada concepto del 1 al 5. El puntaje es automático."
      icon={<Scale className="h-5 w-5" />}
    >
      <div className="mb-4">
        <Button onClick={addCriterion} size="sm" className="gap-2">
          <Plus className="h-4 w-4" />
          Criterio
        </Button>
        <span className="ml-3 text-xs text-muted-foreground">
          Puntaje: 1=Deficiente 2=Regular 3=Aceptable 4=Bueno 5=Excelente
        </span>
      </div>

      {evalData.criterios.length === 0 ? (
        <div className="rounded-lg border border-dashed border-border p-8 text-center">
          <p className="text-sm text-muted-foreground">
            No hay criterios. Agrega criterios de evaluación.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-3 py-2 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Criterio
                </th>
                <th className="w-20 px-3 py-2 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Peso %
                </th>
                {conceptos.map((c, i) => (
                  <th key={i} className="w-24 px-3 py-2 text-center text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {c.nombre}
                  </th>
                ))}
                <th className="w-12 px-3 py-2"></th>
              </tr>
            </thead>
            <tbody>
              {evalData.criterios.map((crit, critIndex) => (
                <tr key={critIndex} className="border-b border-border">
                  <td className="px-3 py-2">
                    <Input
                      value={crit.nombre}
                      onChange={(e) => updateCriterion(critIndex, 'nombre', e.target.value)}
                      placeholder="Nombre del criterio"
                      className="text-sm"
                    />
                  </td>
                  <td className="px-3 py-2">
                    <Input
                      type="number"
                      min={0}
                      max={100}
                      value={crit.peso}
                      onChange={(e) => updateCriterion(critIndex, 'peso', Number(e.target.value))}
                      className="w-16 text-center text-sm"
                    />
                  </td>
                  {conceptos.map((_, cIndex) => (
                    <td key={cIndex} className="px-3 py-2">
                      <Input
                        type="number"
                        min={1}
                        max={5}
                        value={evalData.puntos[critIndex]?.[cIndex] || ''}
                        onChange={(e) => updateScore(critIndex, cIndex, Number(e.target.value))}
                        className="w-14 text-center text-sm"
                      />
                    </td>
                  ))}
                  <td className="px-3 py-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-destructive"
                      onClick={() => deleteCriterion(critIndex)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </td>
                </tr>
              ))}
              {/* Totals row */}
              <tr className="bg-accent/10 font-bold">
                <td className="px-3 py-3" colSpan={2}>
                  TOTAL PONDERADO
                </td>
                {conceptos.map((_, cIndex) => (
                  <td
                    key={cIndex}
                    className={cn(
                      'px-3 py-3 text-center',
                      totals[cIndex] === maxTotal && maxTotal > 0 && 'bg-accent/30 text-accent-foreground'
                    )}
                  >
                    {totals[cIndex].toFixed(2)}
                  </td>
                ))}
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </SectionCard>
  )
}

// Solution Section
function SolutionSection({ data, onUpdate }: { data: ProjectData; onUpdate: (path: string, value: unknown) => void }) {
  const conceptos = data.d.conceptos || []
  const evalData = data.d.eval || { criterios: [], puntos: {} }
  const fns = data.c.fns || []
  const morfo = data.d.morfo || []

  const calculateTotal = (conceptIndex: number) => {
    return evalData.criterios.reduce((total, crit, critIndex) => {
      const score = evalData.puntos[critIndex]?.[conceptIndex] || 0
      return total + (score * (crit.peso || 0)) / 100
    }, 0)
  }

  const totals = conceptos.map((_, i) => calculateTotal(i))
  const winnerIndex = totals.indexOf(Math.max(...totals))
  const winner = conceptos[winnerIndex]

  return (
    <SectionCard
      title="Concepto de Solución Seleccionado"
      description="Configuración final basada en la evaluación de conceptos"
      icon={<CheckCircle className="h-5 w-5" />}
    >
      {!winner ? (
        <div className="rounded-lg border border-dashed border-border p-8 text-center">
          <p className="text-sm text-muted-foreground">
            No hay conceptos evaluados. Completa la evaluación primero.
          </p>
        </div>
      ) : (
        <>
          <div className="mb-4 rounded-lg bg-accent/10 p-4">
            <div className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-accent" />
              <span className="font-semibold text-accent-foreground">
                Ganador: {winner.nombre} (Puntaje: {totals[winnerIndex].toFixed(2)})
              </span>
            </div>
          </div>

          <div className="space-y-2">
            {fns.map((fn, fnIndex) => {
              const selection = winner.sels[fnIndex] || morfo[fnIndex]?.sel || '—'
              const justification = morfo[fnIndex]?.just || ''

              return (
                <div
                  key={fnIndex}
                  className="flex flex-wrap items-center gap-4 rounded-lg border border-border bg-muted/30 p-3"
                >
                  <span className="min-w-[150px] text-sm font-medium">
                    F{fnIndex + 1}: {fn.nombre || '(sin nombre)'}
                  </span>
                  <span className="rounded-lg bg-primary/20 px-3 py-1 text-sm font-semibold text-primary">
                    {selection}
                  </span>
                  {justification && (
                    <span className="flex-1 text-xs text-muted-foreground">
                      {justification}
                    </span>
                  )}
                </div>
              )
            })}
          </div>

          <div className="mt-6">
            <FormField
              label="Criterio general de selección"
              value={data.d.sol.criterio}
              onChange={(v) => onUpdate('sol.criterio', v)}
              placeholder="Es la combinación que mejor satisface..."
              multiline
              rows={3}
            />
          </div>
        </>
      )}
    </SectionCard>
  )
}

// Canvas Section (Value Proposition Canvas)
function CanvasSection({ data, onUpdate }: { data: ProjectData; onUpdate: (path: string, value: unknown) => void }) {
  const lienzo = data.d.lienzo || {
    productos: [],
    aliviadores: [],
    generadores: [],
    trabajos: [],
    frustraciones: [],
    alegrias: [],
    fitScore: 0,
    fitNotes: ''
  }

  const addItem = (key: keyof typeof lienzo) => {
    if (Array.isArray(lienzo[key])) {
      onUpdate(`lienzo.${key}`, [...(lienzo[key] as string[]), ''])
    }
  }

  const removeItem = (key: keyof typeof lienzo, index: number) => {
    if (Array.isArray(lienzo[key])) {
      const newItems = (lienzo[key] as string[]).filter((_, i) => i !== index)
      onUpdate(`lienzo.${key}`, newItems)
    }
  }

  const updateItem = (key: keyof typeof lienzo, index: number, value: string) => {
    if (Array.isArray(lienzo[key])) {
      const newItems = [...(lienzo[key] as string[])]
      newItems[index] = value
      onUpdate(`lienzo.${key}`, newItems)
    }
  }

  const ListSection = ({ 
    title, 
    items, 
    itemKey, 
    color 
  }: { 
    title: string
    items: string[]
    itemKey: keyof typeof lienzo
    color: string 
  }) => (
    <div className={cn('min-h-[100px] rounded-lg p-3', color)}>
      <div className="mb-2 flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider">{title}</span>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => addItem(itemKey)}
          className="h-6 w-6 p-0"
        >
          <Plus className="h-3.5 w-3.5" />
        </Button>
      </div>
      <div className="space-y-2">
        {items.map((item, index) => (
          <div key={index} className="flex items-center gap-1.5">
            <Input
              value={item}
              onChange={(e) => updateItem(itemKey, index, e.target.value)}
              className="h-7 bg-background/80 text-xs"
              placeholder="Escribir..."
            />
            <button
              onClick={() => removeItem(itemKey, index)}
              className="shrink-0 text-muted-foreground hover:text-destructive"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  )

  const getFitBadge = (score: number) => {
    if (score >= 5) return { label: 'Encaje total', color: 'bg-accent text-accent-foreground' }
    if (score >= 4) return { label: 'Encaje alto', color: 'bg-primary text-primary-foreground' }
    if (score >= 3) return { label: 'Encaje parcial', color: 'bg-chart-3 text-white' }
    return { label: 'Sin encaje', color: 'bg-destructive text-destructive-foreground' }
  }

  const fitBadge = getFitBadge(lienzo.fitScore || 0)

  return (
    <div className="space-y-6">
      {/* Explanation */}
      <SectionCard
        title="¿Por qué el Lienzo de Propuesta de Valor al final del Diseño?"
        variant="warning"
      >
        <p className="text-sm leading-relaxed">
          Al llegar a este punto has completado el <strong>Análisis Morfológico</strong>, generado conceptos de solución y seleccionado la mejor alternativa tecnológica. Pero antes de pasar a construir, es esencial hacerse una pregunta crítica: <em>¿el diseño elegido realmente crea valor para el cliente?</em>
        </p>
        <p className="mt-2 text-sm leading-relaxed">
          El <strong>Lienzo de Propuesta de Valor</strong> actúa como puente de validación entre el Diseño y la Implementación. Si el lienzo revela una desconexión entre tu solución y las necesidades reales del cliente, aún estás a tiempo de ajustar el diseño <strong>sin incurrir en costos de retrabajo</strong>.
        </p>
      </SectionCard>

      {/* Canvas */}
      <SectionCard
        title="Lienzo de Propuesta de Valor"
        description="Llena los seis bloques del lienzo. El objetivo es lograr el encaje (fit): que cada aliviador responda a una frustración real del cliente, y cada generador a una alegría deseada."
        icon={<LayoutGrid className="h-5 w-5" />}
      >
        <div className="grid gap-0 overflow-hidden rounded-lg border-2 border-foreground md:grid-cols-2">
          {/* Value Map */}
          <div className="border-r border-foreground">
            <div className="bg-primary px-4 py-2 text-center text-xs font-bold uppercase tracking-wider text-primary-foreground">
              🗺️ Mapa de Valor (tu solución)
            </div>
            <div className="space-y-0 divide-y divide-border">
              <ListSection
                title="📦 Productos y Servicios"
                items={lienzo.productos || []}
                itemKey="productos"
                color="bg-background"
              />
              <ListSection
                title="💊 Aliviadores de Frustraciones"
                items={lienzo.aliviadores || []}
                itemKey="aliviadores"
                color="bg-primary/5"
              />
              <ListSection
                title="✨ Generadores de Alegrías"
                items={lienzo.generadores || []}
                itemKey="generadores"
                color="bg-primary/10"
              />
            </div>
          </div>

          {/* Customer Profile */}
          <div>
            <div className="bg-chart-3 px-4 py-2 text-center text-xs font-bold uppercase tracking-wider text-white">
              👤 Perfil del Cliente
            </div>
            <div className="space-y-0 divide-y divide-border">
              <ListSection
                title="🔧 Trabajos del Cliente (Jobs)"
                items={lienzo.trabajos || []}
                itemKey="trabajos"
                color="bg-background"
              />
              <ListSection
                title="😤 Frustraciones (Pains)"
                items={lienzo.frustraciones || []}
                itemKey="frustraciones"
                color="bg-chart-3/5"
              />
              <ListSection
                title="😊 Alegrías (Gains)"
                items={lienzo.alegrias || []}
                itemKey="alegrias"
                color="bg-chart-3/10"
              />
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Fit Validation */}
      <SectionCard
        title="Validación del Encaje (Product–Market Fit)"
        description="Verifica si el Mapa de Valor realmente responde al Perfil del Cliente."
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium">
              Puntuación de Encaje (1-5)
            </label>
            <div className="flex items-center gap-4">
              <Input
                type="number"
                min={1}
                max={5}
                value={lienzo.fitScore || ''}
                onChange={(e) => onUpdate('lienzo.fitScore', Number(e.target.value))}
                className="w-20 text-center text-lg font-bold"
              />
              {lienzo.fitScore > 0 && (
                <span className={cn('rounded-full px-3 py-1 text-sm font-semibold', fitBadge.color)}>
                  {fitBadge.label}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              1 = Sin encaje · 3 = Encaje parcial · 5 = Encaje total
            </p>
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium">
              Análisis del encaje
            </label>
            <Textarea
              value={lienzo.fitNotes || ''}
              onChange={(e) => onUpdate('lienzo.fitNotes', e.target.value)}
              placeholder="¿Qué elementos coinciden y qué ajustes necesita el diseño antes de implementar?"
              rows={4}
              className="text-sm"
            />
          </div>
        </div>
      </SectionCard>
    </div>
  )
}
