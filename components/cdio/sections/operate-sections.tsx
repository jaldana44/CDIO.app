'use client'

import { SectionCard } from '../section-card'
import { FormField } from '../form-field'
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
import { BookOpen, BarChart3, FileText, Wrench, DollarSign } from 'lucide-react'
import type { ProjectData, Metric, Component, Problem, Specification, Material, Labor, IndirectCost } from '@/lib/types'

interface OperateSectionsProps {
  data: ProjectData
  onUpdate: (path: string, value: unknown) => void
  section: string
}

export function OperateSections({ data, onUpdate, section }: OperateSectionsProps) {
  switch (section) {
    case 'manual':
      return <ManualSection data={data} onUpdate={onUpdate} />
    case 'metrics':
      return <MetricsSection data={data} onUpdate={onUpdate} />
    case 'user-manual':
      return <UserManualSection data={data} onUpdate={onUpdate} />
    case 'tech-manual':
      return <TechManualSection data={data} onUpdate={onUpdate} />
    case 'pricing':
      return <PricingSection data={data} onUpdate={onUpdate} />
    default:
      return null
  }
}

// Manual de Operación
function ManualSection({ data, onUpdate }: { data: ProjectData; onUpdate: (path: string, value: unknown) => void }) {
  return (
    <SectionCard
      title="Manual de Operación"
      description="Instrucciones generales para la operación del sistema"
      icon={<BookOpen className="h-5 w-5" />}
    >
      <FormField
        label="Instrucciones de operación"
        value={data.o.manual}
        onChange={(v) => onUpdate('manual', v)}
        placeholder="Describe cómo opera el sistema, condiciones de uso, procedimientos estándar..."
        multiline
        rows={10}
      />
    </SectionCard>
  )
}

// Métricas
function MetricsSection({ data, onUpdate }: { data: ProjectData; onUpdate: (path: string, value: unknown) => void }) {
  const metricas = data.o.metricas || []
  const rnf = data.c.rnf || []

  const addMetric = () => {
    const newMetric: Metric = {
      rnf: '',
      nombre: '',
      obj: '',
      med: '',
      cumple: ''
    }
    onUpdate('metricas', [...metricas, newMetric])
  }

  const deleteMetric = (index: number) => {
    const newMetricas = metricas.filter((_, i) => i !== index)
    onUpdate('metricas', newMetricas)
  }

  const updateMetric = (index: number, key: keyof Metric, value: unknown) => {
    const newMetricas = [...metricas]
    newMetricas[index] = { ...newMetricas[index], [key]: value }
    onUpdate('metricas', newMetricas)
  }

  return (
    <SectionCard
      title="Métricas de Desempeño"
      description="Mide el cumplimiento de los RNF definidos en la fase de Concepción"
      icon={<BarChart3 className="h-5 w-5" />}
    >
      <DataTable
        data={metricas}
        columns={[
          {
            key: 'rnf',
            header: 'RNF Ref.',
            width: '120px',
            render: (item, _, onChange) => (
              <Select value={item.rnf} onValueChange={(v) => onChange('rnf', v)}>
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue placeholder="Seleccionar..." />
                </SelectTrigger>
                <SelectContent>
                  {rnf.map((r, i) => (
                    <SelectItem key={i} value={r.codigo}>
                      {r.codigo}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )
          },
          {
            key: 'nombre',
            header: 'Métrica',
            render: (item, _, onChange) => (
              <Input
                value={item.nombre}
                onChange={(e) => onChange('nombre', e.target.value)}
                placeholder="Nombre de la métrica..."
                className="text-xs"
              />
            )
          },
          {
            key: 'obj',
            header: 'Objetivo',
            render: (item, _, onChange) => (
              <Input
                value={item.obj}
                onChange={(e) => onChange('obj', e.target.value)}
                placeholder="Valor esperado..."
                className="text-xs"
              />
            )
          },
          {
            key: 'med',
            header: 'Medido',
            render: (item, _, onChange) => (
              <Input
                value={item.med}
                onChange={(e) => onChange('med', e.target.value)}
                placeholder="Valor real..."
                className="text-xs"
              />
            )
          },
          {
            key: 'cumple',
            header: 'Cumple',
            width: '100px',
            render: (item, _, onChange) => (
              <Select value={item.cumple} onValueChange={(v) => onChange('cumple', v)}>
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue placeholder="..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Sí">✅ Sí</SelectItem>
                  <SelectItem value="Parcial">⚠️ Parcial</SelectItem>
                  <SelectItem value="No">❌ No</SelectItem>
                </SelectContent>
              </Select>
            )
          }
        ]}
        onAdd={addMetric}
        onDelete={deleteMetric}
        onChange={updateMetric}
        addLabel="Agregar Métrica"
        emptyMessage="No hay métricas de desempeño. Agrega la primera."
      />
    </SectionCard>
  )
}

// Manual de Usuario
function UserManualSection({ data, onUpdate }: { data: ProjectData; onUpdate: (path: string, value: unknown) => void }) {
  const mu = data.o.mu || {
    nombre: '',
    version: '',
    fabricante: '',
    intro: '',
    componentes: [],
    requisitos: '',
    instalacion: '',
    uso: '',
    consejos: '',
    problemas: [],
    contacto: ''
  }

  const addComponent = () => {
    const newComp: Component = { nombre: '', desc: '', sim: '' }
    onUpdate('mu.componentes', [...(mu.componentes || []), newComp])
  }

  const deleteComponent = (index: number) => {
    const newComps = mu.componentes.filter((_, i) => i !== index)
    onUpdate('mu.componentes', newComps)
  }

  const updateComponent = (index: number, key: keyof Component, value: string) => {
    const newComps = [...mu.componentes]
    newComps[index] = { ...newComps[index], [key]: value }
    onUpdate('mu.componentes', newComps)
  }

  const addProblem = () => {
    const newProb: Problem = { sintoma: '', causa: '', solucion: '' }
    onUpdate('mu.problemas', [...(mu.problemas || []), newProb])
  }

  const deleteProblem = (index: number) => {
    const newProbs = mu.problemas.filter((_, i) => i !== index)
    onUpdate('mu.problemas', newProbs)
  }

  const updateProblem = (index: number, key: keyof Problem, value: string) => {
    const newProbs = [...mu.problemas]
    newProbs[index] = { ...newProbs[index], [key]: value }
    onUpdate('mu.problemas', newProbs)
  }

  return (
    <div className="space-y-6">
      <SectionCard
        title="Manual de Usuario"
        description="Guía para el usuario final con lenguaje accesible y ejemplos prácticos"
        icon={<FileText className="h-5 w-5" />}
      >
        <div className="grid gap-4 md:grid-cols-3">
          <FormField
            label="Nombre del Producto"
            value={mu.nombre}
            onChange={(v) => onUpdate('mu.nombre', v)}
            placeholder="Nombre comercial..."
          />
          <FormField
            label="Versión"
            value={mu.version}
            onChange={(v) => onUpdate('mu.version', v)}
            placeholder="1.0"
          />
          <FormField
            label="Fabricante"
            value={mu.fabricante}
            onChange={(v) => onUpdate('mu.fabricante', v)}
            placeholder="Nombre del fabricante..."
          />
        </div>

        <div className="mt-4">
          <FormField
            label="Introducción"
            value={mu.intro}
            onChange={(v) => onUpdate('mu.intro', v)}
            placeholder="Bienvenida al usuario, descripción general del producto..."
            multiline
            rows={3}
          />
        </div>
      </SectionCard>

      <SectionCard title="Componentes del Sistema">
        <DataTable
          data={mu.componentes || []}
          columns={[
            {
              key: 'nombre',
              header: 'Componente',
              render: (item, _, onChange) => (
                <Input
                  value={item.nombre}
                  onChange={(e) => onChange('nombre', e.target.value)}
                  placeholder="Nombre..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'desc',
              header: '¿Qué hace?',
              render: (item, _, onChange) => (
                <Input
                  value={item.desc}
                  onChange={(e) => onChange('desc', e.target.value)}
                  placeholder="Función..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'sim',
              header: 'Comparación Cotidiana',
              render: (item, _, onChange) => (
                <Input
                  value={item.sim}
                  onChange={(e) => onChange('sim', e.target.value)}
                  placeholder="Es como..."
                  className="text-xs"
                />
              )
            }
          ]}
          onAdd={addComponent}
          onDelete={deleteComponent}
          onChange={updateComponent}
          addLabel="Agregar Componente"
          emptyMessage="No hay componentes. Agrega el primero."
        />
      </SectionCard>

      <SectionCard title="Instrucciones de Uso">
        <div className="grid gap-4 lg:grid-cols-2">
          <FormField
            label="Requisitos Previos"
            value={mu.requisitos}
            onChange={(v) => onUpdate('mu.requisitos', v)}
            placeholder="Qué necesita el usuario antes de comenzar..."
            multiline
            rows={3}
          />
          <FormField
            label="Instalación"
            value={mu.instalacion}
            onChange={(v) => onUpdate('mu.instalacion', v)}
            placeholder="Pasos de instalación..."
            multiline
            rows={3}
          />
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <FormField
            label="Uso Paso a Paso"
            value={mu.uso}
            onChange={(v) => onUpdate('mu.uso', v)}
            placeholder="1. Encender el dispositivo... 2. Esperar..."
            multiline
            rows={4}
          />
          <FormField
            label="Consejos y Seguridad"
            value={mu.consejos}
            onChange={(v) => onUpdate('mu.consejos', v)}
            placeholder="Recomendaciones de uso seguro..."
            multiline
            rows={4}
          />
        </div>
      </SectionCard>

      <SectionCard title="Solución de Problemas">
        <DataTable
          data={mu.problemas || []}
          columns={[
            {
              key: 'sintoma',
              header: 'Síntoma',
              render: (item, _, onChange) => (
                <Input
                  value={item.sintoma}
                  onChange={(e) => onChange('sintoma', e.target.value)}
                  placeholder="El dispositivo no enciende..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'causa',
              header: 'Posible Causa',
              render: (item, _, onChange) => (
                <Input
                  value={item.causa}
                  onChange={(e) => onChange('causa', e.target.value)}
                  placeholder="Batería descargada..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'solucion',
              header: 'Solución',
              render: (item, _, onChange) => (
                <Input
                  value={item.solucion}
                  onChange={(e) => onChange('solucion', e.target.value)}
                  placeholder="Cargar durante 2 horas..."
                  className="text-xs"
                />
              )
            }
          ]}
          onAdd={addProblem}
          onDelete={deleteProblem}
          onChange={updateProblem}
          addLabel="Agregar Problema"
          emptyMessage="No hay problemas frecuentes documentados."
        />
      </SectionCard>

      <SectionCard title="Contacto y Soporte">
        <FormField
          label="Información de Contacto"
          value={mu.contacto}
          onChange={(v) => onUpdate('mu.contacto', v)}
          placeholder="Email, teléfono, sitio web de soporte..."
          multiline
          rows={2}
        />
      </SectionCard>
    </div>
  )
}

// Manual Técnico
function TechManualSection({ data, onUpdate }: { data: ProjectData; onUpdate: (path: string, value: unknown) => void }) {
  const mt = data.o.mt || {
    alcance: '',
    arquitectura: '',
    specs: [],
    instalAvanz: '',
    calibracion: '',
    mantenimiento: '',
    anexos: ''
  }

  const addSpec = () => {
    const newSpec: Specification = { param: '', valor: '', unidad: '', notas: '' }
    onUpdate('mt.specs', [...(mt.specs || []), newSpec])
  }

  const deleteSpec = (index: number) => {
    const newSpecs = mt.specs.filter((_, i) => i !== index)
    onUpdate('mt.specs', newSpecs)
  }

  const updateSpec = (index: number, key: keyof Specification, value: string) => {
    const newSpecs = [...mt.specs]
    newSpecs[index] = { ...newSpecs[index], [key]: value }
    onUpdate('mt.specs', newSpecs)
  }

  return (
    <div className="space-y-6">
      <SectionCard
        title="Manual Técnico"
        description="Documentación técnica detallada para personal especializado"
        icon={<Wrench className="h-5 w-5" />}
      >
        <div className="grid gap-4 lg:grid-cols-2">
          <FormField
            label="Alcance Técnico"
            value={mt.alcance}
            onChange={(v) => onUpdate('mt.alcance', v)}
            placeholder="Qué cubre este manual técnico..."
            multiline
            rows={3}
          />
          <FormField
            label="Arquitectura del Sistema"
            value={mt.arquitectura}
            onChange={(v) => onUpdate('mt.arquitectura', v)}
            placeholder="Descripción de la arquitectura general..."
            multiline
            rows={3}
          />
        </div>
      </SectionCard>

      <SectionCard title="Especificaciones Técnicas">
        <DataTable
          data={mt.specs || []}
          columns={[
            {
              key: 'param',
              header: 'Parámetro',
              render: (item, _, onChange) => (
                <Input
                  value={item.param}
                  onChange={(e) => onChange('param', e.target.value)}
                  placeholder="Voltaje, corriente..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'valor',
              header: 'Valor',
              render: (item, _, onChange) => (
                <Input
                  value={item.valor}
                  onChange={(e) => onChange('valor', e.target.value)}
                  placeholder="5, 10-15..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'unidad',
              header: 'Unidad',
              width: '80px',
              render: (item, _, onChange) => (
                <Input
                  value={item.unidad}
                  onChange={(e) => onChange('unidad', e.target.value)}
                  placeholder="V, mA..."
                  className="text-center text-xs"
                />
              )
            },
            {
              key: 'notas',
              header: 'Notas',
              render: (item, _, onChange) => (
                <Input
                  value={item.notas}
                  onChange={(e) => onChange('notas', e.target.value)}
                  placeholder="Condiciones, tolerancias..."
                  className="text-xs"
                />
              )
            }
          ]}
          onAdd={addSpec}
          onDelete={deleteSpec}
          onChange={updateSpec}
          addLabel="Agregar Especificación"
          emptyMessage="No hay especificaciones técnicas."
        />
      </SectionCard>

      <SectionCard title="Procedimientos Técnicos">
        <div className="grid gap-4 lg:grid-cols-2">
          <FormField
            label="Instalación Avanzada"
            value={mt.instalAvanz}
            onChange={(v) => onUpdate('mt.instalAvanz', v)}
            placeholder="Procedimiento de instalación técnica..."
            multiline
            rows={4}
          />
          <FormField
            label="Calibración y Pruebas"
            value={mt.calibracion}
            onChange={(v) => onUpdate('mt.calibracion', v)}
            placeholder="Procedimientos de calibración..."
            multiline
            rows={4}
          />
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
          <FormField
            label="Plan de Mantenimiento"
            value={mt.mantenimiento}
            onChange={(v) => onUpdate('mt.mantenimiento', v)}
            placeholder="Mantenimiento preventivo y correctivo..."
            multiline
            rows={4}
          />
          <FormField
            label="Anexos Técnicos"
            value={mt.anexos}
            onChange={(v) => onUpdate('mt.anexos', v)}
            placeholder="Referencias a diagramas, APIs, datasheets..."
            multiline
            rows={4}
          />
        </div>
      </SectionCard>
    </div>
  )
}

// Precio de Venta
function PricingSection({ data, onUpdate }: { data: ProjectData; onUpdate: (path: string, value: unknown) => void }) {
  const precio = data.o.precio || {
    unidades: 1,
    materiales: [],
    manoObra: [],
    indirectos: [],
    margen: 20,
    iva: 0,
    precioRef: 0,
    notasMercado: '',
    costosFixos: 0,
    notasPrecio: ''
  }

  const fmt = (v: number) => '$' + v.toLocaleString('es-CO', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

  // Materials
  const addMaterial = () => {
    const newMat: Material = { item: '', cant: 1, costoU: 0 }
    onUpdate('precio.materiales', [...(precio.materiales || []), newMat])
  }

  const deleteMaterial = (index: number) => {
    const newMats = precio.materiales.filter((_, i) => i !== index)
    onUpdate('precio.materiales', newMats)
  }

  const updateMaterial = (index: number, key: keyof Material, value: unknown) => {
    const newMats = [...precio.materiales]
    newMats[index] = { ...newMats[index], [key]: value }
    onUpdate('precio.materiales', newMats)
  }

  // Labor
  const addLabor = () => {
    const newLab: Labor = { tarea: '', horas: 0, costoH: 0 }
    onUpdate('precio.manoObra', [...(precio.manoObra || []), newLab])
  }

  const deleteLabor = (index: number) => {
    const newLabs = precio.manoObra.filter((_, i) => i !== index)
    onUpdate('precio.manoObra', newLabs)
  }

  const updateLabor = (index: number, key: keyof Labor, value: unknown) => {
    const newLabs = [...precio.manoObra]
    newLabs[index] = { ...newLabs[index], [key]: value }
    onUpdate('precio.manoObra', newLabs)
  }

  // Indirect costs
  const addIndirect = () => {
    const newInd: IndirectCost = { concepto: '', valor: 0 }
    onUpdate('precio.indirectos', [...(precio.indirectos || []), newInd])
  }

  const deleteIndirect = (index: number) => {
    const newInds = precio.indirectos.filter((_, i) => i !== index)
    onUpdate('precio.indirectos', newInds)
  }

  const updateIndirect = (index: number, key: keyof IndirectCost, value: unknown) => {
    const newInds = [...precio.indirectos]
    newInds[index] = { ...newInds[index], [key]: value }
    onUpdate('precio.indirectos', newInds)
  }

  // Calculations
  const totalMateriales = (precio.materiales || []).reduce((t, m) => t + (m.cant || 0) * (m.costoU || 0), 0)
  const totalManoObra = (precio.manoObra || []).reduce((t, l) => t + (l.horas || 0) * (l.costoH || 0), 0)
  const totalIndirectos = (precio.indirectos || []).reduce((t, i) => t + (i.valor || 0), 0)
  const costoTotal = totalMateriales + totalManoObra + totalIndirectos
  const unidades = Math.max(1, precio.unidades || 1)
  const costoUnitario = costoTotal / unidades
  const ganancia = costoUnitario * (precio.margen || 0) / 100
  const subtotal = costoUnitario + ganancia
  const ivaAmount = subtotal * (precio.iva || 0) / 100
  const precioFinal = subtotal + ivaAmount

  return (
    <div className="space-y-6">
      <SectionCard
        title="Cálculo de Precio de Venta"
        description="Estructura de costos y precio de venta unitario"
        icon={<DollarSign className="h-5 w-5" />}
      >
        <div className="mb-4">
          <label className="mb-1 block text-sm font-medium">Unidades a producir (lote)</label>
          <Input
            type="number"
            min={1}
            value={precio.unidades}
            onChange={(e) => onUpdate('precio.unidades', Number(e.target.value))}
            className="w-32"
          />
        </div>
      </SectionCard>

      {/* Materials */}
      <SectionCard title="📦 Materiales">
        <DataTable
          data={precio.materiales || []}
          columns={[
            {
              key: 'item',
              header: 'Material',
              render: (item, _, onChange) => (
                <Input
                  value={item.item}
                  onChange={(e) => onChange('item', e.target.value)}
                  placeholder="Componente, material..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'cant',
              header: 'Cantidad',
              width: '90px',
              render: (item, _, onChange) => (
                <Input
                  type="number"
                  min={0}
                  step={0.01}
                  value={item.cant}
                  onChange={(e) => onChange('cant', Number(e.target.value))}
                  className="text-center text-xs"
                />
              )
            },
            {
              key: 'costoU',
              header: 'Costo Unitario',
              width: '120px',
              render: (item, _, onChange) => (
                <Input
                  type="number"
                  min={0}
                  step={0.01}
                  value={item.costoU}
                  onChange={(e) => onChange('costoU', Number(e.target.value))}
                  className="text-right text-xs"
                />
              )
            },
            {
              key: 'total',
              header: 'Total',
              width: '100px',
              render: (item) => (
                <span className="text-sm font-semibold">{fmt((item.cant || 0) * (item.costoU || 0))}</span>
              )
            }
          ]}
          onAdd={addMaterial}
          onDelete={deleteMaterial}
          onChange={updateMaterial}
          addLabel="Agregar Material"
          emptyMessage="No hay materiales. Agrega el primero."
        />
        <div className="mt-2 text-right text-sm font-semibold">
          Total Materiales: {fmt(totalMateriales)}
        </div>
      </SectionCard>

      {/* Labor */}
      <SectionCard title="👷 Mano de Obra">
        <DataTable
          data={precio.manoObra || []}
          columns={[
            {
              key: 'tarea',
              header: 'Tarea',
              render: (item, _, onChange) => (
                <Input
                  value={item.tarea}
                  onChange={(e) => onChange('tarea', e.target.value)}
                  placeholder="Actividad..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'horas',
              header: 'Horas',
              width: '90px',
              render: (item, _, onChange) => (
                <Input
                  type="number"
                  min={0}
                  step={0.5}
                  value={item.horas}
                  onChange={(e) => onChange('horas', Number(e.target.value))}
                  className="text-center text-xs"
                />
              )
            },
            {
              key: 'costoH',
              header: 'Costo/Hora',
              width: '120px',
              render: (item, _, onChange) => (
                <Input
                  type="number"
                  min={0}
                  step={0.01}
                  value={item.costoH}
                  onChange={(e) => onChange('costoH', Number(e.target.value))}
                  className="text-right text-xs"
                />
              )
            },
            {
              key: 'total',
              header: 'Total',
              width: '100px',
              render: (item) => (
                <span className="text-sm font-semibold">{fmt((item.horas || 0) * (item.costoH || 0))}</span>
              )
            }
          ]}
          onAdd={addLabor}
          onDelete={deleteLabor}
          onChange={updateLabor}
          addLabel="Agregar Tarea"
          emptyMessage="No hay costos de mano de obra."
        />
        <div className="mt-2 text-right text-sm font-semibold">
          Total Mano de Obra: {fmt(totalManoObra)}
        </div>
      </SectionCard>

      {/* Indirect Costs */}
      <SectionCard title="🏢 Costos Indirectos">
        <DataTable
          data={precio.indirectos || []}
          columns={[
            {
              key: 'concepto',
              header: 'Concepto',
              render: (item, _, onChange) => (
                <Input
                  value={item.concepto}
                  onChange={(e) => onChange('concepto', e.target.value)}
                  placeholder="Alquiler, servicios..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'valor',
              header: 'Valor',
              width: '130px',
              render: (item, _, onChange) => (
                <Input
                  type="number"
                  min={0}
                  step={0.01}
                  value={item.valor}
                  onChange={(e) => onChange('valor', Number(e.target.value))}
                  className="text-right text-xs"
                />
              )
            }
          ]}
          onAdd={addIndirect}
          onDelete={deleteIndirect}
          onChange={updateIndirect}
          addLabel="Agregar Costo"
          emptyMessage="No hay costos indirectos."
        />
        <div className="mt-2 text-right text-sm font-semibold">
          Total Indirectos: {fmt(totalIndirectos)}
        </div>
      </SectionCard>

      {/* Summary */}
      <SectionCard title="📊 Resumen de Precio">
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-3">
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium">Margen de Ganancia (%)</label>
              <Input
                type="number"
                min={0}
                max={100}
                value={precio.margen}
                onChange={(e) => onUpdate('precio.margen', Number(e.target.value))}
                className="w-20 text-center"
              />
            </div>
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium">IVA (%)</label>
              <Input
                type="number"
                min={0}
                max={100}
                value={precio.iva}
                onChange={(e) => onUpdate('precio.iva', Number(e.target.value))}
                className="w-20 text-center"
              />
            </div>
          </div>
          <div className="rounded-lg border border-border bg-muted/30 p-4">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span>Costo Total (lote {unidades} uds)</span>
                <span>{fmt(costoTotal)}</span>
              </div>
              <div className="flex justify-between text-primary">
                <span>Costo Unitario</span>
                <span>{fmt(costoUnitario)}</span>
              </div>
              <div className="flex justify-between text-accent-foreground">
                <span>Ganancia ({precio.margen}%)</span>
                <span>+{fmt(ganancia)}</span>
              </div>
              {(precio.iva || 0) > 0 && (
                <div className="flex justify-between text-chart-3">
                  <span>IVA ({precio.iva}%)</span>
                  <span>+{fmt(ivaAmount)}</span>
                </div>
              )}
              <div className="border-t border-border pt-2">
                <div className="flex justify-between rounded-lg bg-primary px-3 py-2 text-lg font-bold text-primary-foreground">
                  <span>💲 PRECIO DE VENTA</span>
                  <span>{fmt(precioFinal)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </SectionCard>
    </div>
  )
}
