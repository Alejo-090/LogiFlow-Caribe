/**
 * Capa Estrategia — objetivos, capacidades, propuesta de valor y principios.
 * Los identificadores de este archivo son referenciados por procesos, datos,
 * aplicaciones, brechas y roadmap. No deben reutilizarse con otro significado.
 */

export type Objetivo = {
  id: string;
  titulo: string;
  descripcion: string;
  indicador: string;
  lineaBase: string;
  meta: string;
  horizonte: string;
  capacidades: string[];
  procesos: string[];
};

export type Capacidad = {
  id: string;
  nombre: string;
  descripcion: string;
  madurezActual: number;
  madurezObjetivo: number;
  procesos: string[];
};

export const mision =
  'Facilitar el acceso de las pequeñas y medianas empresas de la región Caribe a una cadena logística confiable, coordinando recolección, almacenamiento, preparación y distribución de sus mercancías, con información visible en cada etapa y un servicio cercano que les permita crecer sin invertir en infraestructura propia.';

export const vision =
  'En 2030, LogiFlow Caribe será el socio logístico de referencia para las PYMES del Caribe colombiano: una operación coordinada en red, digitalizada de extremo a extremo y reconocida por la trazabilidad de sus entregas y por la solidez de sus alianzas con transportadoras y operadores de almacenamiento.';

export const proposito =
  'Logística coordinada, sin activos propios: conectamos a las PYMES del Caribe con una red de transportadoras y centros de almacenamiento bajo un solo punto de control, un solo lenguaje de datos y una sola promesa de servicio.';

export const valores = [
  {
    nombre: 'Confianza operativa',
    descripcion:
      'Cumplimos lo que comprometemos. Cada promesa de servicio tiene un responsable, un indicador y un registro verificable.',
  },
  {
    nombre: 'Transparencia',
    descripcion:
      'El cliente ve el estado real de su mercancía, sin intermediarios ni versiones editadas. La información es la misma para el cliente, el operador y la dirección.',
  },
  {
    nombre: 'Coordinación en red',
    descripcion:
      'No competimos con transportadoras ni con operadores de almacenamiento: articulamos sus capacidades con reglas claras y medición conjunta.',
  },
  {
    nombre: 'Eficiencia con criterio',
    descripcion:
      'Optimizamos costos y tiempos sin sacrificar integridad de la mercancía ni condiciones justas para las personas que ejecutan la operación.',
  },
];

export const objetivos: Objetivo[] = [
  {
    id: 'OE-01',
    titulo: 'Optimizar los procesos de recolección, almacenamiento y distribución',
    descripcion:
      'Reducir el tiempo y el costo por pedido mediante la estandarización de los procesos operativos y la eliminación de retrabajos por información incompleta o duplicada.',
    indicador: 'Tiempo de ciclo puerta a puerta por pedido',
    lineaBase: '72 horas promedio (estimado con registros manuales)',
    meta: '48 horas al cierre de la fase 4',
    horizonte: '18 meses',
    capacidades: ['CA-01', 'CA-02', 'CA-08'],
    procesos: ['PM-02', 'PM-03', 'PM-05', 'PM-06'],
  },
  {
    id: 'OE-02',
    titulo: 'Implementar una plataforma tecnológica para centralizar la gestión logística',
    descripcion:
      'Sustituir la operación dispersa en hojas de cálculo, mensajería y registros físicos por una plataforma única que concentre pedidos, inventario, transporte y facturación.',
    indicador: 'Porcentaje de pedidos gestionados en la plataforma',
    lineaBase: '0 % (operación manual dispersa)',
    meta: '95 % de los pedidos al mes 12',
    horizonte: '12 meses',
    capacidades: ['CA-05', 'CA-06', 'CA-01'],
    procesos: ['PM-01', 'PM-03', 'PM-04', 'PM-06'],
  },
  {
    id: 'OE-03',
    titulo: 'Mejorar la trazabilidad y visibilidad de las mercancías',
    descripcion:
      'Registrar cada evento relevante de la cadena —recolección, ingreso a HUB, movimiento, despacho y entrega— de modo que el estado del pedido sea consultable y auditable en tiempo real.',
    indicador: 'Porcentaje de pedidos con trazabilidad completa de eventos',
    lineaBase: 'Sin registro sistemático de eventos',
    meta: '90 % de los pedidos al mes 13',
    horizonte: '13 meses',
    capacidades: ['CA-03', 'CA-05'],
    procesos: ['PM-03', 'PM-04', 'PM-06'],
  },
  {
    id: 'OE-04',
    titulo: 'Incrementar la satisfacción y fidelización de los clientes',
    descripcion:
      'Elevar la percepción de servicio mediante comunicación proactiva del estado del pedido, cumplimiento de la ventana de entrega y resolución oportuna de novedades.',
    indicador: 'Nivel de satisfacción del cliente (encuesta trimestral)',
    lineaBase: '3,6 / 5 (estimado)',
    meta: '4,4 / 5 al mes 18',
    horizonte: '18 meses',
    capacidades: ['CA-04', 'CA-03'],
    procesos: ['PM-01', 'PM-06'],
  },
  {
    id: 'OE-05',
    titulo: 'Ampliar la cobertura comercial y fortalecer las relaciones con las PYMES',
    descripcion:
      'Aumentar la base de clientes empresariales activos y la profundidad de la relación mediante una gestión comercial estructurada y una oferta de servicios escalonada por volumen.',
    indicador: 'Clientes empresariales activos con contrato vigente',
    lineaBase: '42 clientes (estimado)',
    meta: '90 clientes al mes 18',
    horizonte: '18 meses',
    capacidades: ['CA-04', 'CA-07'],
    procesos: ['PE-02', 'PE-03', 'PM-01'],
  },
];

export const capacidades: Capacidad[] = [
  {
    id: 'CA-01',
    nombre: 'Coordinación operativa multi-actor',
    descripcion:
      'Capacidad de sincronizar en un mismo pedido a cliente, personal de bodega, operador del HUB, transportadora y conductor, con reglas y responsabilidades explícitas.',
    madurezActual: 2,
    madurezObjetivo: 4,
    procesos: ['PM-01', 'PM-02', 'PM-05', 'PM-06'],
  },
  {
    id: 'CA-02',
    nombre: 'Gestión de almacenamiento tercerizado',
    descripcion:
      'Capacidad de operar inventario en espacios alquilados a terceros, con control de ubicaciones, condiciones y responsabilidades sobre la mercancía.',
    madurezActual: 2,
    madurezObjetivo: 4,
    procesos: ['PM-03', 'PM-04'],
  },
  {
    id: 'CA-03',
    nombre: 'Trazabilidad y control de la mercancía',
    descripcion:
      'Capacidad de conocer y demostrar dónde está cada unidad de mercancía y en qué estado se encuentra, en cualquier momento del ciclo.',
    madurezActual: 1,
    madurezObjetivo: 5,
    procesos: ['PM-03', 'PM-04', 'PM-06'],
  },
  {
    id: 'CA-04',
    nombre: 'Gestión comercial B2B para PYMES',
    descripcion:
      'Capacidad de identificar, captar, atender y fidelizar clientes empresariales de tamaño pequeño y mediano con propuestas ajustadas a su volumen.',
    madurezActual: 3,
    madurezObjetivo: 4,
    procesos: ['PE-02', 'PM-01'],
  },
  {
    id: 'CA-05',
    nombre: 'Gestión de información y datos',
    descripcion:
      'Capacidad de disponer de datos completos, consistentes y oportunos sobre clientes, pedidos, inventario y entregas, con una definición única de cada entidad.',
    madurezActual: 1,
    madurezObjetivo: 4,
    procesos: ['PA-03', 'PM-04'],
  },
  {
    id: 'CA-06',
    nombre: 'Integración tecnológica',
    descripcion:
      'Capacidad de conectar sistemas y actores externos mediante interfaces estables, en lugar de intercambios manuales de información.',
    madurezActual: 1,
    madurezObjetivo: 4,
    procesos: ['PA-03'],
  },
  {
    id: 'CA-07',
    nombre: 'Gestión de alianzas y proveedores',
    descripcion:
      'Capacidad de seleccionar, contratar, evaluar y sostener relaciones con transportadoras y operadores de almacenamiento.',
    madurezActual: 3,
    madurezObjetivo: 4,
    procesos: ['PE-03', 'PA-05'],
  },
  {
    id: 'CA-08',
    nombre: 'Gestión financiera y de costos logísticos',
    descripcion:
      'Capacidad de facturar con oportunidad y de conocer el costo real por pedido, ruta y cliente para sostener el margen del modelo.',
    madurezActual: 2,
    madurezObjetivo: 4,
    procesos: ['PA-01'],
  },
];

export type BloqueCanvas = {
  id: string;
  titulo: string;
  items: string[];
};

export const propuestaValor: BloqueCanvas[] = [
  {
    id: 'CV-01',
    titulo: 'Segmentos de clientes',
    items: [
      'PYMES comerciales del Caribe colombiano',
      'Distribuidores de consumo masivo',
      'Comercios con venta por canales digitales',
      'Empresas sin infraestructura logística propia',
    ],
  },
  {
    id: 'CV-02',
    titulo: 'Propuesta de valor',
    items: [
      'Un solo interlocutor para toda la cadena',
      'Visibilidad del estado del pedido',
      'Acceso a capacidad logística sin inversión en activos',
      'Costo por pedido predecible',
    ],
  },
  {
    id: 'CV-03',
    titulo: 'Canales',
    items: [
      'Portal web y canal telefónico de servicio',
      'Fuerza comercial en Barranquilla, Cartagena y Santa Marta',
      'Alianzas con gremios de PYMES',
    ],
  },
  {
    id: 'CV-04',
    titulo: 'Relación con el cliente',
    items: [
      'Atención asistida con analista asignado',
      'Comunicación proactiva de eventos',
      'Acuerdos de servicio por volumen',
    ],
  },
  {
    id: 'CV-05',
    titulo: 'Fuentes de ingreso',
    items: [
      'Tarifa por pedido gestionado',
      'Cargo por almacenamiento mensual',
      'Servicios adicionales de preparación',
    ],
  },
  {
    id: 'CV-06',
    titulo: 'Recursos clave',
    items: [
      'Red de transportadoras aliadas',
      'Contratos de almacenamiento en HUB',
      'Plataforma de gestión logística',
      'Equipo de coordinación y supervisión',
    ],
  },
  {
    id: 'CV-07',
    titulo: 'Actividades clave',
    items: [
      'Coordinación de recolección y distribución',
      'Control de inventario en HUB',
      'Gestión de la información y trazabilidad',
    ],
  },
  {
    id: 'CV-08',
    titulo: 'Alianzas clave',
    items: [
      'Empresas transportadoras regionales',
      'Operadores de centros de almacenamiento',
      'Proveedores tecnológicos',
    ],
  },
  {
    id: 'CV-09',
    titulo: 'Estructura de costos',
    items: [
      'Fletes pagados a transportadoras',
      'Alquiler de espacios en HUB',
      'Tecnología y comunicaciones',
      'Nómina administrativa y operativa',
    ],
  },
];

export const principios = [
  {
    id: 'PR-ARQ-01',
    nombre: 'La información se registra una sola vez',
    justificacion:
      'Cada dato tiene un sistema dueño y un momento de captura. Los demás lo consultan, no lo replican manualmente. Evita la contradicción entre áreas y el retrabajo.',
  },
  {
    id: 'PR-ARQ-02',
    nombre: 'La trazabilidad es un requisito, no una funcionalidad',
    justificacion:
      'Todo cambio de estado de un pedido genera un evento con fecha, responsable y evidencia. Si un proceso no puede dejar rastro, el proceso está mal diseñado.',
  },
  {
    id: 'PR-ARQ-03',
    nombre: 'Se integra por interfaces, no por archivos compartidos',
    justificacion:
      'La comunicación entre sistemas ocurre mediante servicios e interfaces documentadas. Las hojas de cálculo dejan de ser mecanismo de integración.',
  },
  {
    id: 'PR-ARQ-04',
    nombre: 'La nube antes que el centro de datos propio',
    justificacion:
      'El modelo de negocio no posee infraestructura física; la arquitectura tecnológica debe seguir la misma lógica de costo variable y escalabilidad.',
  },
  {
    id: 'PR-ARQ-05',
    nombre: 'El proveedor externo es parte de la arquitectura',
    justificacion:
      'Transportadoras y HUB participan del proceso con responsabilidades y datos definidos. Se les integra con el mismo rigor que a un sistema interno.',
  },
];
