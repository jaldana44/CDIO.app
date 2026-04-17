export type Phase = 'conceive' | 'design' | 'implement' | 'operate'

export interface ProjectData {
  project: {
    title: string
  }
  c: ConceivePhase
  d: DesignPhase
  i: ImplementPhase
  o: OperatePhase
}

export interface ConceivePhase {
  prob: {
    cliente: string
    contexto: string
    necesidad: string
    objSistema: string
    presente: string
    deseado: string
    central: string
    ef: string[]
    ca: string[]
    declaracion: string
  }
  obj: {
    general: string
    especificos: Objective[]
  }
  stakeholders: Stakeholder[]
  cn: {
    funcion: string
    descripcion: string
    entradas: string[]
    salidas: string[]
  }
  fns: InternalFunction[]
  ctConns: Connection[]
  rf: FunctionalRequirement[]
  rnf: NonFunctionalRequirement[]
}

export interface Objective {
  desc: string
  meta: string
  recursos: string
  actividades: string
  productos: string
}

export interface Stakeholder {
  nombre: string
  rol: string
  i1: number
  i2: number
  i3: number
  i4: number
  i5: number
  p1: number
  p2: number
  p3: number
  p4: number
  p5: number
  obs: string
}

export interface InternalFunction {
  nombre: string
  rfAsociado: string
  desc: string
}

export interface Connection {
  from: string
  label: string
  to: string
}

export interface FunctionalRequirement {
  codigo: string
  funcion: string
  desc: string
  entrada: string
  salida: string
  entorno: string
  diseno: string
}

export interface NonFunctionalRequirement {
  codigo: string
  funcion: string
  desc: string
  categoria: string
  esp: string
}

export interface DesignPhase {
  morfo: MorphologicalAnalysis[]
  conceptos: Concept[]
  eval: Evaluation
  sol: {
    criterio: string
  }
  lienzo: ValueProposition
}

export interface MorphologicalAnalysis {
  alts: Alternative[]
  sel: string
  just: string
}

export interface Alternative {
  nombre: string
  tipo: string
  comp: string
  eOK: string
  sOK: string
  nOK: string
  cRF: string
  cRNF: string
  res: string
  obs: string
}

export interface Concept {
  nombre: string
  sels: Record<number, string>
}

export interface Evaluation {
  criterios: Criterion[]
  puntos: Record<number, Record<number, number>>
}

export interface Criterion {
  nombre: string
  peso: number
}

export interface ValueProposition {
  productos: string[]
  aliviadores: string[]
  generadores: string[]
  trabajos: string[]
  frustraciones: string[]
  alegrias: string[]
  fitScore: number
  fitNotes: string
}

export interface ImplementPhase {
  mahd: {
    userStories: UserStory[]
    productAttributes: ProductAttribute[]
    ipacPlan: IPACIteration[]
    backlog: BacklogTask[]
  }
  tareas: ImplementationTask[]
}

export interface UserStory {
  codigo: string
  rol: string
  necesidad: string
  beneficio: string
  criterios: string
  rfRef: string
}

export interface ProductAttribute {
  codigo: string
  subsistema: string
  desc: string
  prioridad: string
  fnRef: string
}

export interface IPACIteration {
  num: number
  semanas: string
  integracion: string
  prototipo: string
  alineacion: string
  validacion: string
  entregable: string
}

export interface BacklogTask {
  tarea: string
  subsistema: string
  disciplina: string
  prioridad: string
  ipac: string
  estado: string
}

export interface ImplementationTask {
  desc: string
  resp: string
  fi: string
  ff: string
  estado: string
}

export interface OperatePhase {
  manual: string
  metricas: Metric[]
  mu: UserManual
  mt: TechnicalManual
  precio: Pricing
}

export interface Metric {
  rnf: string
  nombre: string
  obj: string
  med: string
  cumple: string
}

export interface UserManual {
  nombre: string
  version: string
  fabricante: string
  intro: string
  componentes: Component[]
  requisitos: string
  instalacion: string
  uso: string
  consejos: string
  problemas: Problem[]
  contacto: string
}

export interface Component {
  nombre: string
  desc: string
  sim: string
}

export interface Problem {
  sintoma: string
  causa: string
  solucion: string
}

export interface TechnicalManual {
  alcance: string
  arquitectura: string
  specs: Specification[]
  instalAvanz: string
  calibracion: string
  mantenimiento: string
  anexos: string
}

export interface Specification {
  param: string
  valor: string
  unidad: string
  notas: string
}

export interface Pricing {
  unidades: number
  materiales: Material[]
  manoObra: Labor[]
  indirectos: IndirectCost[]
  margen: number
  iva: number
  precioRef: number
  notasMercado: string
  costosFixos: number
  notasPrecio: string
}

export interface Material {
  item: string
  cant: number
  costoU: number
}

export interface Labor {
  tarea: string
  horas: number
  costoH: number
}

export interface IndirectCost {
  concepto: string
  valor: number
}

export const INITIAL_PROJECT_DATA: ProjectData = {
  project: { title: '' },
  c: {
    prob: {
      cliente: '',
      contexto: '',
      necesidad: '',
      objSistema: '',
      presente: '',
      deseado: '',
      central: '',
      ef: [],
      ca: [],
      declaracion: ''
    },
    obj: { general: '', especificos: [] },
    stakeholders: [],
    cn: { funcion: '', descripcion: '', entradas: [], salidas: [] },
    fns: [],
    ctConns: [],
    rf: [],
    rnf: []
  },
  d: {
    morfo: [],
    conceptos: [],
    eval: { criterios: [], puntos: {} },
    sol: { criterio: '' },
    lienzo: {
      productos: [],
      aliviadores: [],
      generadores: [],
      trabajos: [],
      frustraciones: [],
      alegrias: [],
      fitScore: 0,
      fitNotes: ''
    }
  },
  i: {
    mahd: {
      userStories: [],
      productAttributes: [],
      ipacPlan: [],
      backlog: []
    },
    tareas: []
  },
  o: {
    manual: '',
    metricas: [],
    mu: {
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
    },
    mt: {
      alcance: '',
      arquitectura: '',
      specs: [],
      instalAvanz: '',
      calibracion: '',
      mantenimiento: '',
      anexos: ''
    },
    precio: {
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
  }
}

export const SECTIONS = {
  conceive: [
    { id: 'problem', label: 'Definición del Problema', icon: 'Target' },
    { id: 'objectives', label: 'Objetivos y Metas', icon: 'Goal' },
    { id: 'stakeholders', label: 'Interesados', icon: 'Users' },
    { id: 'blackbox', label: 'Caja Negra', icon: 'Box' },
    { id: 'whitebox', label: 'Caja Transparente', icon: 'Layers' },
    { id: 'requirements', label: 'Requerimientos', icon: 'ListChecks' },
    { id: 'morphological', label: 'Análisis Morfológico', icon: 'GitBranch' }
  ],
  design: [
    { id: 'concepts', label: 'Conceptos de Solución', icon: 'Lightbulb' },
    { id: 'evaluation', label: 'Evaluación', icon: 'Scale' },
    { id: 'solution', label: 'Solución Final', icon: 'CheckCircle' },
    { id: 'canvas', label: 'Lienzo de Valor', icon: 'LayoutGrid' }
  ],
  implement: [
    { id: 'mahd', label: 'Plan MAHD', icon: 'Kanban' },
    { id: 'tasks', label: 'Tareas', icon: 'ClipboardList' }
  ],
  operate: [
    { id: 'manual', label: 'Manual de Operación', icon: 'BookOpen' },
    { id: 'metrics', label: 'Métricas', icon: 'BarChart3' },
    { id: 'user-manual', label: 'Manual de Usuario', icon: 'FileText' },
    { id: 'tech-manual', label: 'Manual Técnico', icon: 'Wrench' },
    { id: 'pricing', label: 'Precio de Venta', icon: 'DollarSign' }
  ]
}
