'use client'

import { SectionCard } from '../section-card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Users, Plus, Trash2 } from 'lucide-react'
import type { ProjectData, Stakeholder } from '@/lib/types'
import { cn } from '@/lib/utils'

interface StakeholdersSectionProps {
  data: ProjectData
  onUpdate: (path: string, value: unknown) => void
}

const INTEREST_LABELS = [
  'Beneficio esperado',
  'Afectación negativa',
  'Prioridad del proyecto',
  'Dependencia del resultado',
  'Motivación personal'
]

const POWER_LABELS = [
  'Autoridad formal',
  'Control de recursos',
  'Influencia técnica',
  'Red de contactos',
  'Capacidad de bloqueo'
]

function getQuadrant(avgInterest: number, avgPower: number) {
  if (avgPower >= 4 && avgInterest >= 4) return { label: 'Gestionar de cerca', color: 'bg-destructive text-destructive-foreground' }
  if (avgPower >= 4 && avgInterest < 4) return { label: 'Mantener satisfecho', color: 'bg-chart-3 text-chart-3-foreground' }
  if (avgPower < 4 && avgInterest >= 4) return { label: 'Mantener informado', color: 'bg-primary text-primary-foreground' }
  return { label: 'Monitorear', color: 'bg-muted text-muted-foreground' }
}

export function StakeholdersSection({ data, onUpdate }: StakeholdersSectionProps) {
  const stakeholders = data.c.stakeholders || []

  const addStakeholder = () => {
    const newStake: Stakeholder = {
      nombre: '',
      rol: '',
      i1: 3, i2: 3, i3: 3, i4: 3, i5: 3,
      p1: 3, p2: 3, p3: 3, p4: 3, p5: 3,
      obs: ''
    }
    onUpdate('stakeholders', [...stakeholders, newStake])
  }

  const deleteStakeholder = (index: number) => {
    const newStakes = stakeholders.filter((_, i) => i !== index)
    onUpdate('stakeholders', newStakes)
  }

  const updateStakeholder = (index: number, key: keyof Stakeholder, value: unknown) => {
    const newStakes = [...stakeholders]
    newStakes[index] = { ...newStakes[index], [key]: value }
    onUpdate('stakeholders', newStakes)
  }

  return (
    <div className="space-y-6">
      <SectionCard
        title="Análisis de Interesados – Matriz Interés-Poder"
        description="Identifica y clasifica a los interesados del proyecto según su interés y su poder de influencia."
        icon={<Users className="h-5 w-5" />}
      >
        <div className="mb-4 rounded-lg border border-primary/30 bg-primary/5 p-3">
          <p className="text-sm">
            <strong className="text-primary">Escala de puntuación:</strong>{' '}
            1 = Muy bajo · 2 = Bajo · 3 = Medio · 4 = Alto · 5 = Muy alto
          </p>
        </div>

        <div className="mb-4">
          <Button onClick={addStakeholder} className="gap-2">
            <Plus className="h-4 w-4" />
            Agregar Interesado
          </Button>
        </div>

        {stakeholders.length === 0 ? (
          <div className="rounded-lg border border-dashed border-border p-8 text-center">
            <p className="text-sm text-muted-foreground">
              Agrega los interesados del proyecto con el botón de arriba
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {stakeholders.map((stake, index) => {
              const avgInterest = Math.round(
                ([stake.i1, stake.i2, stake.i3, stake.i4, stake.i5].reduce((a, b) => a + (b || 0), 0)) / 5
              )
              const avgPower = Math.round(
                ([stake.p1, stake.p2, stake.p3, stake.p4, stake.p5].reduce((a, b) => a + (b || 0), 0)) / 5
              )
              const quadrant = getQuadrant(avgInterest, avgPower)

              return (
                <div
                  key={index}
                  className="overflow-hidden rounded-lg border border-border bg-card"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-border bg-muted/30 px-4 py-3">
                    <div className="flex flex-1 flex-wrap items-center gap-3">
                      <Input
                        value={stake.nombre}
                        onChange={(e) => updateStakeholder(index, 'nombre', e.target.value)}
                        placeholder="Nombre del interesado"
                        className="h-8 max-w-[200px] font-medium"
                      />
                      <Input
                        value={stake.rol}
                        onChange={(e) => updateStakeholder(index, 'rol', e.target.value)}
                        placeholder="Rol/Cargo"
                        className="h-8 max-w-[180px]"
                      />
                      <span className={cn('rounded-full px-3 py-1 text-xs font-semibold', quadrant.color)}>
                        {quadrant.label}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="shrink-0 text-destructive hover:bg-destructive/10"
                      onClick={() => deleteStakeholder(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>

                  {/* Scores */}
                  <div className="grid gap-4 p-4 md:grid-cols-2">
                    {/* Interest scores */}
                    <div>
                      <h5 className="mb-3 text-sm font-semibold text-primary">
                        Interés (Promedio: {avgInterest})
                      </h5>
                      <div className="space-y-2">
                        {INTEREST_LABELS.map((label, i) => {
                          const key = `i${i + 1}` as keyof Stakeholder
                          return (
                            <div key={key} className="flex items-center gap-2">
                              <span className="flex-1 text-xs text-muted-foreground">{label}</span>
                              <Input
                                type="number"
                                min={1}
                                max={5}
                                value={stake[key] as number}
                                onChange={(e) => updateStakeholder(index, key, Number(e.target.value))}
                                className="h-7 w-14 text-center text-sm font-medium"
                              />
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    {/* Power scores */}
                    <div>
                      <h5 className="mb-3 text-sm font-semibold text-accent-foreground">
                        Poder (Promedio: {avgPower})
                      </h5>
                      <div className="space-y-2">
                        {POWER_LABELS.map((label, i) => {
                          const key = `p${i + 1}` as keyof Stakeholder
                          return (
                            <div key={key} className="flex items-center gap-2">
                              <span className="flex-1 text-xs text-muted-foreground">{label}</span>
                              <Input
                                type="number"
                                min={1}
                                max={5}
                                value={stake[key] as number}
                                onChange={(e) => updateStakeholder(index, key, Number(e.target.value))}
                                className="h-7 w-14 text-center text-sm font-medium"
                              />
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Observations */}
                  <div className="border-t border-border bg-muted/20 px-4 py-3">
                    <Input
                      value={stake.obs}
                      onChange={(e) => updateStakeholder(index, 'obs', e.target.value)}
                      placeholder="Observaciones..."
                      className="bg-background text-sm"
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </SectionCard>

      {/* Matrix visualization */}
      {stakeholders.length > 0 && (
        <SectionCard
          title="Mapa de Posicionamiento – Matriz Interés-Poder"
          description="Posición de cada interesado según su puntuación promedio en los cuatro cuadrantes"
        >
          <div className="grid grid-cols-2 gap-1 rounded-lg border border-border p-2">
            {/* Top row labels */}
            <div className="col-span-2 grid grid-cols-2 gap-1 text-center text-xs font-semibold text-muted-foreground">
              <div>Bajo Poder</div>
              <div>Alto Poder</div>
            </div>
            
            {/* High Interest row */}
            <div className="min-h-[100px] rounded-lg bg-primary/10 p-3">
              <div className="mb-2 text-xs font-semibold text-primary">Mantener informado</div>
              <div className="flex flex-wrap gap-1">
                {stakeholders.map((stake, index) => {
                  const avgI = Math.round([stake.i1, stake.i2, stake.i3, stake.i4, stake.i5].reduce((a, b) => a + (b || 0), 0) / 5)
                  const avgP = Math.round([stake.p1, stake.p2, stake.p3, stake.p4, stake.p5].reduce((a, b) => a + (b || 0), 0) / 5)
                  if (avgI >= 4 && avgP < 4) {
                    return (
                      <span key={index} className="rounded-full bg-primary px-2 py-0.5 text-xs text-primary-foreground">
                        {stake.nombre || `#${index + 1}`}
                      </span>
                    )
                  }
                  return null
                })}
              </div>
            </div>
            <div className="min-h-[100px] rounded-lg bg-destructive/10 p-3">
              <div className="mb-2 text-xs font-semibold text-destructive">Gestionar de cerca</div>
              <div className="flex flex-wrap gap-1">
                {stakeholders.map((stake, index) => {
                  const avgI = Math.round([stake.i1, stake.i2, stake.i3, stake.i4, stake.i5].reduce((a, b) => a + (b || 0), 0) / 5)
                  const avgP = Math.round([stake.p1, stake.p2, stake.p3, stake.p4, stake.p5].reduce((a, b) => a + (b || 0), 0) / 5)
                  if (avgI >= 4 && avgP >= 4) {
                    return (
                      <span key={index} className="rounded-full bg-destructive px-2 py-0.5 text-xs text-destructive-foreground">
                        {stake.nombre || `#${index + 1}`}
                      </span>
                    )
                  }
                  return null
                })}
              </div>
            </div>
            
            {/* Low Interest row */}
            <div className="min-h-[100px] rounded-lg bg-muted/50 p-3">
              <div className="mb-2 text-xs font-semibold text-muted-foreground">Monitorear</div>
              <div className="flex flex-wrap gap-1">
                {stakeholders.map((stake, index) => {
                  const avgI = Math.round([stake.i1, stake.i2, stake.i3, stake.i4, stake.i5].reduce((a, b) => a + (b || 0), 0) / 5)
                  const avgP = Math.round([stake.p1, stake.p2, stake.p3, stake.p4, stake.p5].reduce((a, b) => a + (b || 0), 0) / 5)
                  if (avgI < 4 && avgP < 4) {
                    return (
                      <span key={index} className="rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground">
                        {stake.nombre || `#${index + 1}`}
                      </span>
                    )
                  }
                  return null
                })}
              </div>
            </div>
            <div className="min-h-[100px] rounded-lg bg-chart-3/10 p-3">
              <div className="mb-2 text-xs font-semibold text-chart-3">Mantener satisfecho</div>
              <div className="flex flex-wrap gap-1">
                {stakeholders.map((stake, index) => {
                  const avgI = Math.round([stake.i1, stake.i2, stake.i3, stake.i4, stake.i5].reduce((a, b) => a + (b || 0), 0) / 5)
                  const avgP = Math.round([stake.p1, stake.p2, stake.p3, stake.p4, stake.p5].reduce((a, b) => a + (b || 0), 0) / 5)
                  if (avgI < 4 && avgP >= 4) {
                    return (
                      <span key={index} className="rounded-full bg-chart-3 px-2 py-0.5 text-xs text-white">
                        {stake.nombre || `#${index + 1}`}
                      </span>
                    )
                  }
                  return null
                })}
              </div>
            </div>
            
            {/* Bottom row labels */}
            <div className="col-span-2 grid grid-cols-2 gap-1 text-center text-xs font-semibold text-muted-foreground">
              <div>↑ Alto Interés / ↓ Bajo Interés</div>
              <div></div>
            </div>
          </div>
        </SectionCard>
      )}
    </div>
  )
}
