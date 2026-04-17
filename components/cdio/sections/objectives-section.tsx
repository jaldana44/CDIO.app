'use client'

import { SectionCard } from '../section-card'
import { FormField } from '../form-field'
import { DataTable } from '../data-table'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Goal } from 'lucide-react'
import type { ProjectData, Objective } from '@/lib/types'

interface ObjectivesSectionProps {
  data: ProjectData
  onUpdate: (path: string, value: unknown) => void
}

export function ObjectivesSection({ data, onUpdate }: ObjectivesSectionProps) {
  const obj = data.c.obj

  const addObjective = () => {
    const newObj: Objective = {
      desc: '',
      meta: '',
      recursos: '',
      actividades: '',
      productos: ''
    }
    onUpdate('obj.especificos', [...(obj.especificos || []), newObj])
  }

  const deleteObjective = (index: number) => {
    const newObjs = obj.especificos.filter((_, i) => i !== index)
    onUpdate('obj.especificos', newObjs)
  }

  const updateObjective = (index: number, key: keyof Objective, value: unknown) => {
    const newObjs = [...(obj.especificos || [])]
    newObjs[index] = { ...newObjs[index], [key]: value }
    onUpdate('obj.especificos', newObjs)
  }

  return (
    <div className="space-y-6">
      <SectionCard
        title="Objetivos y Metas – Método S.M.A.R.T."
        description="Define el objetivo general y cada objetivo específico con sus recursos, actividades y productos a entregar"
        icon={<Goal className="h-5 w-5" />}
      >
        <FormField
          label="Objetivo General del Proyecto"
          value={obj.general}
          onChange={(v) => onUpdate('obj.general', v)}
          placeholder="Verbo infinitivo + qué + cómo + para qué..."
          multiline
          rows={3}
        />

        <div className="mt-6">
          <div className="mb-4">
            <h4 className="text-sm font-semibold">Objetivos Específicos</h4>
            <p className="text-xs text-muted-foreground">
              Cada objetivo: verbo en infinitivo + medible + alcanzable. Incluye recursos necesarios, actividades a ejecutar y productos.
            </p>
          </div>

          <DataTable
            data={obj.especificos || []}
            columns={[
              {
                key: 'desc',
                header: 'Objetivo',
                width: '25%',
                render: (item, _, onChange) => (
                  <Textarea
                    value={item.desc}
                    onChange={(e) => onChange('desc', e.target.value)}
                    placeholder="Describir objetivo..."
                    rows={2}
                    className="min-h-[60px] text-sm"
                  />
                )
              },
              {
                key: 'meta',
                header: 'Meta/Alcance',
                render: (item, _, onChange) => (
                  <Input
                    value={item.meta}
                    onChange={(e) => onChange('meta', e.target.value)}
                    placeholder="Meta medible..."
                    className="text-sm"
                  />
                )
              },
              {
                key: 'recursos',
                header: 'Recursos',
                render: (item, _, onChange) => (
                  <Input
                    value={item.recursos}
                    onChange={(e) => onChange('recursos', e.target.value)}
                    placeholder="Recursos necesarios..."
                    className="text-sm"
                  />
                )
              },
              {
                key: 'actividades',
                header: 'Actividades',
                render: (item, _, onChange) => (
                  <Input
                    value={item.actividades}
                    onChange={(e) => onChange('actividades', e.target.value)}
                    placeholder="Actividades..."
                    className="text-sm"
                  />
                )
              },
              {
                key: 'productos',
                header: 'Productos',
                render: (item, _, onChange) => (
                  <Input
                    value={item.productos}
                    onChange={(e) => onChange('productos', e.target.value)}
                    placeholder="Entregables..."
                    className="text-sm"
                  />
                )
              }
            ]}
            onAdd={addObjective}
            onDelete={deleteObjective}
            onChange={updateObjective}
            addLabel="Agregar Objetivo"
            emptyMessage="No hay objetivos específicos. Agrega el primero."
          />
        </div>
      </SectionCard>
    </div>
  )
}
