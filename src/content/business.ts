/**
 * Capa Negocio — actores, procesos y matriz RACI.
 */

export type Actor = {
  id: string;
  nombre: string;
  tipo: 'interno' | 'externo';
  rol: string;
  responsabilidades: string[];
  procesos: string[];
  aplicaciones: string[];
};

export const actores: Actor[] = [
  {
    id: 'AC-01',
    nombre: 'Cliente empresarial',
    tipo: 'externo',
    rol: 'PYME que contrata los servicios logísticos',
    responsabilidades: [
      'Solicitar el servicio con información completa de la mercancía',
      'Disponer la mercancía en el punto y la ventana acordados',
      'Consultar el estado del pedido y confirmar la recepción',
      'Reportar novedades dentro del plazo definido',
    ],
    procesos: ['PM-01', 'PM-02', 'PM-06'],
    aplicaciones: ['AP-01', 'AP-07'],
  },
  {
    id: 'AC-02',
    nombre: 'Administrador',
    tipo: 'interno',
    rol: 'Dirección general y gobierno de la operación',
    responsabilidades: [
      'Definir prioridades estratégicas y presupuesto',
      'Aprobar acuerdos con transportadoras y HUB',
      'Supervisar indicadores y decisiones de inversión',
      'Autorizar excepciones comerciales y de servicio',
    ],
    procesos: ['PE-01', 'PE-02', 'PE-03', 'PA-01', 'PA-02'],
    aplicaciones: ['AP-06', 'AP-07'],
  },
  {
    id: 'AC-03',
    nombre: 'Analista de operaciones',
    tipo: 'interno',
    rol: 'Coordinación del ciclo operativo de cada pedido',
    responsabilidades: [
      'Validar solicitudes y programar recolecciones',
      'Asignar transportadora, vehículo y ruta',
      'Monitorear el avance y gestionar novedades',
      'Consolidar información operativa para el cliente',
    ],
    procesos: ['PM-01', 'PM-02', 'PM-03', 'PM-04', 'PM-05', 'PM-06', 'PA-04'],
    aplicaciones: ['AP-02', 'AP-03', 'AP-04', 'AP-05', 'AP-07'],
  },
  {
    id: 'AC-04',
    nombre: 'Personal de bodega',
    tipo: 'externo',
    rol: 'Operación física en el HUB (personal del proveedor de almacenamiento)',
    responsabilidades: [
      'Recibir y verificar la mercancía contra el acta de recolección',
      'Registrar ubicación y movimientos en el HUB',
      'Alistar y empacar los pedidos según la orden',
      'Reportar diferencias, daños o faltantes',
    ],
    procesos: ['PM-03', 'PM-04', 'PM-05'],
    aplicaciones: ['AP-03'],
  },
  {
    id: 'AC-05',
    nombre: 'Proveedor de HUB',
    tipo: 'externo',
    rol: 'Operador del centro de almacenamiento alquilado',
    responsabilidades: [
      'Garantizar espacio, condiciones y seguridad del almacenamiento',
      'Custodiar la mercancía durante su permanencia',
      'Facilitar el acceso del personal y de las transportadoras',
      'Reportar capacidad disponible y novedades del sitio',
    ],
    procesos: ['PE-03', 'PM-03', 'PA-05'],
    aplicaciones: ['AP-03'],
  },
  {
    id: 'AC-06',
    nombre: 'Empresa transportadora',
    tipo: 'externo',
    rol: 'Proveedor del servicio de transporte',
    responsabilidades: [
      'Asignar vehículo y conductor según la orden de servicio',
      'Cumplir la ventana de recolección o entrega acordada',
      'Reportar el estado del despacho y las novedades en ruta',
      'Entregar la evidencia de la entrega',
    ],
    procesos: ['PE-03', 'PM-02', 'PM-06', 'PA-05'],
    aplicaciones: ['AP-04', 'AP-05'],
  },
  {
    id: 'AC-07',
    nombre: 'Conductor',
    tipo: 'externo',
    rol: 'Ejecutor del transporte en ruta',
    responsabilidades: [
      'Realizar la recolección o entrega asignada',
      'Registrar la evidencia de entrega en el momento',
      'Informar novedades de tránsito o de la mercancía',
      'Custodiar la mercancía durante el trayecto',
    ],
    procesos: ['PM-02', 'PM-06'],
    aplicaciones: ['AP-05'],
  },
  {
    id: 'AC-08',
    nombre: 'Personal de soporte',
    tipo: 'interno',
    rol: 'Soporte tecnológico y atención de segundo nivel',
    responsabilidades: [
      'Atender incidentes de las aplicaciones y del portal',
      'Administrar usuarios, roles y accesos',
      'Ejecutar respaldos y verificaciones de seguridad',
      'Capacitar a los usuarios en el uso de las herramientas',
    ],
    procesos: ['PA-03', 'PA-04'],
    aplicaciones: ['AP-07'],
  },
];

export type Raci = 'R' | 'A' | 'C' | 'I' | '';

export type Proceso = {
  id: string;
  nombre: string;
  tipo: 'estrategico' | 'principal' | 'apoyo';
  proposito: string;
  dueno: string;
  objetivoIds: string[];
  entradas: string[];
  salidas: string[];
  datos: Array<{ entidad: string; uso: 'C' | 'R' | 'U' | 'CR' | 'CU' | 'RU' | 'CRU' }>;
  aplicaciones: string[];
  indicadores: Array<{ nombre: string; meta: string }>;
  bpmn?: string;
  nota?: string;
};

export const procesos: Proceso[] = [
  /* ── Estratégicos ─────────────────────────────────────────── */
  {
    id: 'PE-01',
    nombre: 'Dirección estratégica y gobierno de arquitectura',
    tipo: 'estrategico',
    proposito:
      'Definir el rumbo de la organización, priorizar las iniciativas y gobernar la evolución de la arquitectura empresarial.',
    dueno: 'AC-02',
    objetivoIds: ['OE-02', 'OE-05'],
    entradas: ['Resultados de indicadores', 'Cambios del entorno y de la demanda', 'Presupuesto anual'],
    salidas: ['Plan estratégico', 'Portafolio de iniciativas priorizado', 'Decisiones de arquitectura'],
    datos: [{ entidad: 'EN-14', uso: 'R' }],
    aplicaciones: ['AP-06'],
    indicadores: [
      { nombre: 'Cumplimiento del plan estratégico', meta: '≥ 80 % de iniciativas en curso' },
      { nombre: 'Avance del roadmap', meta: '100 % de hitos de la fase vigente' },
    ],
  },
  {
    id: 'PE-02',
    nombre: 'Gestión comercial y desarrollo de PYMES',
    tipo: 'estrategico',
    proposito:
      'Captar y desarrollar clientes empresariales, formalizar la relación comercial y sostener la cartera activa.',
    dueno: 'AC-02',
    objetivoIds: ['OE-05', 'OE-04'],
    entradas: ['Base de clientes y prospectos', 'Tarifas y portafolio de servicios', 'Resultados de satisfacción'],
    salidas: ['Contratos y acuerdos de servicio', 'Solicitudes de servicio', 'Plan comercial'],
    datos: [
      { entidad: 'EN-01', uso: 'CRU' },
      { entidad: 'EN-03', uso: 'R' },
    ],
    aplicaciones: ['AP-01', 'AP-07'],
    indicadores: [
      { nombre: 'Nuevos clientes activos por mes', meta: '4 clientes' },
      { nombre: 'Retención de cartera', meta: '≥ 90 % anual' },
    ],
  },
  {
    id: 'PE-03',
    nombre: 'Gestión de alianzas con transportadoras y HUB',
    tipo: 'estrategico',
    proposito:
      'Definir y sostener la red de proveedores logísticos que sustituye la inversión en activos propios.',
    dueno: 'AC-02',
    objetivoIds: ['OE-01', 'OE-05'],
    entradas: ['Necesidades de capacidad por zona', 'Evaluación de desempeño de proveedores', 'Tarifas de mercado'],
    salidas: ['Acuerdos vigentes', 'Cupos y tarifas por proveedor', 'Plan de capacidad'],
    datos: [
      { entidad: 'EN-08', uso: 'CRU' },
      { entidad: 'EN-05', uso: 'R' },
      { entidad: 'EN-09', uso: 'R' },
    ],
    aplicaciones: ['AP-04'],
    indicadores: [
      { nombre: 'Cumplimiento de transportadoras', meta: '≥ 95 % de servicios en ventana' },
      { nombre: 'Cobertura de zonas atendidas', meta: '12 municipios del Caribe' },
    ],
  },

  /* ── Principales ──────────────────────────────────────────── */
  {
    id: 'PM-01',
    nombre: 'Gestión de solicitudes y validación del servicio',
    tipo: 'principal',
    proposito:
      'Recibir la solicitud del cliente, verificar su viabilidad operativa y comercial, y convertirla en un pedido confirmado y programado.',
    dueno: 'AC-03',
    objetivoIds: ['OE-04', 'OE-02', 'OE-05'],
    entradas: ['Solicitud del cliente', 'Datos de la mercancía (peso, volumen, naturaleza)', 'Capacidad disponible'],
    salidas: ['Pedido confirmado', 'Cotización aceptada', 'Programación de recolección'],
    datos: [
      { entidad: 'EN-03', uso: 'C' },
      { entidad: 'EN-15', uso: 'C' },
      { entidad: 'EN-01', uso: 'R' },
      { entidad: 'EN-04', uso: 'R' },
    ],
    aplicaciones: ['AP-01', 'AP-02', 'AP-07'],
    indicadores: [
      { nombre: 'Tiempo de respuesta a la solicitud', meta: '≤ 2 horas hábiles' },
      { nombre: 'Solicitudes rechazadas por información incompleta', meta: '≤ 5 %' },
    ],
    bpmn: 'BPMN-01',
  },
  {
    id: 'PM-02',
    nombre: 'Recolección de mercancía',
    tipo: 'principal',
    proposito:
      'Retirar la mercancía en el punto del cliente y trasladarla al HUB asignado con evidencia del estado en que se recibe.',
    dueno: 'AC-03',
    objetivoIds: ['OE-01', 'OE-03'],
    entradas: ['Pedido programado', 'Dirección y ventana de recolección', 'Transportadora asignada'],
    salidas: ['Mercancía recolectada', 'Acta de recolección', 'Evento de trazabilidad en origen'],
    datos: [
      { entidad: 'EN-03', uso: 'U' },
      { entidad: 'EN-12', uso: 'C' },
      { entidad: 'EN-13', uso: 'C' },
      { entidad: 'EN-09', uso: 'R' },
      { entidad: 'EN-10', uso: 'R' },
    ],
    aplicaciones: ['AP-04', 'AP-05', 'AP-02'],
    indicadores: [
      { nombre: 'Cumplimiento de la ventana de recolección', meta: '≥ 95 %' },
      { nombre: 'Novedades registradas en origen', meta: '≤ 3 % de recolecciones' },
    ],
  },
  {
    id: 'PM-03',
    nombre: 'Recepción y almacenamiento en HUB',
    tipo: 'principal',
    proposito:
      'Recibir la mercancía en el centro de almacenamiento, verificar su integridad y asignarle una ubicación controlada.',
    dueno: 'AC-04',
    objetivoIds: ['OE-01', 'OE-03'],
    entradas: ['Mercancía física', 'Acta de recolección', 'Espacio disponible en el HUB'],
    salidas: ['Mercancía ingresada', 'Ubicación asignada', 'Evento de ingreso y movimiento de inventario'],
    datos: [
      { entidad: 'EN-07', uso: 'C' },
      { entidad: 'EN-06', uso: 'CU' },
      { entidad: 'EN-05', uso: 'R' },
      { entidad: 'EN-12', uso: 'C' },
      { entidad: 'EN-13', uso: 'C' },
    ],
    aplicaciones: ['AP-03', 'AP-05'],
    indicadores: [
      { nombre: 'Tiempo de recepción por pedido', meta: '≤ 40 minutos' },
      { nombre: 'Exactitud del ingreso', meta: '≥ 99 % de unidades' },
    ],
  },
  {
    id: 'PM-04',
    nombre: 'Control de inventario',
    tipo: 'principal',
    proposito:
      'Mantener la exactitud del inventario almacenado y detectar oportunamente diferencias, daños o vencimientos.',
    dueno: 'AC-04',
    objetivoIds: ['OE-02', 'OE-03', 'OE-01'],
    entradas: ['Movimientos de ingreso y salida', 'Conteos físicos programados', 'Alertas de novedad'],
    salidas: ['Stock actualizado por ubicación', 'Alertas de diferencia', 'Informe de inventario'],
    datos: [
      { entidad: 'EN-06', uso: 'RU' },
      { entidad: 'EN-07', uso: 'CR' },
      { entidad: 'EN-04', uso: 'R' },
      { entidad: 'EN-05', uso: 'R' },
    ],
    aplicaciones: ['AP-03'],
    indicadores: [
      { nombre: 'Exactitud de inventario', meta: '≥ 98 %' },
      { nombre: 'Diferencias conciliadas en 24 h', meta: '100 %' },
    ],
  },
  {
    id: 'PM-05',
    nombre: 'Preparación de pedidos',
    tipo: 'principal',
    proposito:
      'Alistar, verificar y empacar los productos de cada pedido para que salgan completos, identificados y listos para despacho.',
    dueno: 'AC-04',
    objetivoIds: ['OE-01', 'OE-03'],
    entradas: ['Pedido confirmado', 'Stock disponible por ubicación', 'Instrucciones de empaque del cliente'],
    salidas: ['Pedido alistado y empacado', 'Etiqueta y documento de despacho', 'Evento de preparación'],
    datos: [
      { entidad: 'EN-03', uso: 'U' },
      { entidad: 'EN-15', uso: 'R' },
      { entidad: 'EN-06', uso: 'U' },
      { entidad: 'EN-07', uso: 'C' },
      { entidad: 'EN-12', uso: 'C' },
    ],
    aplicaciones: ['AP-03', 'AP-02'],
    indicadores: [
      { nombre: 'Pedidos alistados por hora', meta: '≥ 18 por operario' },
      { nombre: 'Errores de alistamiento', meta: '≤ 1 %' },
    ],
  },
  {
    id: 'PM-06',
    nombre: 'Coordinación de transporte, distribución y entrega',
    tipo: 'principal',
    proposito:
      'Asignar el transporte, planificar la ruta y asegurar que la mercancía llegue al destino en la ventana acordada, con evidencia de entrega.',
    dueno: 'AC-03',
    objetivoIds: ['OE-01', 'OE-03', 'OE-04'],
    entradas: ['Pedido alistado', 'Capacidad de transporte disponible', 'Ventana de entrega pactada'],
    salidas: ['Pedido entregado', 'Prueba de entrega', 'Evento de cierre y orden de facturación'],
    datos: [
      { entidad: 'EN-10', uso: 'C' },
      { entidad: 'EN-09', uso: 'R' },
      { entidad: 'EN-11', uso: 'C' },
      { entidad: 'EN-12', uso: 'C' },
      { entidad: 'EN-13', uso: 'C' },
      { entidad: 'EN-03', uso: 'U' },
      { entidad: 'EN-14', uso: 'C' },
    ],
    aplicaciones: ['AP-04', 'AP-05', 'AP-02', 'AP-06'],
    indicadores: [
      { nombre: 'Entregas dentro de la ventana', meta: '≥ 92 %' },
      { nombre: 'Costo logístico por entrega', meta: '≤ $ 48.000 COP' },
      { nombre: 'Novedades en ruta', meta: '≤ 4 % de despachos' },
    ],
    bpmn: 'BPMN-02',
  },

  /* ── De apoyo ─────────────────────────────────────────────── */
  {
    id: 'PA-01',
    nombre: 'Gestión financiera y facturación',
    tipo: 'apoyo',
    proposito:
      'Facturar los servicios prestados, registrar costos de proveedores y medir el margen real por pedido.',
    dueno: 'AC-02',
    objetivoIds: ['OE-01', 'OE-04'],
    entradas: ['Pedidos entregados', 'Tarifas pactadas', 'Costos de transportadoras y HUB'],
    salidas: ['Factura emitida', 'Cuentas por cobrar y por pagar', 'Informe de margen por pedido'],
    datos: [
      { entidad: 'EN-14', uso: 'CRU' },
      { entidad: 'EN-03', uso: 'R' },
      { entidad: 'EN-01', uso: 'R' },
      { entidad: 'EN-08', uso: 'R' },
    ],
    aplicaciones: ['AP-06'],
    indicadores: [
      { nombre: 'Días entre entrega y facturación', meta: '≤ 2 días' },
      { nombre: 'Margen bruto por pedido', meta: '≥ 18 %' },
    ],
  },
  {
    id: 'PA-02',
    nombre: 'Gestión del talento humano',
    tipo: 'apoyo',
    proposito:
      'Asegurar que la operación cuente con personal competente, con roles definidos y formación en los procedimientos.',
    dueno: 'AC-02',
    objetivoIds: ['OE-01', 'OE-04'],
    entradas: ['Necesidades de personal por área', 'Evaluaciones de desempeño', 'Plan de capacitación'],
    salidas: ['Personal asignado a la operación', 'Plan de formación ejecutado'],
    datos: [{ entidad: 'EN-02', uso: 'CRU' }],
    aplicaciones: [],
    indicadores: [
      { nombre: 'Rotación de personal operativo', meta: '≤ 15 % anual' },
      { nombre: 'Cobertura de capacitación', meta: '100 % del personal nuevo' },
    ],
    nota: 'Proceso apoyado en herramientas ofimáticas; no se propone un sistema dedicado en el horizonte del roadmap.',
  },
  {
    id: 'PA-03',
    nombre: 'Gestión de tecnología, datos y seguridad',
    tipo: 'apoyo',
    proposito:
      'Operar y proteger la plataforma tecnológica, administrar identidades y accesos, y velar por la calidad del dato.',
    dueno: 'AC-08',
    objetivoIds: ['OE-02', 'OE-03'],
    entradas: ['Requerimientos de las áreas', 'Incidentes reportados', 'Políticas de seguridad y protección de datos'],
    salidas: ['Servicios tecnológicos operando', 'Usuarios y roles administrados', 'Respaldos verificados'],
    datos: [
      { entidad: 'EN-02', uso: 'CRU' },
      { entidad: 'EN-12', uso: 'R' },
    ],
    aplicaciones: ['AP-07'],
    indicadores: [
      { nombre: 'Disponibilidad de la plataforma', meta: '≥ 99,5 % mensual' },
      { nombre: 'Incidentes críticos resueltos', meta: '100 % en 4 horas' },
    ],
  },
  {
    id: 'PA-04',
    nombre: 'Gestión de calidad y mejora continua',
    tipo: 'apoyo',
    proposito:
      'Medir el desempeño de la operación, analizar las causas de las novedades y ejecutar acciones de mejora verificables.',
    dueno: 'AC-03',
    objetivoIds: ['OE-01', 'OE-04'],
    entradas: ['Indicadores operativos', 'Registro de novedades', 'Resultados de encuestas'],
    salidas: ['Acciones de mejora', 'Auditorías internas', 'Actualización de procedimientos'],
    datos: [
      { entidad: 'EN-13', uso: 'R' },
      { entidad: 'EN-12', uso: 'R' },
      { entidad: 'EN-11', uso: 'R' },
    ],
    aplicaciones: ['AP-02', 'AP-05'],
    indicadores: [
      { nombre: 'Novedades recurrentes por causa', meta: 'Reducción del 30 % anual' },
      { nombre: 'Acciones de mejora cerradas', meta: '≥ 85 %' },
    ],
  },
  {
    id: 'PA-05',
    nombre: 'Gestión de proveedores y compras',
    tipo: 'apoyo',
    proposito:
      'Registrar, evaluar y controlar a los proveedores operativos; gestionar órdenes de servicio y su pago.',
    dueno: 'AC-02',
    objetivoIds: ['OE-01', 'OE-05'],
    entradas: ['Solicitudes de servicio de transporte o almacenamiento', 'Evaluaciones de desempeño'],
    salidas: ['Orden de servicio', 'Evaluación de proveedor', 'Cuenta por pagar'],
    datos: [
      { entidad: 'EN-08', uso: 'CRU' },
      { entidad: 'EN-09', uso: 'R' },
      { entidad: 'EN-05', uso: 'R' },
    ],
    aplicaciones: ['AP-06', 'AP-04'],
    indicadores: [
      { nombre: 'Proveedores evaluados', meta: '100 % de proveedores activos' },
      { nombre: 'Cumplimiento de acuerdos de servicio', meta: '≥ 95 %' },
    ],
    nota: 'Se diferencia de PE-03: la alianza define la estrategia y el acuerdo; este proceso opera el registro, la orden y la evaluación.',
  },
];

/** Matriz RACI de los procesos frente a los actores. */
export const raci: Record<string, Record<string, Raci>> = {
  'PE-01': { 'AC-01': 'I', 'AC-02': 'A', 'AC-03': 'C', 'AC-04': '', 'AC-05': '', 'AC-06': '', 'AC-07': '', 'AC-08': 'C' },
  'PE-02': { 'AC-01': 'C', 'AC-02': 'A', 'AC-03': 'I', 'AC-04': '', 'AC-05': '', 'AC-06': '', 'AC-07': '', 'AC-08': 'I' },
  'PE-03': { 'AC-01': '', 'AC-02': 'A', 'AC-03': 'C', 'AC-04': '', 'AC-05': 'C', 'AC-06': 'C', 'AC-07': '', 'AC-08': '' },
  'PM-01': { 'AC-01': 'C', 'AC-02': 'A', 'AC-03': 'R', 'AC-04': '', 'AC-05': '', 'AC-06': '', 'AC-07': '', 'AC-08': 'I' },
  'PM-02': { 'AC-01': 'I', 'AC-02': 'I', 'AC-03': 'A', 'AC-04': '', 'AC-05': '', 'AC-06': 'C', 'AC-07': 'R', 'AC-08': '' },
  'PM-03': { 'AC-01': 'I', 'AC-02': 'I', 'AC-03': 'A', 'AC-04': 'R', 'AC-05': 'C', 'AC-06': '', 'AC-07': '', 'AC-08': '' },
  'PM-04': { 'AC-01': '', 'AC-02': 'I', 'AC-03': 'A', 'AC-04': 'R', 'AC-05': 'C', 'AC-06': '', 'AC-07': '', 'AC-08': 'C' },
  'PM-05': { 'AC-01': 'I', 'AC-02': '', 'AC-03': 'A', 'AC-04': 'R', 'AC-05': '', 'AC-06': '', 'AC-07': '', 'AC-08': '' },
  'PM-06': { 'AC-01': 'I', 'AC-02': 'I', 'AC-03': 'A', 'AC-04': 'C', 'AC-05': '', 'AC-06': 'C', 'AC-07': 'R', 'AC-08': '' },
  'PA-01': { 'AC-01': 'I', 'AC-02': 'A', 'AC-03': 'C', 'AC-04': '', 'AC-05': '', 'AC-06': '', 'AC-07': '', 'AC-08': '' },
  'PA-02': { 'AC-01': '', 'AC-02': 'A', 'AC-03': 'C', 'AC-04': 'I', 'AC-05': '', 'AC-06': '', 'AC-07': '', 'AC-08': 'I' },
  'PA-03': { 'AC-01': '', 'AC-02': 'A', 'AC-03': 'C', 'AC-04': '', 'AC-05': '', 'AC-06': '', 'AC-07': '', 'AC-08': 'R' },
  'PA-04': { 'AC-01': 'C', 'AC-02': 'A', 'AC-03': 'R', 'AC-04': 'C', 'AC-05': '', 'AC-06': 'C', 'AC-07': '', 'AC-08': 'C' },
  'PA-05': { 'AC-01': '', 'AC-02': 'A', 'AC-03': 'C', 'AC-04': '', 'AC-05': 'C', 'AC-06': 'C', 'AC-07': '', 'AC-08': '' },
};

/** Cadena de valor: actividades primarias y su correspondencia con procesos. */
export const cadenaValor = [
  {
    id: 'CVL-1',
    nombre: 'Logística de entrada',
    descripcion: 'Recolección en origen y recepción controlada en el centro de almacenamiento.',
    procesos: ['PM-02', 'PM-03'],
  },
  {
    id: 'CVL-2',
    nombre: 'Almacenamiento',
    descripcion: 'Custodia de la mercancía en espacios alquilados, con ubicación y condiciones controladas.',
    procesos: ['PM-03', 'PM-04'],
  },
  {
    id: 'CVL-3',
    nombre: 'Gestión de inventario',
    descripcion: 'Control de existencias, movimientos y exactitud del stock por cliente y producto.',
    procesos: ['PM-04'],
  },
  {
    id: 'CVL-4',
    nombre: 'Preparación de pedidos',
    descripcion: 'Alistamiento, verificación y empaque según las instrucciones del cliente.',
    procesos: ['PM-05'],
  },
  {
    id: 'CVL-5',
    nombre: 'Transporte',
    descripcion: 'Asignación de transportadora, vehículo y ruta para el despacho.',
    procesos: ['PM-06'],
  },
  {
    id: 'CVL-6',
    nombre: 'Distribución y entrega',
    descripcion: 'Entrega en destino con evidencia, cierre del pedido y evento de trazabilidad final.',
    procesos: ['PM-06'],
  },
];

/** Actividades de apoyo que atraviesan toda la cadena de valor. */
export const apoyoCadena = ['PE-01', 'PE-02', 'PE-03', 'PA-01', 'PA-02', 'PA-03', 'PA-04', 'PA-05'];
