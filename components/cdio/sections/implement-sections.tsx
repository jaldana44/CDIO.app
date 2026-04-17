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
import { Kanban, ClipboardList, Link2, Hammer, Handshake, CheckSquare } from 'lucide-react'
import type { ProjectData, UserStory, ProductAttribute, IPACIteration, BacklogTask, ImplementationTask } from '@/lib/types'

interface ImplementSectionsProps {
  data: ProjectData
  onUpdate: (path: string, value: unknown) => void
  section: string
}

export function ImplementSections({ data, onUpdate, section }: ImplementSectionsProps) {
  switch (section) {
    case 'mahd':
      return <MAHDSection data={data} onUpdate={onUpdate} />
    case 'tasks':
      return <TasksSection data={data} onUpdate={onUpdate} />
    default:
      return null
  }
}

// MAHD Section
function MAHDSection({ data, onUpdate }: { data: ProjectData; onUpdate: (path: string, value: unknown) => void }) {
  const mahd = data.i.mahd || { userStories: [], productAttributes: [], ipacPlan: [], backlog: [] }
  const fns = data.c.fns || []

  // User Stories
  const addUserStory = () => {
    const codigo = `US-${String((mahd.userStories?.length || 0) + 1).padStart(2, '0')}`
    const newUS: UserStory = {
      codigo,
      rol: '',
      necesidad: '',
      beneficio: '',
      criterios: '',
      rfRef: ''
    }
    onUpdate('mahd.userStories', [...(mahd.userStories || []), newUS])
  }

  const deleteUserStory = (index: number) => {
    const newUS = mahd.userStories.filter((_, i) => i !== index)
    onUpdate('mahd.userStories', newUS)
  }

  const updateUserStory = (index: number, key: keyof UserStory, value: unknown) => {
    const newUS = [...mahd.userStories]
    newUS[index] = { ...newUS[index], [key]: value }
    onUpdate('mahd.userStories', newUS)
  }

  // Product Attributes
  const addProductAttribute = () => {
    const codigo = `PA-${String((mahd.productAttributes?.length || 0) + 1).padStart(2, '0')}`
    const newPA: ProductAttribute = {
      codigo,
      subsistema: '',
      desc: '',
      prioridad: 'Media',
      fnRef: ''
    }
    onUpdate('mahd.productAttributes', [...(mahd.productAttributes || []), newPA])
  }

  const deleteProductAttribute = (index: number) => {
    const newPA = mahd.productAttributes.filter((_, i) => i !== index)
    onUpdate('mahd.productAttributes', newPA)
  }

  const updateProductAttribute = (index: number, key: keyof ProductAttribute, value: unknown) => {
    const newPA = [...mahd.productAttributes]
    newPA[index] = { ...newPA[index], [key]: value }
    onUpdate('mahd.productAttributes', newPA)
  }

  // IPAC Plan
  const addIPACIteration = () => {
    const num = (mahd.ipacPlan?.length || 0) + 1
    const newIPAC: IPACIteration = {
      num,
      semanas: '',
      integracion: '',
      prototipo: '',
      alineacion: '',
      validacion: '',
      entregable: ''
    }
    onUpdate('mahd.ipacPlan', [...(mahd.ipacPlan || []), newIPAC])
  }

  const deleteIPACIteration = (index: number) => {
    const newIPAC = mahd.ipacPlan.filter((_, i) => i !== index)
    onUpdate('mahd.ipacPlan', newIPAC)
  }

  const updateIPACIteration = (index: number, key: keyof IPACIteration, value: unknown) => {
    const newIPAC = [...mahd.ipacPlan]
    newIPAC[index] = { ...newIPAC[index], [key]: value }
    onUpdate('mahd.ipacPlan', newIPAC)
  }

  // Backlog
  const addBacklogTask = () => {
    const newTask: BacklogTask = {
      tarea: '',
      subsistema: '',
      disciplina: '',
      prioridad: 'Media',
      ipac: '',
      estado: 'Pendiente'
    }
    onUpdate('mahd.backlog', [...(mahd.backlog || []), newTask])
  }

  const deleteBacklogTask = (index: number) => {
    const newBacklog = mahd.backlog.filter((_, i) => i !== index)
    onUpdate('mahd.backlog', newBacklog)
  }

  const updateBacklogTask = (index: number, key: keyof BacklogTask, value: unknown) => {
    const newBacklog = [...mahd.backlog]
    newBacklog[index] = { ...newBacklog[index], [key]: value }
    onUpdate('mahd.backlog', newBacklog)
  }

  return (
    <div className="space-y-6">
      {/* MAHD Introduction */}
      <SectionCard
        title="¿Por qué MAHD al inicio de la Implementación?"
        variant="highlight"
        icon={<Kanban className="h-5 w-5" />}
      >
        <p className="mb-4 text-sm leading-relaxed">
          La metodología <strong>MAHD (Modified Agile for Hardware Development)</strong> define el marco de gestión ágil con el que se ejecutará todo el desarrollo físico del proyecto. Este enfoque reduce el riesgo de retrabajo entre un <strong>25% y 50%</strong> frente al desarrollo secuencial.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: Link2, label: 'I — Integración', desc: 'Conectar funcionalidades entre subsistemas' },
            { icon: Hammer, label: 'P — Prototipo', desc: 'Reducir riesgo con prototipos físicos parciales' },
            { icon: Handshake, label: 'A — Alineación', desc: 'Confirmar con proveedores y fabricantes' },
            { icon: CheckSquare, label: 'C — Validación', desc: 'Validar con el cliente en cada iteración' }
          ].map((item, i) => (
            <div key={i} className="rounded-lg border border-accent/30 bg-background p-3 text-center">
              <item.icon className="mx-auto h-6 w-6 text-accent" />
              <div className="mt-2 text-xs font-bold text-accent-foreground">{item.label}</div>
              <div className="mt-1 text-xs text-muted-foreground">{item.desc}</div>
            </div>
          ))}
        </div>
      </SectionCard>

      {/* User Stories */}
      <SectionCard
        title="User Stories – Historias de Usuario"
        description='Traduce los Requerimientos Funcionales en historias centradas en el usuario. Formato: "Yo como [rol], quiero [acción], para [beneficio]".'
      >
        <DataTable
          data={mahd.userStories || []}
          columns={[
            {
              key: 'codigo',
              header: 'Código',
              width: '70px',
              render: (item, _, onChange) => (
                <Input
                  value={item.codigo}
                  onChange={(e) => onChange('codigo', e.target.value)}
                  className="w-16 text-center text-xs font-mono"
                />
              )
            },
            {
              key: 'rol',
              header: 'Rol / Persona',
              width: '120px',
              render: (item, _, onChange) => (
                <Input
                  value={item.rol}
                  onChange={(e) => onChange('rol', e.target.value)}
                  placeholder="Usuario..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'necesidad',
              header: 'Necesidad (quiero…)',
              render: (item, _, onChange) => (
                <Input
                  value={item.necesidad}
                  onChange={(e) => onChange('necesidad', e.target.value)}
                  placeholder="Poder hacer..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'beneficio',
              header: 'Beneficio (para…)',
              render: (item, _, onChange) => (
                <Input
                  value={item.beneficio}
                  onChange={(e) => onChange('beneficio', e.target.value)}
                  placeholder="Lograr..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'criterios',
              header: 'Criterios de Aceptación',
              render: (item, _, onChange) => (
                <Input
                  value={item.criterios}
                  onChange={(e) => onChange('criterios', e.target.value)}
                  placeholder="Criterios..."
                  className="text-xs"
                />
              )
            }
          ]}
          onAdd={addUserStory}
          onDelete={deleteUserStory}
          onChange={updateUserStory}
          addLabel="Agregar User Story"
          emptyMessage="No hay user stories. Agrega la primera."
        />
      </SectionCard>

      {/* Product Attributes */}
      <SectionCard
        title="Product Attributes – Subsistemas del Producto"
        description="Identifica los subsistemas clave que componen el producto. Cada atributo corresponde a un componente o módulo que se desarrollará."
      >
        <DataTable
          data={mahd.productAttributes || []}
          columns={[
            {
              key: 'codigo',
              header: 'Código',
              width: '70px',
              render: (item, _, onChange) => (
                <Input
                  value={item.codigo}
                  onChange={(e) => onChange('codigo', e.target.value)}
                  className="w-16 text-center text-xs font-mono"
                />
              )
            },
            {
              key: 'subsistema',
              header: 'Subsistema',
              render: (item, _, onChange) => (
                <Input
                  value={item.subsistema}
                  onChange={(e) => onChange('subsistema', e.target.value)}
                  placeholder="Nombre del subsistema..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'desc',
              header: 'Descripción',
              render: (item, _, onChange) => (
                <Input
                  value={item.desc}
                  onChange={(e) => onChange('desc', e.target.value)}
                  placeholder="Descripción..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'prioridad',
              header: 'Prioridad',
              width: '100px',
              render: (item, _, onChange) => (
                <Select value={item.prioridad} onValueChange={(v) => onChange('prioridad', v)}>
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Alta">Alta</SelectItem>
                    <SelectItem value="Media">Media</SelectItem>
                    <SelectItem value="Baja">Baja</SelectItem>
                  </SelectContent>
                </Select>
              )
            },
            {
              key: 'fnRef',
              header: 'Función CT',
              width: '130px',
              render: (item, _, onChange) => (
                <Select value={item.fnRef} onValueChange={(v) => onChange('fnRef', v)}>
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue placeholder="Seleccionar..." />
                  </SelectTrigger>
                  <SelectContent>
                    {fns.map((fn, i) => (
                      <SelectItem key={i} value={`F${i + 1}`}>
                        F{i + 1}: {fn.nombre || '(sin nombre)'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )
            }
          ]}
          onAdd={addProductAttribute}
          onDelete={deleteProductAttribute}
          onChange={updateProductAttribute}
          addLabel="Agregar Subsistema"
          emptyMessage="No hay subsistemas definidos."
        />
      </SectionCard>

      {/* IPAC Plan */}
      <SectionCard
        title="Plan de Iteraciones IPAC"
        description="Define los ciclos de desarrollo ágil. Cada iteración (2-4 semanas) incluye Integración, Prototipado, Alineación y validación con el Cliente."
      >
        <DataTable
          data={mahd.ipacPlan || []}
          columns={[
            {
              key: 'num',
              header: 'Iter.',
              width: '60px',
              render: (item) => (
                <span className="text-xs font-bold">IPAC-{item.num}</span>
              )
            },
            {
              key: 'semanas',
              header: 'Semanas',
              width: '90px',
              render: (item, _, onChange) => (
                <Input
                  value={item.semanas}
                  onChange={(e) => onChange('semanas', e.target.value)}
                  placeholder="1-2"
                  className="text-center text-xs"
                />
              )
            },
            {
              key: 'integracion',
              header: '🔗 Integración (I)',
              render: (item, _, onChange) => (
                <Input
                  value={item.integracion}
                  onChange={(e) => onChange('integracion', e.target.value)}
                  placeholder="Qué se integrará..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'prototipo',
              header: '🔨 Prototipo (P)',
              render: (item, _, onChange) => (
                <Input
                  value={item.prototipo}
                  onChange={(e) => onChange('prototipo', e.target.value)}
                  placeholder="Qué se prototipará..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'validacion',
              header: '✅ Validación (C)',
              render: (item, _, onChange) => (
                <Input
                  value={item.validacion}
                  onChange={(e) => onChange('validacion', e.target.value)}
                  placeholder="Qué se validará..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'entregable',
              header: 'Entregable',
              render: (item, _, onChange) => (
                <Input
                  value={item.entregable}
                  onChange={(e) => onChange('entregable', e.target.value)}
                  placeholder="Entregable clave..."
                  className="text-xs"
                />
              )
            }
          ]}
          onAdd={addIPACIteration}
          onDelete={deleteIPACIteration}
          onChange={updateIPACIteration}
          addLabel="Agregar Iteración IPAC"
          emptyMessage="No hay iteraciones IPAC definidas."
        />
      </SectionCard>

      {/* Task Backlog */}
      <SectionCard
        title="Task Backlog"
        description="Lista priorizada de todas las tareas del proyecto organizada por subsistema y disciplina."
      >
        <DataTable
          data={mahd.backlog || []}
          columns={[
            {
              key: 'tarea',
              header: 'Tarea',
              render: (item, _, onChange) => (
                <Input
                  value={item.tarea}
                  onChange={(e) => onChange('tarea', e.target.value)}
                  placeholder="Descripción de la tarea..."
                  className="text-xs"
                />
              )
            },
            {
              key: 'subsistema',
              header: 'Subsistema',
              width: '120px',
              render: (item, _, onChange) => (
                <Select value={item.subsistema} onValueChange={(v) => onChange('subsistema', v)}>
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue placeholder="PA..." />
                  </SelectTrigger>
                  <SelectContent>
                    {(mahd.productAttributes || []).map((pa, i) => (
                      <SelectItem key={i} value={pa.codigo}>
                        {pa.codigo}: {pa.subsistema || '(sin nombre)'}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )
            },
            {
              key: 'disciplina',
              header: 'Disciplina',
              width: '110px',
              render: (item, _, onChange) => (
                <Select value={item.disciplina} onValueChange={(v) => onChange('disciplina', v)}>
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue placeholder="Seleccionar..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Mecánica">Mecánica</SelectItem>
                    <SelectItem value="Electrónica">Electrónica</SelectItem>
                    <SelectItem value="Software">Software</SelectItem>
                    <SelectItem value="Diseño">Diseño</SelectItem>
                    <SelectItem value="Otro">Otro</SelectItem>
                  </SelectContent>
                </Select>
              )
            },
            {
              key: 'prioridad',
              header: 'Prioridad',
              width: '90px',
              render: (item, _, onChange) => (
                <Select value={item.prioridad} onValueChange={(v) => onChange('prioridad', v)}>
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Alta">Alta</SelectItem>
                    <SelectItem value="Media">Media</SelectItem>
                    <SelectItem value="Baja">Baja</SelectItem>
                  </SelectContent>
                </Select>
              )
            },
            {
              key: 'estado',
              header: 'Estado',
              width: '110px',
              render: (item, _, onChange) => (
                <Select value={item.estado} onValueChange={(v) => onChange('estado', v)}>
                  <SelectTrigger className="h-8 text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Pendiente">Pendiente</SelectItem>
                    <SelectItem value="En progreso">En progreso</SelectItem>
                    <SelectItem value="Completado">Completado</SelectItem>
                    <SelectItem value="Bloqueado">Bloqueado</SelectItem>
                  </SelectContent>
                </Select>
              )
            }
          ]}
          onAdd={addBacklogTask}
          onDelete={deleteBacklogTask}
          onChange={updateBacklogTask}
          addLabel="Agregar Tarea"
          emptyMessage="No hay tareas en el backlog."
        />
      </SectionCard>
    </div>
  )
}

// Tasks Section
function TasksSection({ data, onUpdate }: { data: ProjectData; onUpdate: (path: string, value: unknown) => void }) {
  const tareas = data.i.tareas || []

  const addTask = () => {
    const newTask: ImplementationTask = {
      desc: '',
      resp: '',
      fi: '',
      ff: '',
      estado: 'Pendiente'
    }
    onUpdate('tareas', [...tareas, newTask])
  }

  const deleteTask = (index: number) => {
    const newTareas = tareas.filter((_, i) => i !== index)
    onUpdate('tareas', newTareas)
  }

  const updateTask = (index: number, key: keyof ImplementationTask, value: unknown) => {
    const newTareas = [...tareas]
    newTareas[index] = { ...newTareas[index], [key]: value }
    onUpdate('tareas', newTareas)
  }

  return (
    <SectionCard
      title="Plan de Implementación"
      description="Organiza las actividades de construcción del sistema"
      icon={<ClipboardList className="h-5 w-5" />}
    >
      <DataTable
        data={tareas}
        columns={[
          {
            key: 'desc',
            header: 'Tarea / Actividad',
            render: (item, _, onChange) => (
              <Textarea
                value={item.desc}
                onChange={(e) => onChange('desc', e.target.value)}
                placeholder="Descripción de la tarea..."
                rows={2}
                className="min-h-[50px] text-xs"
              />
            )
          },
          {
            key: 'resp',
            header: 'Responsable',
            width: '130px',
            render: (item, _, onChange) => (
              <Input
                value={item.resp}
                onChange={(e) => onChange('resp', e.target.value)}
                placeholder="Nombre..."
                className="text-xs"
              />
            )
          },
          {
            key: 'fi',
            header: 'Inicio',
            width: '120px',
            render: (item, _, onChange) => (
              <Input
                type="date"
                value={item.fi}
                onChange={(e) => onChange('fi', e.target.value)}
                className="text-xs"
              />
            )
          },
          {
            key: 'ff',
            header: 'Fin',
            width: '120px',
            render: (item, _, onChange) => (
              <Input
                type="date"
                value={item.ff}
                onChange={(e) => onChange('ff', e.target.value)}
                className="text-xs"
              />
            )
          },
          {
            key: 'estado',
            header: 'Estado',
            width: '120px',
            render: (item, _, onChange) => (
              <Select value={item.estado} onValueChange={(v) => onChange('estado', v)}>
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Pendiente">Pendiente</SelectItem>
                  <SelectItem value="En progreso">En progreso</SelectItem>
                  <SelectItem value="Completado">Completado</SelectItem>
                  <SelectItem value="Retrasado">Retrasado</SelectItem>
                </SelectContent>
              </Select>
            )
          }
        ]}
        onAdd={addTask}
        onDelete={deleteTask}
        onChange={updateTask}
        addLabel="Agregar Tarea"
        emptyMessage="No hay tareas de implementación. Agrega la primera."
      />
    </SectionCard>
  )
}
