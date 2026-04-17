'use client'

import { SectionCard } from '../section-card'
import { FormField } from '../form-field'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus, X, ArrowDown, ArrowUp, Target } from 'lucide-react'
import type { ProjectData } from '@/lib/types'

interface ProblemSectionProps {
  data: ProjectData
  onUpdate: (path: string, value: unknown) => void
}

export function ProblemSection({ data, onUpdate }: ProblemSectionProps) {
  const prob = data.c.prob

  const addEffect = () => {
    onUpdate('prob.ef', [...(prob.ef || []), ''])
  }

  const removeEffect = (index: number) => {
    const newEffects = prob.ef.filter((_, i) => i !== index)
    onUpdate('prob.ef', newEffects)
  }

  const updateEffect = (index: number, value: string) => {
    const newEffects = [...(prob.ef || [])]
    newEffects[index] = value
    onUpdate('prob.ef', newEffects)
  }

  const addCause = () => {
    onUpdate('prob.ca', [...(prob.ca || []), ''])
  }

  const removeCause = (index: number) => {
    const newCauses = prob.ca.filter((_, i) => i !== index)
    onUpdate('prob.ca', newCauses)
  }

  const updateCause = (index: number, value: string) => {
    const newCauses = [...(prob.ca || [])]
    newCauses[index] = value
    onUpdate('prob.ca', newCauses)
  }

  return (
    <div className="space-y-6">
      {/* Necesidad Encontrada */}
      <SectionCard
        title="Necesidad Encontrada"
        description="Describe la necesidad del cliente o del contexto que origina el proyecto. Es el punto de partida del proceso de diseño."
        icon={<Target className="h-5 w-5" />}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <div className="space-y-4">
            <FormField
              label="Cliente / Beneficiario"
              value={prob.cliente}
              onChange={(v) => onUpdate('prob.cliente', v)}
              placeholder="¿Quién tiene la necesidad?"
            />
            <FormField
              label="Contexto / Sector"
              value={prob.contexto}
              onChange={(v) => onUpdate('prob.contexto', v)}
              placeholder="Sector industrial, educativo, agropecuario..."
            />
          </div>
          <FormField
            label="Necesidad Identificada"
            value={prob.necesidad}
            onChange={(v) => onUpdate('prob.necesidad', v)}
            placeholder="¿Qué necesita el cliente? ¿Qué problema no tiene solución aún?"
            multiline
            rows={4}
          />
        </div>
        <div className="mt-4">
          <FormField
            label="Objetivo del Sistema"
            hint="(propósito general del diseño)"
            value={prob.objSistema}
            onChange={(v) => onUpdate('prob.objSistema', v)}
            placeholder="Diseñar un sistema que permita..."
            multiline
            rows={2}
          />
        </div>
      </SectionCard>

      {/* Definición del Problema */}
      <SectionCard
        title="Definición del Problema"
        description="Analiza la situación usando la técnica: Estado Presente → Estado Deseado → Árbol del Problema → Declaración"
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <FormField
            label="Estado Presente"
            hint="(síntomas, causas, impacto actual)"
            value={prob.presente}
            onChange={(v) => onUpdate('prob.presente', v)}
            placeholder="Actualmente el sistema/proceso presenta..."
            multiline
            rows={4}
          />
          <FormField
            label="Estado Deseado"
            hint="(cómo funcionaría sin el problema)"
            value={prob.deseado}
            onChange={(v) => onUpdate('prob.deseado', v)}
            placeholder="El objetivo es lograr que..."
            multiline
            rows={4}
          />
        </div>
      </SectionCard>

      {/* Árbol del Problema */}
      <SectionCard
        title="Árbol del Problema"
        description="Identifica los efectos (consecuencias), el problema central y las causas raíz"
      >
        <div className="space-y-4">
          {/* Efectos */}
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ArrowUp className="h-4 w-4 text-destructive" />
                <span className="text-sm font-semibold uppercase tracking-wider text-destructive">
                  Efectos / Consecuencias
                </span>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={addEffect}
                className="gap-1.5 text-xs"
              >
                <Plus className="h-3.5 w-3.5" />
                Agregar
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {(prob.ef || []).map((effect, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2"
                >
                  <Input
                    value={effect}
                    onChange={(e) => updateEffect(index, e.target.value)}
                    placeholder={`Efecto ${index + 1}`}
                    className="h-7 min-w-[150px] border-0 bg-transparent p-0 text-sm focus-visible:ring-0"
                  />
                  <button
                    onClick={() => removeEffect(index)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
              {(prob.ef || []).length === 0 && (
                <p className="text-sm text-muted-foreground">
                  Haz clic en &quot;Agregar&quot; para añadir efectos
                </p>
              )}
            </div>
          </div>

          {/* Arrows */}
          <div className="flex justify-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground">
              ↕
            </div>
          </div>

          {/* Problema Central */}
          <div className="rounded-lg border border-primary/30 bg-primary/5 p-4">
            <div className="mb-3 flex items-center gap-2">
              <Target className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">
                Problema Central
              </span>
            </div>
            <Input
              value={prob.central}
              onChange={(e) => onUpdate('prob.central', e.target.value)}
              placeholder="El problema central es..."
              className="border-primary/30 bg-card font-medium"
            />
          </div>

          {/* Arrows */}
          <div className="flex justify-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground">
              ↕
            </div>
          </div>

          {/* Causas */}
          <div className="rounded-lg border border-accent/30 bg-accent/5 p-4">
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ArrowDown className="h-4 w-4 text-accent-foreground" />
                <span className="text-sm font-semibold uppercase tracking-wider text-accent-foreground">
                  Causas Raíz
                </span>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={addCause}
                className="gap-1.5 text-xs"
              >
                <Plus className="h-3.5 w-3.5" />
                Agregar
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {(prob.ca || []).map((cause, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2"
                >
                  <Input
                    value={cause}
                    onChange={(e) => updateCause(index, e.target.value)}
                    placeholder={`Causa ${index + 1}`}
                    className="h-7 min-w-[150px] border-0 bg-transparent p-0 text-sm focus-visible:ring-0"
                  />
                  <button
                    onClick={() => removeCause(index)}
                    className="text-muted-foreground hover:text-destructive"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
              {(prob.ca || []).length === 0 && (
                <p className="text-sm text-muted-foreground">
                  Haz clic en &quot;Agregar&quot; para añadir causas
                </p>
              )}
            </div>
          </div>
        </div>
      </SectionCard>

      {/* Declaración del Problema */}
      <SectionCard
        title="Declaración del Problema"
        description='Redacta el problema en forma negativa, específica y verificable. Usa el formato: "La falta de X en Y resulta en Z, lo que impacta negativamente en W."'
      >
        <FormField
          label="Declaración formal"
          value={prob.declaracion}
          onChange={(v) => onUpdate('prob.declaracion', v)}
          placeholder='"La ausencia de... en... resulta en..., lo que impacta negativamente en..."'
          multiline
          rows={3}
        />
      </SectionCard>
    </div>
  )
}
