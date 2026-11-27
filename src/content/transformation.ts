/**
 * Capa Transformación — arquitectura actual, objetivo y brechas.
 */

export type Brecha = {
  id: string;
  titulo: string;
  capa: string;
  situacionActual: string;
  situacionObjetivo: string;
  impacto: number;
  esfuerzo: number;
  fase: string;
  objetivoIds: string[];
  procesos: string[];
  aplicaciones: string[];
  riesgo: string;
  mitigacion: string;
};

export const brechas: Brecha[] = [
  {
    id: 'BR-01',
    titulo: 'Operación dispersa y sin registro único del pedido',
    capa: 'Información · Aplicaciones',
    situacionActual:
      'Cada pedido vive en el correo del analista, en una hoja de cálculo y en conversaciones de mensajería. No existe una versión oficial del estado ni del histórico.',
    situacionObjetivo:
      'Un OMS como sistema dueño del pedido, con estados controlados, líneas de producto y trazabilidad de cada cambio.',
    impacto: 5,
    esfuerzo: 3,
    fase: 'FA-02',
    objetivoIds: ['OE-02', 'OE-01'],
    procesos: ['PM-01', 'PM-05', 'PM-06'],
    aplicaciones: ['AP-02'],
    riesgo: 'Resistencia del equipo a abandonar las herramientas conocidas.',
    mitigacion: 'Migración acompañada, capacitación por rol y convivencia controlada durante dos semanas por fase.',
  },
  {
    id: 'BR-02',
    titulo: 'El cliente no tiene visibilidad del estado de su mercancía',
    capa: 'Aplicaciones · Negocio',
    situacionActual:
      'Para conocer el estado, el cliente debe llamar o escribir. La respuesta depende de la disponibilidad del analista y de su memoria del caso.',
    situacionObjetivo:
      'Portal del cliente con consulta de estado por radicado y notificación de eventos relevantes, alimentado por la trazabilidad.',
    impacto: 5,
    esfuerzo: 3,
    fase: 'FA-03',
    objetivoIds: ['OE-03', 'OE-04'],
    procesos: ['PM-06', 'PM-01'],
    aplicaciones: ['AP-07', 'AP-05'],
    riesgo: 'Exponer información incorrecta y deteriorar la confianza.',
    mitigacion: 'Los eventos visibles se publican solo tras confirmación del sistema de origen; reglas de visibilidad explícitas.',
  },
  {
    id: 'BR-03',
    titulo: 'Inventario sin control sistemático en los HUB',
    capa: 'Información · Negocio',
    situacionActual:
      'El stock se lleva en cuaderno y hoja de cálculo del operador. Las diferencias se descubren en el conteo físico o cuando falta mercancía para un pedido.',
    situacionObjetivo:
      'WMS con saldo por producto, lote y ubicación, kardex de movimientos y conteo cíclico con conciliación.',
    impacto: 5,
    esfuerzo: 4,
    fase: 'FA-02',
    objetivoIds: ['OE-02', 'OE-03'],
    procesos: ['PM-03', 'PM-04', 'PM-05'],
    aplicaciones: ['AP-03'],
    riesgo: 'Baja adopción del personal del HUB, que pertenece a un tercero.',
    mitigacion: 'Rol restringido y simplificado, dispositivo compartido en sitio y cláusula de uso en el acuerdo con el operador.',
  },
  {
    id: 'BR-04',
    titulo: 'Asignación de transporte manual y sin medición',
    capa: 'Negocio · Aplicaciones',
    situacionActual:
      'El analista llama a las transportadoras, negocia verbalmente y anota la asignación. No hay registro del costo real ni comparación de desempeño.',
    situacionObjetivo:
      'TMS con orden de servicio formal, asignación de vehículo, planeación de ruta y consolidación del costo por servicio.',
    impacto: 4,
    esfuerzo: 4,
    fase: 'FA-02',
    objetivoIds: ['OE-01', 'OE-03'],
    procesos: ['PM-02', 'PM-06'],
    aplicaciones: ['AP-04'],
    riesgo: 'Heterogeneidad tecnológica de las transportadoras.',
    mitigacion: 'Contrato mínimo de intercambio y operación asistida por el analista para proveedores sin capacidad de integración.',
  },
  {
    id: 'BR-05',
    titulo: 'Facturación desconectada de la operación',
    capa: 'Información · Aplicaciones',
    situacionActual:
      'La factura se elabora en plantilla ofimática a partir de un listado de pedidos. Los costos de proveedores se concilian al cierre del mes.',
    situacionObjetivo:
      'Facturación originada en el pedido cerrado, con cuentas por cobrar y por pagar y margen calculado por servicio.',
    impacto: 4,
    esfuerzo: 3,
    fase: 'FA-04',
    objetivoIds: ['OE-01', 'OE-04'],
    procesos: ['PA-01'],
    aplicaciones: ['AP-06'],
    riesgo: 'Incumplimiento de requisitos de facturación electrónica.',
    mitigacion: 'Integración con proveedor autorizado antes de operar el módulo y validación con contabilidad.',
  },
  {
    id: 'BR-06',
    titulo: 'Ausencia de indicadores consolidados',
    capa: 'Información · Gobierno',
    situacionActual:
      'Los indicadores se calculan manualmente y con retraso. Cada área reporta cifras distintas para el mismo fenómeno.',
    situacionObjetivo:
      'Modelo único de indicadores alimentado por los sistemas, con tablero de seguimiento diario y definición documentada de cada métrica.',
    impacto: 4,
    esfuerzo: 2,
    fase: 'FA-04',
    objetivoIds: ['OE-01', 'OE-04', 'OE-05'],
    procesos: ['PA-04', 'PE-01'],
    aplicaciones: ['AP-07'],
    riesgo: 'Indicadores que miden lo fácil y no lo relevante.',
    mitigacion: 'Diccionario de indicadores aprobado por dirección antes de construir el tablero.',
  },
  {
    id: 'BR-07',
    titulo: 'Conocimiento concentrado en personas y procesos no documentados',
    capa: 'Negocio · Gobierno',
    situacionActual:
      'La operación depende de la experiencia de dos o tres personas. No existen procedimientos escritos ni respaldo documental de las decisiones.',
    situacionObjetivo:
      'Procesos documentados, roles con responsabilidades explícitas y procedimientos versionados que sostienen la operación.',
    impacto: 4,
    esfuerzo: 2,
    fase: 'FA-01',
    objetivoIds: ['OE-01', 'OE-02'],
    procesos: ['PE-01', 'PA-02', 'PA-04'],
    aplicaciones: [],
    riesgo: 'Documentar sin adoptar: manuales que nadie usa.',
    mitigacion: 'Procedimientos breves, construidos con quien ejecuta la tarea y validados en la operación diaria.',
  },
  {
    id: 'BR-08',
    titulo: 'Seguridad de la información y datos personales sin política formal',
    capa: 'Tecnología · Gobierno',
    situacionActual:
      'Accesos compartidos, archivos sin control de versiones y ausencia de política de tratamiento de datos personales.',
    situacionObjetivo:
      'Política de seguridad y privacidad, identidades individuales con roles, cifrado, respaldos verificados y procedimiento de incidentes.',
    impacto: 5,
    esfuerzo: 2,
    fase: 'FA-01',
    objetivoIds: ['OE-02', 'OE-04'],
    procesos: ['PA-03'],
    aplicaciones: ['AP-07'],
    riesgo: 'Sanción por tratamiento indebido de datos personales.',
    mitigacion: 'Política aprobada y publicada antes de habilitar el portal del cliente; revisión legal previa.',
  },
];

export const comparacionCapas = [
  {
    capa: 'Estrategia',
    actual:
      'Objetivos definidos por dirección, sin mecanismo formal de seguimiento ni relación explícita con la operación.',
    objetivo:
      'Cinco objetivos con indicador, línea base y meta; cada uno trazado a procesos, datos y aplicaciones.',
    cambio: 'Gobierno de la estrategia mediante trazabilidad, no mediante informes manuales.',
  },
  {
    capa: 'Negocio',
    actual:
      'Procesos ejecutados por costumbre; responsabilidades implícitas y dependencia de personas clave.',
    objetivo:
      'Catorce procesos documentados con dueño, entradas, salidas e indicadores; comportamiento modelado en BPMN.',
    cambio: 'De la práctica individual al proceso gobernable.',
  },
  {
    capa: 'Información',
    actual:
      'Datos dispersos en hojas de cálculo, correo y registros físicos; entidades definidas de forma distinta en cada área.',
    objetivo:
      'Quince entidades con diccionario único, modelo relacional explícito y una sola definición de cada dato.',
    cambio: 'De la información reconstruida al dato registrado una sola vez.',
  },
  {
    capa: 'Aplicaciones',
    actual:
      'Herramientas ofimáticas y mensajería como sustituto de sistema; ninguna integración automatizada.',
    objetivo:
      'Siete sistemas con responsabilidades delimitadas e integraciones documentadas sobre un bus de eventos.',
    cambio: 'De la herramienta personal al sistema institucional.',
  },
  {
    capa: 'Tecnología',
    actual:
      'Equipos locales, archivos compartidos y respaldos informales; sin control de acceso centralizado.',
    objetivo:
      'Nube gestionada, red segmentada, WAF, identidades con segundo factor, respaldos verificados y continuidad definida.',
    cambio: 'De la infraestructura accidental a la plataforma gobernada.',
  },
  {
    capa: 'Gobierno',
    actual:
      'Decisiones tecnológicas reactivas, sin portafolio ni criterios de priorización.',
    objetivo:
      'Gobierno de arquitectura con principios, comité de decisiones y roadmap por fases con criterios de éxito.',
    cambio: 'De la urgencia a la priorización explícita.',
  },
];

export const brechaPorId = (id: string) => brechas.find((b) => b.id === id);
