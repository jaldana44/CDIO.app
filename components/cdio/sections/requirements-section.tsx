'use client'

import { SectionCard } from '../section-card'
import { DataTable } from '../data-table'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ListChecks } from 'lucide-react'
import type { ProjectData, FunctionalRequirement, NonFunctionalRequirement } from '@/lib/types'

interface RequirementsSectionProps {
  data: ProjectData
  onUpdate: (path: string, value: unknown) => void
}

const RNF_CATEGORIES = [
  'Rendimiento',
  'Seguridad',
  'Usabilidad',
  'Confiabilidad',
  'Mantenibilidad',
  'Portabilidad',
  'Normativa',
  'Otro'
]

export function RequirementsSection({ data, onUpdate }: RequirementsSectionProps) {
  const rf = data.c.rf || []
  const rnf = data.c.rnf || []
  const fns = data.c.fns || []

  // Functional Requirements
  const addRF = () => {
    const codigo = `RF-${String(rf.length + 1).padStart(2, '0')}`
    const newRF: FunctionalRequirement = {
      codigo,
      funcion: '',
      desc: '',
      entrada: '',
      salida: '',
      entorno: '',
      diseno: ''
    }
    onUpdate('rf', [...rf, newRF])
  }

  const deleteRF = (index: number) => {
    const newRFs = rf.filter((_, i) => i !== index)
    onUpdate('rf', newRFs)
  }

  const updateRF = (index: number, key: keyof FunctionalRequirement, value: unknown) => {
    const newRFs = [...rf]
    newRFs[index] = { ...newRFs[index], [key]: value }
    onUpdate('rf', newRFs)
  }

  // Non-Functional Requirements
  const addRNF = () => {
    const codigo = `RNF-${String(rnf.length + 1).padStart(2, '0')}`
    const newRNF: NonFunctionalRequirement = {
      codigo,
      funcion: '',
      desc: '',
      categoria: '',
      esp: ''
    }
    onUpdate('rnf', [...rnf, newRNF])
  }

  const deleteRNF = (index: number) => {
    const newRNFs = rnf.filter((_, i) => i !== index)
    onUpdate('rnf', newRNFs)
  }

  const updateRNF = (index: number, key: keyof NonFunctionalRequirement, value: unknown) => {
    const newRNFs = [...rnf]
    newRNFs[index] = { ...newRNFs[index], [key]: value }
    onUpdate('rnf', newRNFs)
  }

  return (
    <div className="space-y-6">
      {/* Functional Requirements */}
      <SectionCard
        title="Requerimientos Funcionales (RF)"
        description="Cada RF describe qué debe hacer una función interna de la Caja Transparente, con sus restricciones técnicas"
        icon={<ListChecks className="h-5 w-5" />}
      >
        <DataTable
          data={rf}
          columns={[
            {
              key: 'codigo',
              header: 'Código',
              width: '80px',
              render: (item, _, onChange) => (
                <Input
                  value={item.codigo}
                  onChange={(e) => onChange('codigo', e.target.value)}
                  className="w-20 text-center text-xs font-mono"
                />
              )
            },
            {
              key: 'funcion',
              header: 'Función',
              width: '140px',
              render: (item, _, onChange) => (
                <Select
                  value={item.funcion}
                  onValueChange={(v) => onChange('funcion', v)}
                >
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue placeholder="Seleccionar..." />
                  </SelectTrigger>
                  <SelectContent>
                    {fns.map((fn, i) => (
                      <SelectItem key={i} value={fn.nombre || `F${i + 1}`}>
                        F{i + 1}: {fn.nombre || '(sin nombre)'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )
            },
            {
              key: 'desc',
              header: 'Descripción',
              render: (item, _, onChange) => (
                <Textarea
                  value={item.desc}
                  onChange={(e) => onChange('desc', e.target.value)}
                  placeholder="Descripción del requerimiento..."
                  rows={2}
                  className="min-h-[50px] text-xs"
                />
              )
            },
            {
              key: 'entrada',
              header: 'Restr. Entrada',
              render: (item, _, onChange) => (
                <Input
                  value={item.entrada}
                  onChange={(e) => onChange('entrada', e.target.value)}
                  placeholder="Restricción..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'salida',
              header: 'Restr. Salida',
              render: (item, _, onChange) => (
                <Input
                  value={item.salida}
                  onChange={(e) => onChange('salida', e.target.value)}
                  placeholder="Restricción..."
                  className="text-xs"
                />
              )
            }
          ]}
          onAdd={addRF}
          onDelete={deleteRF}
          onChange={updateRF}
          addLabel="Agregar RF"
          emptyMessage="No hay requerimientos funcionales. Agrega el primero."
        />
      </SectionCard>

      {/* Non-Functional Requirements */}
      <SectionCard
        title="Requerimientos No Funcionales (RNF)"
        description="Condiciones de calidad, rendimiento, seguridad, usabilidad y normativa del sistema"
      >
        <DataTable
          data={rnf}
          columns={[
            {
              key: 'codigo',
              header: 'Código',
              width: '80px',
              render: (item, _, onChange) => (
                <Input
                  value={item.codigo}
                  onChange={(e) => onChange('codigo', e.target.value)}
                  className="w-20 text-center text-xs font-mono"
                />
              )
            },
            {
              key: 'funcion',
              header: 'Función',
              width: '140px',
              render: (item, _, onChange) => (
                <Select
                  value={item.funcion}
                  onValueChange={(v) => onChange('funcion', v)}
                >
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue placeholder="Seleccionar..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="global">Global</SelectItem>
                    {fns.map((fn, i) => (
                      <SelectItem key={i} value={fn.nombre || `F${i + 1}`}>
                        F{i + 1}: {fn.nombre || '(sin nombre)'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )
            },
            {
              key: 'desc',
              header: 'Descripción',
              render: (item, _, onChange) => (
                <Textarea
                  value={item.desc}
                  onChange={(e) => onChange('desc', e.target.value)}
                  placeholder="Descripción..."
                  rows={2}
                  className="min-h-[50px] text-xs"
                />
              )
            },
            {
              key: 'categoria',
              header: 'Categoría',
              width: '130px',
              render: (item, _, onChange) => (
                <Select
                  value={item.categoria}
                  onValueChange={(v) => onChange('categoria', v)}
                >
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue placeholder="Seleccionar..." />
                  </SelectTrigger>
                  <SelectContent>
                    {RNF_CATEGORIES.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )
            },
            {
              key: 'esp',
              header: 'Especificación',
              render: (item, _, onChange) => (
                <Input
                  value={item.esp}
                  onChange={(e) => onChange('esp', e.target.value)}
                  placeholder="Especificación técnica..."
                  className="text-xs"
                />
              )
            }
          ]}
          onAdd={addRNF}
          onDelete={deleteRNF}
          onChange={updateRNF}
          addLabel="Agregar RNF"
          emptyMessage="No hay requerimientos no funcionales. Agrega el primero."
        />
      </SectionCard>
    </div>
  )
}
