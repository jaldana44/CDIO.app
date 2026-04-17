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
import { Layers } from 'lucide-react'
import type { ProjectData, InternalFunction, Connection } from '@/lib/types'

interface WhiteBoxSectionProps {
  data: ProjectData
  onUpdate: (path: string, value: unknown) => void
}

export function WhiteBoxSection({ data, onUpdate }: WhiteBoxSectionProps) {
  const fns = data.c.fns || []
  const ctConns = data.c.ctConns || []
  const cn = data.c.cn

  // Functions
  const addFunction = () => {
    const newFn: InternalFunction = {
      nombre: '',
      rfAsociado: '',
      desc: ''
    }
    onUpdate('fns', [...fns, newFn])
  }

  const deleteFunction = (index: number) => {
    const newFns = fns.filter((_, i) => i !== index)
    onUpdate('fns', newFns)
  }

  const updateFunction = (index: number, key: keyof InternalFunction, value: unknown) => {
    const newFns = [...fns]
    newFns[index] = { ...newFns[index], [key]: value }
    onUpdate('fns', newFns)
  }

  // Connections
  const addConnection = () => {
    const newConn: Connection = {
      from: '',
      label: '',
      to: ''
    }
    onUpdate('ctConns', [...ctConns, newConn])
  }

  const deleteConnection = (index: number) => {
    const newConns = ctConns.filter((_, i) => i !== index)
    onUpdate('ctConns', newConns)
  }

  const updateConnection = (index: number, key: keyof Connection, value: unknown) => {
    const newConns = [...ctConns]
    newConns[index] = { ...newConns[index], [key]: value }
    onUpdate('ctConns', newConns)
  }

  // Build connection options
  const connectionOptions = [
    ...(cn.entradas || []).map((e, i) => ({ value: `IN:${i}`, label: `📥 ${e || `Entrada ${i + 1}`}` })),
    ...fns.map((f, i) => ({ value: `FN:${i}`, label: `⚙️ F${i + 1}: ${f.nombre || '(sin nombre)'}` })),
    ...(cn.salidas || []).map((s, i) => ({ value: `OUT:${i}`, label: `📤 ${s || `Salida ${i + 1}`}` }))
  ]

  return (
    <div className="space-y-6">
      <SectionCard
        title="Caja Transparente del Sistema"
        description="Descompone la función principal en funciones internas. Las entradas/salidas externas son las mismas de la Caja Negra."
        icon={<Layers className="h-5 w-5" />}
      >
        <div className="mb-4 rounded-lg border border-chart-3/30 bg-chart-3/5 p-3">
          <p className="text-sm">
            <strong className="text-chart-3">⚠ Regla:</strong>{' '}
            Cada función interna se escribe con <strong>verbo en infinitivo + contexto</strong> (Ej: &quot;Amplificar señal de radio a niveles utilizables&quot;).
          </p>
        </div>

        <DataTable
          data={fns}
          columns={[
            {
              key: 'nombre',
              header: 'Función Interna (verbo infinitivo + contexto)',
              render: (item, _, onChange) => (
                <Input
                  value={item.nombre}
                  onChange={(e) => onChange('nombre', e.target.value)}
                  placeholder="Ej: Amplificar señal..."
                  className="text-sm"
                />
              )
            },
            {
              key: 'rfAsociado',
              header: 'RF Asociado',
              width: '100px',
              render: (item, _, onChange) => (
                <Input
                  value={item.rfAsociado}
                  onChange={(e) => onChange('rfAsociado', e.target.value)}
                  placeholder="RF-01"
                  className="text-center text-xs font-mono"
                />
              )
            },
            {
              key: 'desc',
              header: 'Descripción',
              render: (item, _, onChange) => (
                <Textarea
                  value={item.desc}
                  onChange={(e) => onChange('desc', e.target.value)}
                  placeholder="Descripción de la función..."
                  rows={2}
                  className="min-h-[50px] text-xs"
                />
              )
            }
          ]}
          onAdd={addFunction}
          onDelete={deleteFunction}
          onChange={updateFunction}
          addLabel="Agregar Función"
          emptyMessage="No hay funciones internas. Agrega la primera."
        />
      </SectionCard>

      {/* Connections */}
      <SectionCard
        title="Conexiones internas (flujos entre funciones)"
        description="Define cómo fluye la señal entre entradas externas, funciones internas y salidas. Desde → etiqueta del flujo → Hasta"
      >
        <DataTable
          data={ctConns}
          columns={[
            {
              key: 'from',
              header: 'Desde (From)',
              width: '200px',
              render: (item, _, onChange) => (
                <Select
                  value={item.from}
                  onValueChange={(v) => onChange('from', v)}
                >
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue placeholder="Seleccionar origen..." />
                  </SelectTrigger>
                  <SelectContent>
                    {connectionOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )
            },
            {
              key: 'label',
              header: 'Etiqueta del flujo / señal',
              render: (item, _, onChange) => (
                <Input
                  value={item.label}
                  onChange={(e) => onChange('label', e.target.value)}
                  placeholder="Tipo de señal o dato..."
                  className="text-sm"
                />
              )
            },
            {
              key: 'to',
              header: 'Hasta (To)',
              width: '200px',
              render: (item, _, onChange) => (
                <Select
                  value={item.to}
                  onValueChange={(v) => onChange('to', v)}
                >
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue placeholder="Seleccionar destino..." />
                  </SelectTrigger>
                  <SelectContent>
                    {connectionOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )
            }
          ]}
          onAdd={addConnection}
          onDelete={deleteConnection}
          onChange={updateConnection}
          addLabel="Agregar Conexión"
          emptyMessage="No hay conexiones definidas. Agrega la primera."
        />
      </SectionCard>

      {/* Simple diagram visualization */}
      {fns.length > 0 && (
        <SectionCard
          title="Diagrama – Caja Transparente"
          description="Vista simplificada del sistema con sus funciones internas"
        >
          <div className="overflow-x-auto rounded-lg border-2 border-foreground bg-card p-6">
            <div className="min-w-[500px]">
              {/* Header */}
              <div className="mb-4 rounded-t-lg bg-secondary px-4 py-2 text-center text-sm font-bold">
                {cn.funcion || 'Sistema'}
              </div>

              {/* Content */}
              <div className="flex gap-6">
                {/* Inputs */}
                <div className="flex flex-col justify-center gap-2">
                  {(cn.entradas || []).map((input, index) => (
                    <div
                      key={index}
                      className="rounded-lg bg-accent/20 px-3 py-2 text-xs"
                    >
                      📥 {input || `E${index + 1}`}
                    </div>
                  ))}
                </div>

                {/* Functions */}
                <div className="flex flex-1 flex-wrap justify-center gap-3">
                  {fns.map((fn, index) => (
                    <div
                      key={index}
                      className="rounded-lg border border-primary/50 bg-primary/10 px-4 py-3 text-center"
                    >
                      <div className="text-xs font-bold text-primary">F{index + 1}</div>
                      <div className="mt-1 text-xs">{fn.nombre || '(sin nombre)'}</div>
                    </div>
                  ))}
                </div>

                {/* Outputs */}
                <div className="flex flex-col justify-center gap-2">
                  {(cn.salidas || []).map((output, index) => (
                    <div
                      key={index}
                      className="rounded-lg bg-primary/20 px-3 py-2 text-xs"
                    >
                      📤 {output || `S${index + 1}`}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SectionCard>
      )}
    </div>
  )
}
