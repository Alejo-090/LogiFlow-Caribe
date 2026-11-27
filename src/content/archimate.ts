/**
 * Modelo ArchiMate 3.2 — elementos, relaciones y cinco vistas.
 * Las vistas se derivan de un catálogo único de elementos que reutiliza los
 * identificadores del resto del portal (OE-xx, PM-xx, AP-xx, AC-xx).
 */

export type AmCapa = 'motivacion' | 'negocio' | 'aplicacion' | 'tecnologia';

export type AmTipo =
  | 'Stakeholder'
  | 'Driver'
  | 'Goal'
  | 'Requirement'
  | 'BusinessActor'
  | 'BusinessRole'
  | 'BusinessService'
  | 'BusinessProcess'
  | 'ApplicationComponent'
  | 'ApplicationService'
  | 'ApplicationInterface'
  | 'DataObject'
  | 'Node'
  | 'Device'
  | 'SystemSoftware'
  | 'TechnologyService'
  | 'CommunicationNetwork';

export type AmElemento = {
  id: string;
  nombre: string;
  tipo: AmTipo;
  capa: AmCapa;
  ref?: string;
  descripcion: string;
};

export const elementos: AmElemento[] = [
  /* Motivación */
  { id: 'STK-01', nombre: 'Cliente empresarial PYME', tipo: 'Stakeholder', capa: 'motivacion', ref: 'AC-01', descripcion: 'Empresa que contrata el servicio y exige visibilidad sobre su mercancía.' },
  { id: 'STK-02', nombre: 'Dirección de LogiFlow', tipo: 'Stakeholder', capa: 'motivacion', ref: 'AC-02', descripcion: 'Responsable del rumbo, del margen y de las decisiones de inversión.' },
  { id: 'STK-03', nombre: 'Aliados operativos', tipo: 'Stakeholder', capa: 'motivacion', ref: 'AC-05', descripcion: 'Transportadoras y operadores de HUB de cuya capacidad depende la promesa de servicio.' },
  { id: 'DRV-01', nombre: 'Crecimiento PYME sin infraestructura propia', tipo: 'Driver', capa: 'motivacion', descripcion: 'El mercado objetivo no puede ni quiere invertir en flota ni en bodegas.' },
  { id: 'DRV-02', nombre: 'Exigencia de visibilidad sobre la mercancía', tipo: 'Driver', capa: 'motivacion', descripcion: 'El cliente necesita saber dónde está su pedido sin depender de una llamada.' },
  { id: 'DRV-03', nombre: 'Costos dispersos y no medidos', tipo: 'Driver', capa: 'motivacion', descripcion: 'Sin dato único no es posible conocer el costo real ni el margen por servicio.' },
  { id: 'GOL-01', nombre: 'OE-01 Optimizar recolección, almacenamiento y distribución', tipo: 'Goal', capa: 'motivacion', ref: 'OE-01', descripcion: 'Reducir el tiempo de ciclo y el costo por pedido.' },
  { id: 'GOL-02', nombre: 'OE-02 Plataforma tecnológica centralizada', tipo: 'Goal', capa: 'motivacion', ref: 'OE-02', descripcion: 'Un solo sistema de registro para la operación logística.' },
  { id: 'GOL-03', nombre: 'OE-03 Trazabilidad y visibilidad', tipo: 'Goal', capa: 'motivacion', ref: 'OE-03', descripcion: 'Estado del pedido consultable y auditable en cada etapa.' },
  { id: 'GOL-04', nombre: 'OE-04 Satisfacción y fidelización', tipo: 'Goal', capa: 'motivacion', ref: 'OE-04', descripcion: 'Cumplimiento de la promesa de servicio y comunicación proactiva.' },
  { id: 'GOL-05', nombre: 'OE-05 Cobertura y relación con PYMES', tipo: 'Goal', capa: 'motivacion', ref: 'OE-05', descripcion: 'Más clientes activos y mayor profundidad de la relación.' },
  { id: 'REQ-01', nombre: 'Plataforma única de gestión', tipo: 'Requirement', capa: 'motivacion', descripcion: 'Los procesos deben ejecutarse sobre un sistema de registro compartido.' },
  { id: 'REQ-02', nombre: 'Registro de eventos del pedido', tipo: 'Requirement', capa: 'motivacion', descripcion: 'Cada cambio de estado debe quedar registrado con fecha, responsable y evidencia.' },
  { id: 'REQ-03', nombre: 'Consulta del cliente en línea', tipo: 'Requirement', capa: 'motivacion', descripcion: 'El cliente debe poder consultar el estado sin intermediación humana.' },
  { id: 'REQ-04', nombre: 'Política de seguridad y datos', tipo: 'Requirement', capa: 'motivacion', descripcion: 'Accesos individuales, cifrado y tratamiento lícito de datos personales.' },

  /* Negocio */
  { id: 'BA-01', nombre: 'Cliente empresarial', tipo: 'BusinessActor', capa: 'negocio', ref: 'AC-01', descripcion: 'Actor externo que solicita y recibe el servicio.' },
  { id: 'BA-02', nombre: 'Administrador', tipo: 'BusinessRole', capa: 'negocio', ref: 'AC-02', descripcion: 'Rol interno de dirección y aprobación.' },
  { id: 'BA-03', nombre: 'Analista de operaciones', tipo: 'BusinessRole', capa: 'negocio', ref: 'AC-03', descripcion: 'Rol que coordina el ciclo de cada pedido.' },
  { id: 'BA-04', nombre: 'Personal de bodega', tipo: 'BusinessRole', capa: 'negocio', ref: 'AC-04', descripcion: 'Rol operativo en el HUB.' },
  { id: 'BA-05', nombre: 'Proveedor de HUB', tipo: 'BusinessActor', capa: 'negocio', ref: 'AC-05', descripcion: 'Actor externo que aporta el almacenamiento.' },
  { id: 'BA-06', nombre: 'Empresa transportadora', tipo: 'BusinessActor', capa: 'negocio', ref: 'AC-06', descripcion: 'Actor externo que aporta el transporte.' },
  { id: 'BA-07', nombre: 'Conductor', tipo: 'BusinessRole', capa: 'negocio', ref: 'AC-07', descripcion: 'Rol que ejecuta la recolección o la entrega.' },
  { id: 'BA-08', nombre: 'Personal de soporte', tipo: 'BusinessRole', capa: 'negocio', ref: 'AC-08', descripcion: 'Rol interno de soporte tecnológico.' },
  { id: 'BS-01', nombre: 'Servicio de gestión logística integral', tipo: 'BusinessService', capa: 'negocio', descripcion: 'Servicio que recibe el cliente: un pedido coordinado de extremo a extremo.' },
  { id: 'BS-02', nombre: 'Servicio de consulta de estado', tipo: 'BusinessService', capa: 'negocio', descripcion: 'Servicio de información sobre el avance del pedido.' },
  { id: 'BP-01', nombre: 'PM-01 Solicitudes y validación', tipo: 'BusinessProcess', capa: 'negocio', ref: 'PM-01', descripcion: 'Convierte una solicitud en un pedido confirmado.' },
  { id: 'BP-02', nombre: 'PM-02 Recolección', tipo: 'BusinessProcess', capa: 'negocio', ref: 'PM-02', descripcion: 'Retira la mercancía en origen.' },
  { id: 'BP-03', nombre: 'PM-03 Recepción en HUB', tipo: 'BusinessProcess', capa: 'negocio', ref: 'PM-03', descripcion: 'Ingresa la mercancía al almacenamiento.' },
  { id: 'BP-04', nombre: 'PM-05 Preparación', tipo: 'BusinessProcess', capa: 'negocio', ref: 'PM-05', descripcion: 'Alista y empaca el pedido.' },
  { id: 'BP-05', nombre: 'PM-06 Transporte y entrega', tipo: 'BusinessProcess', capa: 'negocio', ref: 'PM-06', descripcion: 'Despacha, transporta y entrega con evidencia.' },
  { id: 'BP-06', nombre: 'PM-04 Control de inventario', tipo: 'BusinessProcess', capa: 'negocio', ref: 'PM-04', descripcion: 'Mantiene la exactitud del stock.' },

  /* Aplicación */
  { id: 'AC-CRM', nombre: 'CRM', tipo: 'ApplicationComponent', capa: 'aplicacion', ref: 'AP-01', descripcion: 'Cliente, historial y acuerdos comerciales.' },
  { id: 'AC-OMS', nombre: 'OMS', tipo: 'ApplicationComponent', capa: 'aplicacion', ref: 'AP-02', descripcion: 'Sistema dueño del pedido y de su ciclo de vida.' },
  { id: 'AC-WMS', nombre: 'WMS', tipo: 'ApplicationComponent', capa: 'aplicacion', ref: 'AP-03', descripcion: 'Inventario, ubicaciones y alistamiento.' },
  { id: 'AC-TMS', nombre: 'TMS', tipo: 'ApplicationComponent', capa: 'aplicacion', ref: 'AP-04', descripcion: 'Transporte, vehículo y ruta.' },
  { id: 'AC-TRZ', nombre: 'Seguimiento', tipo: 'ApplicationComponent', capa: 'aplicacion', ref: 'AP-05', descripcion: 'Eventos y línea de tiempo del pedido.' },
  { id: 'AC-FIN', nombre: 'Financiero', tipo: 'ApplicationComponent', capa: 'aplicacion', ref: 'AP-06', descripcion: 'Facturación, cartera y margen.' },
  { id: 'AC-WEB', nombre: 'Portal web', tipo: 'ApplicationComponent', capa: 'aplicacion', ref: 'AP-07', descripcion: 'Acceso único del cliente y del equipo interno.' },
  { id: 'AS-OMS', nombre: 'Servicio de pedidos', tipo: 'ApplicationService', capa: 'aplicacion', descripcion: 'API de creación, consulta y cambio de estado del pedido.' },
  { id: 'AS-TRZ', nombre: 'Servicio de trazabilidad', tipo: 'ApplicationService', capa: 'aplicacion', descripcion: 'API de registro y consulta de eventos del pedido.' },
  { id: 'AS-WMS', nombre: 'Servicio de inventario', tipo: 'ApplicationService', capa: 'aplicacion', descripcion: 'API de saldos, movimientos y alistamiento.' },
  { id: 'AS-TMS', nombre: 'Servicio de transporte', tipo: 'ApplicationService', capa: 'aplicacion', descripcion: 'API de órdenes de servicio, rutas y entregas.' },
  { id: 'AI-PORTAL', nombre: 'Interfaz del portal', tipo: 'ApplicationInterface', capa: 'aplicacion', descripcion: 'Punto de acceso HTTPS del portal del cliente.' },
  { id: 'AI-TRANSP', nombre: 'Interfaz de transportadora', tipo: 'ApplicationInterface', capa: 'aplicacion', descripcion: 'Contrato de intercambio con la API del proveedor.' },
  { id: 'DO-PEDIDO', nombre: 'Pedido', tipo: 'DataObject', capa: 'aplicacion', ref: 'EN-03', descripcion: 'Objeto de datos que atraviesa todos los componentes.' },
  { id: 'DO-INVENTARIO', nombre: 'Inventario', tipo: 'DataObject', capa: 'aplicacion', ref: 'EN-06', descripcion: 'Saldo y ubicación de la mercancía.' },
  { id: 'DO-EVENTO', nombre: 'Evento de seguimiento', tipo: 'DataObject', capa: 'aplicacion', ref: 'EN-12', descripcion: 'Registro inmutable del avance del pedido.' },

  /* Tecnología */
  { id: 'TN-01', nombre: 'WAF y CDN', tipo: 'TechnologyService', capa: 'tecnologia', descripcion: 'Protección perimetral y distribución de contenido.' },
  { id: 'TN-02', nombre: 'API Gateway', tipo: 'SystemSoftware', capa: 'tecnologia', descripcion: 'Exposición controlada de los servicios de aplicación.' },
  { id: 'TN-03', nombre: 'Clúster de contenedores', tipo: 'Node', capa: 'tecnologia', descripcion: 'Ejecuta los componentes de aplicación.' },
  { id: 'TN-04', nombre: 'Bus de eventos', tipo: 'SystemSoftware', capa: 'tecnologia', descripcion: 'Transporta eventos entre OMS, WMS, TMS y seguimiento.' },
  { id: 'TN-05', nombre: 'Base de datos gestionada', tipo: 'Node', capa: 'tecnologia', descripcion: 'Persistencia transaccional con réplica de lectura.' },
  { id: 'TN-06', nombre: 'Almacenamiento de objetos', tipo: 'Node', capa: 'tecnologia', descripcion: 'Evidencias, actas y documentos.' },
  { id: 'TN-07', nombre: 'Red privada (VPC)', tipo: 'CommunicationNetwork', capa: 'tecnologia', descripcion: 'Segmentación de red y control de tráfico interno.' },
  { id: 'TN-08', nombre: 'VPN sitio a sitio', tipo: 'CommunicationNetwork', capa: 'tecnologia', descripcion: 'Enlace cifrado con los HUB.' },
  { id: 'TN-09', nombre: 'Observabilidad', tipo: 'TechnologyService', capa: 'tecnologia', descripcion: 'Logs, métricas y alertas de la plataforma.' },
  { id: 'DEV-01', nombre: 'Dispositivo en HUB', tipo: 'Device', capa: 'tecnologia', descripcion: 'Terminal de lectura usado por el personal del operador.' },
  { id: 'DEV-02', nombre: 'Móvil del conductor', tipo: 'Device', capa: 'tecnologia', descripcion: 'Dispositivo con la aplicación de evidencia de entrega.' },
  { id: 'DEV-03', nombre: 'Equipo administrativo', tipo: 'Device', capa: 'tecnologia', descripcion: 'Puesto de trabajo del equipo interno.' },
];

export type AmRelacion = {
  from: string;
  to: string;
  tipo: 'influencia' | 'realización' | 'servicio' | 'asignación' | 'acceso' | 'composición';
  etiqueta?: string;
};

export type AmNodo = { id: string; x: number; y: number; w?: number; h?: number; nota?: string };

export type AmVista = {
  id: string;
  nombre: string;
  capa: AmCapa;
  preguntas: string;
  descripcion: string;
  comoLeer: string;
  ancho: number;
  alto: number;
  nodos: AmNodo[];
  relaciones: AmRelacion[];
  grupos?: Array<{ x: number; y: number; w: number; h: number; etiqueta: string }>;
};

export const vistas: AmVista[] = [
  {
    id: 'AM-01',
    nombre: 'Vista de motivación',
    capa: 'motivacion',
    preguntas: '¿Por qué existe la arquitectura y qué debe lograr?',
    descripcion:
      'Conecta a los interesados con los impulsores del cambio, los objetivos estratégicos y los requisitos que la solución debe satisfacer.',
    comoLeer:
      'Se lee de arriba hacia abajo. Los interesados (arriba) experimentan impulsores; esos impulsores explican los objetivos (centro); y cada objetivo se concreta en requisitos (abajo). Si un requisito no realiza ningún objetivo, no debería estar en el alcance.',
    ancho: 1160,
    alto: 600,
    nodos: [
      { id: 'STK-01', x: 60, y: 30, w: 300, h: 60 },
      { id: 'STK-02', x: 420, y: 30, w: 300, h: 60 },
      { id: 'STK-03', x: 800, y: 30, w: 300, h: 60 },
      { id: 'DRV-01', x: 60, y: 140, w: 320, h: 58 },
      { id: 'DRV-02', x: 420, y: 140, w: 320, h: 58 },
      { id: 'DRV-03', x: 780, y: 140, w: 320, h: 58 },
      { id: 'GOL-01', x: 20, y: 250, w: 208, h: 86 },
      { id: 'GOL-02', x: 248, y: 250, w: 208, h: 86 },
      { id: 'GOL-03', x: 476, y: 250, w: 208, h: 86 },
      { id: 'GOL-04', x: 704, y: 250, w: 208, h: 86 },
      { id: 'GOL-05', x: 932, y: 250, w: 208, h: 86 },
      { id: 'REQ-01', x: 60, y: 420, w: 240, h: 68 },
      { id: 'REQ-02', x: 330, y: 420, w: 240, h: 68 },
      { id: 'REQ-03', x: 600, y: 420, w: 240, h: 68 },
      { id: 'REQ-04', x: 870, y: 420, w: 240, h: 68 },
    ],
    relaciones: [
      { from: 'STK-01', to: 'DRV-01', tipo: 'influencia' },
      { from: 'STK-01', to: 'DRV-02', tipo: 'influencia' },
      { from: 'STK-02', to: 'DRV-03', tipo: 'influencia' },
      { from: 'STK-02', to: 'DRV-01', tipo: 'influencia' },
      { from: 'STK-03', to: 'DRV-01', tipo: 'influencia' },
      { from: 'DRV-01', to: 'GOL-01', tipo: 'influencia' },
      { from: 'DRV-01', to: 'GOL-05', tipo: 'influencia' },
      { from: 'DRV-02', to: 'GOL-03', tipo: 'influencia' },
      { from: 'DRV-02', to: 'GOL-04', tipo: 'influencia' },
      { from: 'DRV-03', to: 'GOL-02', tipo: 'influencia' },
      { from: 'DRV-03', to: 'GOL-01', tipo: 'influencia' },
      { from: 'GOL-02', to: 'REQ-01', tipo: 'realización' },
      { from: 'GOL-02', to: 'REQ-04', tipo: 'realización' },
      { from: 'GOL-03', to: 'REQ-02', tipo: 'realización' },
      { from: 'GOL-04', to: 'REQ-03', tipo: 'realización' },
      { from: 'GOL-05', to: 'REQ-01', tipo: 'realización' },
      { from: 'GOL-01', to: 'REQ-02', tipo: 'realización' },
    ],
  },
  {
    id: 'AM-02',
    nombre: 'Vista de negocio',
    capa: 'negocio',
    preguntas: '¿Quién ejecuta qué proceso y qué servicio recibe el cliente?',
    descripcion:
      'Muestra los actores y roles que participan, los procesos principales que ejecutan y el servicio de negocio que se entrega al cliente.',
    comoLeer:
      'Los actores y roles (arriba) se asignan a procesos (centro). Los procesos realizan el servicio de negocio (abajo), que es lo que percibe el cliente. Un proceso sin actor asignado es una promesa sin responsable.',
    ancho: 1160,
    alto: 590,
    nodos: [
      { id: 'BA-01', x: 20, y: 20, w: 250, h: 56 },
      { id: 'BA-02', x: 290, y: 20, w: 250, h: 56 },
      { id: 'BA-03', x: 560, y: 20, w: 250, h: 56 },
      { id: 'BA-08', x: 830, y: 20, w: 250, h: 56 },
      { id: 'BA-04', x: 20, y: 98, w: 250, h: 56 },
      { id: 'BA-05', x: 290, y: 98, w: 250, h: 56 },
      { id: 'BA-06', x: 560, y: 98, w: 250, h: 56 },
      { id: 'BA-07', x: 830, y: 98, w: 250, h: 56 },
      { id: 'BP-01', x: 20, y: 240, w: 172, h: 84 },
      { id: 'BP-02', x: 208, y: 240, w: 172, h: 84 },
      { id: 'BP-03', x: 396, y: 240, w: 172, h: 84 },
      { id: 'BP-06', x: 584, y: 240, w: 172, h: 84 },
      { id: 'BP-04', x: 772, y: 240, w: 172, h: 84 },
      { id: 'BP-05', x: 960, y: 240, w: 172, h: 84 },
      { id: 'BS-01', x: 330, y: 420, w: 300, h: 62 },
      { id: 'BS-02', x: 700, y: 420, w: 240, h: 62 },
    ],
    relaciones: [
      { from: 'BA-01', to: 'BP-01', tipo: 'asignación' },
      { from: 'BA-01', to: 'BP-05', tipo: 'asignación' },
      { from: 'BA-02', to: 'BP-01', tipo: 'asignación' },
      { from: 'BA-03', to: 'BP-01', tipo: 'asignación' },
      { from: 'BA-03', to: 'BP-02', tipo: 'asignación' },
      { from: 'BA-03', to: 'BP-05', tipo: 'asignación' },
      { from: 'BA-04', to: 'BP-03', tipo: 'asignación' },
      { from: 'BA-04', to: 'BP-04', tipo: 'asignación' },
      { from: 'BA-04', to: 'BP-06', tipo: 'asignación' },
      { from: 'BA-05', to: 'BP-03', tipo: 'asignación' },
      { from: 'BA-06', to: 'BP-02', tipo: 'asignación' },
      { from: 'BA-06', to: 'BP-05', tipo: 'asignación' },
      { from: 'BA-07', to: 'BP-02', tipo: 'asignación' },
      { from: 'BA-07', to: 'BP-05', tipo: 'asignación' },
      { from: 'BA-08', to: 'BP-01', tipo: 'asignación' },
      { from: 'BP-01', to: 'BS-01', tipo: 'realización' },
      { from: 'BP-02', to: 'BS-01', tipo: 'realización' },
      { from: 'BP-03', to: 'BS-01', tipo: 'realización' },
      { from: 'BP-04', to: 'BS-01', tipo: 'realización' },
      { from: 'BP-05', to: 'BS-01', tipo: 'realización' },
      { from: 'BP-05', to: 'BS-02', tipo: 'realización' },
    ],
  },
  {
    id: 'AM-03',
    nombre: 'Vista de aplicación',
    capa: 'aplicacion',
    preguntas: '¿Qué componentes existen, qué servicios exponen y cómo se sirven entre sí?',
    descripcion:
      'Delimita la responsabilidad de cada sistema, los servicios de aplicación que publica y las interfaces por las que se integra.',
    comoLeer:
      'Cada componente (caja) publica servicios (óvalo) que otros componentes consumen. La flecha de servicio indica dependencia, no flujo de datos: apunta al componente que presta el servicio. El portal no contiene lógica de negocio: solo consume servicios.',
    ancho: 1160,
    alto: 620,
    nodos: [
      { id: 'AI-PORTAL', x: 830, y: 16, w: 220, h: 46 },
      { id: 'AC-WEB', x: 830, y: 86, w: 220, h: 66 },
      { id: 'AC-CRM', x: 20, y: 200, w: 168, h: 66 },
      { id: 'AC-OMS', x: 210, y: 200, w: 168, h: 66 },
      { id: 'AC-WMS', x: 400, y: 200, w: 168, h: 66 },
      { id: 'AC-TMS', x: 590, y: 200, w: 168, h: 66 },
      { id: 'AC-TRZ', x: 780, y: 200, w: 168, h: 66 },
      { id: 'AC-FIN', x: 970, y: 200, w: 168, h: 66 },
      { id: 'AS-OMS', x: 210, y: 316, w: 168, h: 44 },
      { id: 'AS-WMS', x: 400, y: 316, w: 168, h: 44 },
      { id: 'AS-TMS', x: 590, y: 316, w: 168, h: 44 },
      { id: 'AS-TRZ', x: 780, y: 316, w: 168, h: 44 },
      { id: 'DO-PEDIDO', x: 210, y: 430, w: 168, h: 46 },
      { id: 'DO-INVENTARIO', x: 400, y: 430, w: 168, h: 46 },
      { id: 'DO-EVENTO', x: 780, y: 430, w: 168, h: 46 },
      { id: 'AI-TRANSP', x: 590, y: 430, w: 168, h: 46 },
      { id: 'TN-04', x: 210, y: 530, w: 168, h: 44, nota: 'infraestructura' },
    ],
    relaciones: [
      { from: 'AC-WEB', to: 'AI-PORTAL', tipo: 'composición' },
      { from: 'AC-WEB', to: 'AS-OMS', tipo: 'servicio' },
      { from: 'AC-WEB', to: 'AS-TRZ', tipo: 'servicio' },
      { from: 'AC-OMS', to: 'AS-OMS', tipo: 'realización' },
      { from: 'AC-WMS', to: 'AS-WMS', tipo: 'realización' },
      { from: 'AC-TMS', to: 'AS-TMS', tipo: 'realización' },
      { from: 'AC-TRZ', to: 'AS-TRZ', tipo: 'realización' },
      { from: 'AC-OMS', to: 'AS-WMS', tipo: 'servicio' },
      { from: 'AC-OMS', to: 'AS-TMS', tipo: 'servicio' },
      { from: 'AC-TMS', to: 'AS-TRZ', tipo: 'servicio' },
      { from: 'AC-WMS', to: 'AS-TRZ', tipo: 'servicio' },
      { from: 'AC-TMS', to: 'AI-TRANSP', tipo: 'composición' },
      { from: 'AS-OMS', to: 'DO-PEDIDO', tipo: 'acceso' },
      { from: 'AS-WMS', to: 'DO-INVENTARIO', tipo: 'acceso' },
      { from: 'AS-TRZ', to: 'DO-EVENTO', tipo: 'acceso' },
      { from: 'AC-OMS', to: 'AC-CRM', tipo: 'servicio', etiqueta: 'cliente' },
      { from: 'AC-OMS', to: 'AC-FIN', tipo: 'servicio', etiqueta: 'facturación' },
    ],
  },
  {
    id: 'AM-04',
    nombre: 'Vista de tecnología',
    capa: 'tecnologia',
    preguntas: '¿Sobre qué infraestructura se ejecutan los servicios y cómo se protege?',
    descripcion:
      'Presenta la plataforma de ejecución, la red segmentada, los servicios de datos y los dispositivos de borde que participan en la operación.',
    comoLeer:
      'El borde (arriba) filtra y distribuye. Dentro de la red privada se ubican cómputo, integración y datos. Los dispositivos de campo (abajo) se conectan mediante red cifrada. Ningún dispositivo de campo accede directamente a la base de datos.',
    ancho: 1160,
    alto: 640,
    grupos: [
      { x: 40, y: 120, w: 1080, h: 400, etiqueta: 'Red privada virtual · subredes segmentadas' },
    ],
    nodos: [
      { id: 'TN-01', x: 430, y: 26, w: 300, h: 54 },
      { id: 'TN-02', x: 60, y: 168, w: 200, h: 58 },
      { id: 'TN-03', x: 290, y: 168, w: 240, h: 120 },
      { id: 'TN-04', x: 560, y: 168, w: 220, h: 58 },
      { id: 'TN-09', x: 810, y: 168, w: 220, h: 58 },
      { id: 'TN-05', x: 60, y: 360, w: 240, h: 70 },
      { id: 'TN-06', x: 330, y: 360, w: 220, h: 70 },
      { id: 'TN-07', x: 580, y: 360, w: 190, h: 70 },
      { id: 'TN-08', x: 800, y: 360, w: 220, h: 70 },
      { id: 'DEV-01', x: 100, y: 560, w: 240, h: 56 },
      { id: 'DEV-02', x: 400, y: 560, w: 240, h: 56 },
      { id: 'DEV-03', x: 700, y: 560, w: 240, h: 56 },
    ],
    relaciones: [
      { from: 'TN-01', to: 'TN-02', tipo: 'servicio' },
      { from: 'TN-02', to: 'TN-03', tipo: 'servicio' },
      { from: 'TN-03', to: 'TN-04', tipo: 'servicio' },
      { from: 'TN-03', to: 'TN-05', tipo: 'servicio' },
      { from: 'TN-03', to: 'TN-06', tipo: 'servicio' },
      { from: 'DEV-01', to: 'TN-08', tipo: 'servicio' },
      { from: 'DEV-02', to: 'TN-01', tipo: 'servicio' },
      { from: 'DEV-03', to: 'TN-01', tipo: 'servicio' },
      { from: 'TN-08', to: 'TN-03', tipo: 'servicio' },
      { from: 'TN-09', to: 'TN-03', tipo: 'servicio' },
    ],
  },
  {
    id: 'AM-05',
    nombre: 'Vista de realización extremo a extremo',
    capa: 'aplicacion',
    preguntas: '¿Cómo se convierte un objetivo estratégico en un componente técnico concreto?',
    descripcion:
      'Traza una sola cadena completa: el objetivo de trazabilidad, el requisito que lo concreta, el proceso que lo ejecuta, el servicio de aplicación que lo soporta, el componente que lo implementa y la tecnología que lo sostiene.',
    comoLeer:
      'Cada nivel realiza al superior. Si se elimina un eslabón, el objetivo deja de cumplirse. Esta vista es la prueba de que la arquitectura no es una colección de diagramas: es una cadena de dependencias verificable.',
    ancho: 1160,
    alto: 700,
    nodos: [
      { id: 'GOL-03', x: 380, y: 20, w: 400, h: 62 },
      { id: 'REQ-02', x: 380, y: 118, w: 400, h: 58 },
      { id: 'BP-05', x: 380, y: 212, w: 400, h: 62 },
      { id: 'AS-TRZ', x: 380, y: 310, w: 400, h: 54 },
      { id: 'AC-TRZ', x: 380, y: 400, w: 400, h: 58 },
      { id: 'TN-04', x: 380, y: 494, w: 400, h: 54 },
      { id: 'TN-05', x: 380, y: 584, w: 400, h: 58 },
    ],
    relaciones: [
      { from: 'REQ-02', to: 'GOL-03', tipo: 'realización' },
      { from: 'BP-05', to: 'REQ-02', tipo: 'realización' },
      { from: 'AS-TRZ', to: 'BP-05', tipo: 'servicio' },
      { from: 'AC-TRZ', to: 'AS-TRZ', tipo: 'realización' },
      { from: 'TN-04', to: 'AC-TRZ', tipo: 'servicio' },
      { from: 'TN-05', to: 'AC-TRZ', tipo: 'servicio' },
    ],
  },
];

export const elementoPorId = (id: string) => elementos.find((e) => e.id === id);

export const vistaPorId = (id: string) => vistas.find((v) => v.id === id);

/** Etiqueta legible del tipo ArchiMate para la interfaz. */
export const etiquetaTipo: Record<AmTipo, string> = {
  Stakeholder: 'Stakeholder',
  Driver: 'Driver',
  Goal: 'Goal',
  Requirement: 'Requirement',
  BusinessActor: 'Business Actor',
  BusinessRole: 'Business Role',
  BusinessService: 'Business Service',
  BusinessProcess: 'Business Process',
  ApplicationComponent: 'Application Component',
  ApplicationService: 'Application Service',
  ApplicationInterface: 'Application Interface',
  DataObject: 'Data Object',
  Node: 'Node',
  Device: 'Device',
  SystemSoftware: 'System Software',
  TechnologyService: 'Technology Service',
  CommunicationNetwork: 'Communication Network',
};

export const colorTipo: Record<AmCapa, { borde: string; fondo: string; texto: string }> = {
  motivacion: { borde: '#b8831f', fondo: '#fdf5e5', texto: '#7a5410' },
  negocio: { borde: '#087e8b', fondo: '#eaf6f7', texto: '#06606a' },
  aplicacion: { borde: '#5560ad', fondo: '#eef0fb', texto: '#3d478c' },
  tecnologia: { borde: '#102b46', fondo: '#e9eef3', texto: '#102b46' },
};
