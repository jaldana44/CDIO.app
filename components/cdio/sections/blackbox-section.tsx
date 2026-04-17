'use client'

import { SectionCard } from '../section-card'
import { FormField } from '../form-field'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Box, Plus, X, ArrowRight } from 'lucide-react'
import type { ProjectData } from '@/lib/types'

interface BlackBoxSectionProps {
  data: ProjectData
  onUpdate: (path: string, value: unknown) => void
}

export function BlackBoxSection({ data, onUpdate }: BlackBoxSectionProps) {
  const cn = data.c.cn

  const addInput = () => {
    onUpdate('cn.entradas', [...(cn.entradas || []), ''])
  }

  const removeInput = (index: number) => {
    const newInputs = cn.entradas.filter((_, i) => i !== index)
    onUpdate('cn.entradas', newInputs)
  }

  const updateInput = (index: number, value: string) => {
    const newInputs = [...(cn.entradas || [])]
    newInputs[index] = value
    onUpdate('cn.entradas', newInputs)
  }

  const addOutput = () => {
    onUpdate('cn.salidas', [...(cn.salidas || []), ''])
  }

  const removeOutput = (index: number) => {
    const newOutputs = cn.salidas.filter((_, i) => i !== index)
    onUpdate('cn.salidas', newOutputs)
  }

  const updateOutput = (index: number, value: string) => {
    const newOutputs = [...(cn.salidas || [])]
    newOutputs[index] = value
    onUpdate('cn.salidas', newOutputs)
  }

  return (
    <div className="space-y-6">
      <SectionCard
        title="Caja Negra del Sistema"
        description='Define la función principal del sistema y sus entradas/salidas externas. La función se escribe con verbo en infinitivo + contexto.'
        icon={<Box className="h-5 w-5" />}
      >
        <div className="mb-4 rounded-lg border border-chart-3/30 bg-chart-3/5 p-3">
          <p className="text-sm">
            <strong className="text-chart-3">⚠ Regla de consistencia:</strong>{' '}
            Las entradas y salidas definidas aquí deben aparecer en la Caja Transparente. Esto garantiza trazabilidad del diseño.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <FormField
            label="Función Principal del Sistema"
            hint="(verbo infinitivo + contexto)"
            value={cn.funcion}
            onChange={(v) => onUpdate('cn.funcion', v)}
            placeholder="Ej: Detectar intrusión en una vivienda..."
          />
          <FormField
            label="Descripción del Sistema"
            value={cn.descripcion}
            onChange={(v) => onUpdate('cn.descripcion', v)}
            placeholder="Sistema de..."
          />
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {/* Inputs */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-sm font-semibold">📥 Entradas del sistema</h4>
              <Button
                size="sm"
                variant="outline"
                onClick={addInput}
                className="gap-1.5 text-xs"
              >
                <Plus className="h-3.5 w-3.5" />
                Agregar
              </Button>
            </div>
            <div className="space-y-2">
              {(cn.entradas || []).map((input, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 rounded-lg border border-border bg-input p-2"
                >
                  <Input
                    value={input}
                    onChange={(e) => updateInput(index, e.target.value)}
                    placeholder={`Entrada ${index + 1}`}
                    className="border-0 bg-transparent text-sm focus-visible:ring-0"
                  />
                  <button
                    onClick={() => removeInput(index)}
                    className="shrink-0 text-muted-foreground hover:text-destructive"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
              {(cn.entradas || []).length === 0 && (
                <p className="text-sm text-muted-foreground">
                  No hay entradas definidas
                </p>
              )}
            </div>
          </div>

          {/* Outputs */}
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h4 className="text-sm font-semibold">📤 Salidas del sistema</h4>
              <Button
                size="sm"
                variant="outline"
                onClick={addOutput}
                className="gap-1.5 text-xs"
              >
                <Plus className="h-3.5 w-3.5" />
                Agregar
              </Button>
            </div>
            <div className="space-y-2">
              {(cn.salidas || []).map((output, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 rounded-lg border border-border bg-input p-2"
                >
                  <Input
                    value={output}
                    onChange={(e) => updateOutput(index, e.target.value)}
                    placeholder={`Salida ${index + 1}`}
                    className="border-0 bg-transparent text-sm focus-visible:ring-0"
                  />
                  <button
                    onClick={() => removeOutput(index)}
                    className="shrink-0 text-muted-foreground hover:text-destructive"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
              {(cn.salidas || []).length === 0 && (
                <p className="text-sm text-muted-foreground">
                  No hay salidas definidas
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Diagram */}
        {cn.funcion && (
          <div className="mt-6">
            <h4 className="mb-3 text-sm font-semibold">Diagrama – Caja Negra</h4>
            <div className="overflow-x-auto rounded-lg border border-border bg-card p-6">
              <div className="flex min-w-[400px] items-center justify-center gap-4">
                {/* Inputs column */}
                <div className="flex flex-col gap-2">
                  {(cn.entradas || []).map((input, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 rounded-lg bg-accent/20 px-3 py-2 text-sm"
                    >
                      <span>{input || `E${index + 1}`}</span>
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  ))}
                </div>

                {/* Black box */}
                <div className="rounded-xl border-2 border-foreground bg-secondary px-6 py-8 text-center">
                  <div className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
                    Sistema
                  </div>
                  <div className="mt-2 text-base font-semibold">{cn.funcion}</div>
                </div>

                {/* Outputs column */}
                <div className="flex flex-col gap-2">
                  {(cn.salidas || []).map((output, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 rounded-lg bg-primary/20 px-3 py-2 text-sm"
                    >
                      <ArrowRight className="h-4 w-4 text-muted-foreground" />
                      <span>{output || `S${index + 1}`}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </SectionCard>
    </div>
  )
}
