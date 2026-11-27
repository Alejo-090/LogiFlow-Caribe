/**
 * Datos simulados del prototipo navegable.
 *
 * No es una fuente de verdad de la arquitectura: es un escenario de demostración
 * que reutiliza los identificadores de los archivos `content/`. Toda pantalla
 * declara su trazabilidad para que la maqueta quede subordinada al modelo.
 */

export type RolId = 'cliente' | 'analista' | 'bodega' | 'direccion';

export type PantallaId =
  | 'portal-cliente'
  | 'consola'
  | 'detalle'
  | 'wms'
  | 'tms'
  | 'tablero';

export type Prioridad = 'Normal' | 'Alta' | 'Crítica';

export type EstadoPedido =
  | 'Registrado'
  | 'Validado'
  | 'Recolectado'
  | 'En HUB'
  | 'Alistado'
  | 'En ruta'
  | 'Entregado'
  | 'Novedad';

export type TipoEvento = 'info' | 'avance' | 'alerta';

export type EventoPedido = {
  id: string;
  fecha: string;
  titulo: string;
  detalle: string;
  responsable: string;
  tipo: TipoEvento;
};

export type LineaPedido = {
  sku: string;
  descripcion: string;
  cantidad: number;
  alistadas: number;
};

export type PedidoDemo = {
  radicado: string;
  clienteId: string;
  cliente: string;
  servicio: string;
  origen: string;
  destino: string;
  prioridad: Prioridad;
  pesoKg: number;
  fechaSolicitud: string;
  fechaCompromiso: string;
  fechaEntrega?: string;
  estado: EstadoPedido;
  estadoPrevio?: EstadoPedido;
  hub: string;
  transportadora?: string;
  vehiculo?: string;
  ruta?: string;
  evidencia?: string;
  novedad?: string;
  lineas: LineaPedido[];
  eventos: EventoPedido[];
};

export type StockItem = {
  sku: string;
  descripcion: string;
  hub: string;
  ubicacion: string;
  disponible: number;
  reservado: number;
  minimo: number;
};

export type Movimiento = {
  id: string;
  fecha: string;
  tipo: 'Recepción' | 'Alistamiento' | 'Ajuste';
  sku: string;
  hub: string;
  cantidad: number;
  responsable: string;
};

export type SolicitudInput = {
  clienteId: string;
  servicio: string;
  origen: string;
  destino: string;
  prioridad: Prioridad;
  pesoKg: number;
  fechaCompromiso: string;
  lineas: Array<{ sku: string; cantidad: number }>;
};

export type TrazabilidadPantalla = {
  aplicaciones: string[];
  procesos: string[];
  entidades: string[];
  objetivos: string[];
  nota: string;
};

/* ── Catálogos de la simulación ──────────────────────────────── */

export const roles: Array<{
  id: RolId;
  nombre: string;
  actor: string;
  inicio: PantallaId;
  descripcion: string;
}> = [
  {
    id: 'cliente',
    nombre: 'Cliente',
    actor: 'AC-01',
    inicio: 'portal-cliente',
    descripcion: 'Radica una solicitud y consulta el estado de sus pedidos.',
  },
  {
    id: 'analista',
    nombre: 'Analista',
    actor: 'AC-03',
    inicio: 'consola',
    descripcion: 'Valida pedidos, coordina la operación y gestiona novedades.',
  },
  {
    id: 'bodega',
    nombre: 'Bodega / HUB',
    actor: 'AC-04',
    inicio: 'wms',
    descripcion: 'Recibe mercancía, controla stock y alista pedidos.',
  },
  {
    id: 'direccion',
    nombre: 'Dirección',
    actor: 'AC-02',
    inicio: 'tablero',
    descripcion: 'Supervisa indicadores, cumplimiento y brechas.',
  },
];

export const pantallas: Array<{
  id: PantallaId;
  nombre: string;
  descripcion: string;
}> = [
  { id: 'portal-cliente', nombre: 'Portal del cliente', descripcion: 'Solicitud y seguimiento' },
  { id: 'consola', nombre: 'Consola operativa', descripcion: 'Bandeja y alertas' },
  { id: 'detalle', nombre: 'Detalle del pedido', descripcion: 'OMS · ciclo de vida' },
  { id: 'wms', nombre: 'Inventario', descripcion: 'WMS · HUB y stock' },
  { id: 'tms', nombre: 'Transporte', descripcion: 'TMS · rutas y entrega' },
  { id: 'tablero', nombre: 'Tablero directivo', descripcion: 'Indicadores y brechas' },
];

export const clientes = [
  { id: 'CLI-01', nombre: 'Distribuidora Costa Azul', nit: '901.245.318', contacto: 'María Ospina', ciudad: 'Barranquilla' },
  { id: 'CLI-02', nombre: 'Alimentos del Caribe S.A.S.', nit: '901.118.704', contacto: 'Javier Méndez', ciudad: 'Cartagena' },
  { id: 'CLI-03', nombre: 'Farmacia Nueva Esperanza', nit: '899.994.021', contacto: 'Lucía Fontalvo', ciudad: 'Santa Marta' },
  { id: 'CLI-04', nombre: 'Textiles La Arenosa', nit: '901.402.665', contacto: 'Andrés Díaz', ciudad: 'Barranquilla' },
];

export const productos = [
  { sku: 'SKU-1001', descripcion: 'Caja de bebida 330 ml · 24 und', unidad: 'Caja' },
  { sku: 'SKU-1002', descripcion: 'Paquete de alimentos no perecibles', unidad: 'Paquete' },
  { sku: 'SKU-1003', descripcion: 'Caja farmacéutica temperatura controlada', unidad: 'Caja' },
  { sku: 'SKU-1004', descripcion: 'Rollo de textil empaquetado', unidad: 'Rollo' },
  { sku: 'SKU-1005', descripcion: 'Pallet de artículos de aseo', unidad: 'Pallet' },
];

export const hubs = [
  { id: 'HUB-01', nombre: 'HUB Barranquilla', ubicacion: 'Zona industrial · Barranquilla' },
  { id: 'HUB-02', nombre: 'HUB Cartagena', ubicacion: 'Mamonal · Cartagena' },
  { id: 'HUB-03', nombre: 'HUB Santa Marta', ubicacion: 'Zona portuaria · Santa Marta' },
];

export const transportistas = [
  { id: 'TR-01', nombre: 'TransCaribe S.A.S.', vehiculos: ['TL-204', 'TL-311', 'TL-428'] },
  { id: 'TR-02', nombre: 'Ruta Costa', vehiculos: ['RC-118', 'RC-225'] },
  { id: 'TR-03', nombre: 'Express del Norte', vehiculos: ['EN-092', 'EN-147'] },
];

export const servicios = [
  'Recolección y entrega',
  'Almacenamiento y distribución',
  'Servicio integral',
];

export const estadosOrden: EstadoPedido[] = [
  'Registrado',
  'Validado',
  'Recolectado',
  'En HUB',
  'Alistado',
  'En ruta',
  'Entregado',
];

export const transiciones: Record<EstadoPedido, EstadoPedido | null> = {
  Registrado: 'Validado',
  Validado: 'Recolectado',
  Recolectado: 'En HUB',
  'En HUB': 'Alistado',
  Alistado: 'En ruta',
  'En ruta': 'Entregado',
  Entregado: null,
  Novedad: null,
};

/* ── Trazabilidad de cada pantalla ───────────────────────────── */

export const trazabilidad: Record<PantallaId, TrazabilidadPantalla> = {
  'portal-cliente': {
    aplicaciones: ['AP-07', 'AP-01', 'AP-02', 'AP-05'],
    procesos: ['PM-01', 'PM-06'],
    entidades: ['EN-01', 'EN-03', 'EN-12'],
    objetivos: ['OE-03', 'OE-04'],
    nota: 'El portal consume servicios del OMS y de trazabilidad; no duplica la definición del pedido.',
  },
  consola: {
    aplicaciones: ['AP-02', 'AP-07', 'AP-05'],
    procesos: ['PM-01', 'PM-02', 'PM-06'],
    entidades: ['EN-03', 'EN-15', 'EN-12'],
    objetivos: ['OE-01', 'OE-02'],
    nota: 'Una sola versión del pedido para analista, bodega y dirección.',
  },
  detalle: {
    aplicaciones: ['AP-02', 'AP-05'],
    procesos: ['PM-01', 'PM-05', 'PM-06', 'PA-04'],
    entidades: ['EN-03', 'EN-15', 'EN-12', 'EN-13'],
    objetivos: ['OE-02', 'OE-03'],
    nota: 'Cada cambio de estado genera un evento con fecha, responsable y evidencia.',
  },
  wms: {
    aplicaciones: ['AP-03', 'AP-02'],
    procesos: ['PM-03', 'PM-04', 'PM-05'],
    entidades: ['EN-05', 'EN-06', 'EN-07', 'EN-04'],
    objetivos: ['OE-01', 'OE-03'],
    nota: 'El WMS es dueño del inventario; el OMS conserva el estado del pedido.',
  },
  tms: {
    aplicaciones: ['AP-04', 'AP-05', 'AP-02'],
    procesos: ['PM-02', 'PM-06'],
    entidades: ['EN-09', 'EN-10', 'EN-11', 'EN-08'],
    objetivos: ['OE-01', 'OE-03'],
    nota: 'Transportadora y conductor son externos: el intercambio se hace por servicios, no por archivos.',
  },
  tablero: {
    aplicaciones: ['AP-06', 'AP-07', 'AP-02', 'AP-05'],
    procesos: ['PE-01', 'PA-04', 'PM-06'],
    entidades: ['EN-03', 'EN-12', 'EN-14'],
    objetivos: ['OE-01', 'OE-02', 'OE-03', 'OE-04', 'OE-05'],
    nota: 'Los valores se calculan con los pedidos de la simulación; no son indicadores reales.',
  },
};

/* ── Utilidades puras ────────────────────────────────────────── */

let contadorEventos = 0;

function idEvento(): string {
  contadorEventos += 1;
  return `EV-${String(contadorEventos).padStart(4, '0')}`;
}

function dos(n: number): string {
  return String(n).padStart(2, '0');
}

export function horaActual(): string {
  const d = new Date();
  return `${dos(d.getDate())}/${dos(d.getMonth() + 1)}/${d.getFullYear()} ${dos(d.getHours())}:${dos(d.getMinutes())}`;
}

export function fechaISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
}

export function crearEvento(
  titulo: string,
  detalle: string,
  responsable: string,
  tipo: TipoEvento = 'avance',
): EventoPedido {
  return { id: idEvento(), fecha: horaActual(), titulo, detalle, responsable, tipo };
}

export const responsableEstado: Record<EstadoPedido, string> = {
  Registrado: 'Cliente · AC-01',
  Validado: 'Analista · AC-03',
  Recolectado: 'Conductor · AC-07',
  'En HUB': 'Bodega · AC-04',
  Alistado: 'Bodega · AC-04',
  'En ruta': 'Analista · AC-03',
  Entregado: 'Conductor · AC-07',
  Novedad: 'Analista · AC-03',
};

export function siguienteRadicado(cantidad: number): string {
  return `LF-2026-${String(142 + cantidad).padStart(4, '0')}`;
}

export function crearPedidoDemo(input: SolicitudInput, radicado: string): PedidoDemo {
  const cliente = clientes.find((c) => c.id === input.clienteId) ?? clientes[0];
  return {
    radicado,
    clienteId: cliente.id,
    cliente: cliente.nombre,
    servicio: input.servicio,
    origen: input.origen,
    destino: input.destino,
    prioridad: input.prioridad,
    pesoKg: input.pesoKg,
    fechaSolicitud: fechaISO(),
    fechaCompromiso: input.fechaCompromiso,
    estado: 'Registrado',
    hub: hubs[0].nombre,
    lineas: input.lineas.map((linea) => {
      const producto = productos.find((p) => p.sku === linea.sku) ?? productos[0];
      return {
        sku: producto.sku,
        descripcion: producto.descripcion,
        cantidad: linea.cantidad,
        alistadas: 0,
      };
    }),
    eventos: [
      crearEvento(
        'Solicitud recibida en el portal',
        `Radicado ${radicado} · ${input.servicio}. Pendiente de validación por el analista.`,
        'Cliente · AC-01',
        'info',
      ),
    ],
  };
}

export function determinarPrioridad(estado: EstadoPedido, entrega?: string, compromiso?: string): 'ok' | 'riesgo' | 'alerta' {
  if (estado === 'Novedad') return 'alerta';
  if (estado === 'Entregado' && entrega && compromiso && entrega > compromiso) return 'alerta';
  if (estado === 'Entregado' || estado === 'En ruta') return 'ok';
  if (compromiso && compromiso <= '2026-11-29') return 'riesgo';
  return 'ok';
}

/* ── Estado inicial de la demostración ───────────────────────── */

function ev(fecha: string, titulo: string, detalle: string, responsable: string, tipo: TipoEvento = 'avance'): EventoPedido {
  contadorEventos += 1;
  return { id: `EV-${String(contadorEventos).padStart(4, '0')}`, fecha, titulo, detalle, responsable, tipo };
}

export const pedidosIniciales: PedidoDemo[] = [
  {
    radicado: 'LF-2026-0142',
    clienteId: 'CLI-01',
    cliente: 'Distribuidora Costa Azul',
    servicio: 'Servicio integral',
    origen: 'Calle 30 # 41-18 · Barranquilla',
    destino: 'Centro comercial Portal del Sol · Sincelejo',
    prioridad: 'Alta',
    pesoKg: 840,
    fechaSolicitud: '2026-11-24',
    fechaCompromiso: '2026-11-28',
    estado: 'En ruta',
    hub: 'HUB Barranquilla',
    transportadora: 'TransCaribe S.A.S.',
    vehiculo: 'TL-204',
    ruta: 'BAQ → SUQ · 310 km',
    lineas: [
      { sku: 'SKU-1001', descripcion: 'Caja de bebida 330 ml · 24 und', cantidad: 40, alistadas: 40 },
      { sku: 'SKU-1005', descripcion: 'Pallet de artículos de aseo', cantidad: 6, alistadas: 6 },
    ],
    eventos: [
      ev('24/11/2026 08:12', 'Solicitud recibida en el portal', 'Radicado LF-2026-0142 · servicio integral.', 'Cliente · AC-01', 'info'),
      ev('24/11/2026 10:40', 'Solicitud validada', 'Datos completos; fecha compromiso confirmada.', 'Analista · AC-03'),
      ev('25/11/2026 07:30', 'Mercancía recolectada', 'Acta de recolección firmada en origen.', 'Conductor · AC-07'),
      ev('25/11/2026 14:05', 'Ingreso al HUB', 'Ubicación A-12 · HUB Barranquilla.', 'Bodega · AC-04'),
      ev('26/11/2026 11:20', 'Pedido alistado', '46 unidades verificadas por escaneo.', 'Bodega · AC-04'),
      ev('27/11/2026 06:45', 'Despacho en ruta', 'Vehículo TL-204 · TransCaribe S.A.S.', 'Analista · AC-03'),
    ],
  },
  {
    radicado: 'LF-2026-0143',
    clienteId: 'CLI-02',
    cliente: 'Alimentos del Caribe S.A.S.',
    servicio: 'Almacenamiento y distribución',
    origen: 'Zona industrial · Cartagena',
    destino: 'Plaza de mercado central · Montería',
    prioridad: 'Normal',
    pesoKg: 1260,
    fechaSolicitud: '2026-11-25',
    fechaCompromiso: '2026-11-30',
    estado: 'En HUB',
    hub: 'HUB Cartagena',
    lineas: [
      { sku: 'SKU-1002', descripcion: 'Paquete de alimentos no perecibles', cantidad: 120, alistadas: 0 },
    ],
    eventos: [
      ev('25/11/2026 09:10', 'Solicitud recibida en el portal', 'Radicado LF-2026-0143.', 'Cliente · AC-01', 'info'),
      ev('25/11/2026 11:35', 'Solicitud validada', 'Servicio de almacenamiento y distribución.', 'Analista · AC-03'),
      ev('26/11/2026 08:20', 'Mercancía recolectada', 'Acta de recolección 0143 registrada.', 'Conductor · AC-07'),
      ev('26/11/2026 16:50', 'Ingreso al HUB', 'Ubicación B-04 · HUB Cartagena.', 'Bodega · AC-04'),
    ],
  },
  {
    radicado: 'LF-2026-0144',
    clienteId: 'CLI-03',
    cliente: 'Farmacia Nueva Esperanza',
    servicio: 'Recolección y entrega',
    origen: 'Cra. 4 # 22-11 · Santa Marta',
    destino: 'Hospital local · Ciénaga',
    prioridad: 'Crítica',
    pesoKg: 96,
    fechaSolicitud: '2026-11-26',
    fechaCompromiso: '2026-11-27',
    estado: 'Novedad',
    estadoPrevio: 'Recolectado',
    novedad: 'Conductor reporta cierre vial en la ruta hacia Ciénaga.',
    hub: 'HUB Santa Marta',
    transportadora: 'Express del Norte',
    vehiculo: 'EN-092',
    ruta: 'SMT → CIE · 42 km',
    lineas: [
      { sku: 'SKU-1003', descripcion: 'Caja farmacéutica temperatura controlada', cantidad: 18, alistadas: 0 },
    ],
    eventos: [
      ev('26/11/2026 07:05', 'Solicitud recibida en el portal', 'Radicado LF-2026-0144 · prioridad crítica.', 'Cliente · AC-01', 'info'),
      ev('26/11/2026 08:15', 'Solicitud validada', 'Requiere cadena de frío; condición confirmada.', 'Analista · AC-03'),
      ev('27/11/2026 05:50', 'Mercancía recolectada', 'Temperatura registrada dentro del rango.', 'Conductor · AC-07'),
      ev('27/11/2026 07:25', 'Novedad registrada', 'Cierre vial en la ruta hacia Ciénaga.', 'Conductor · AC-07', 'alerta'),
    ],
  },
  {
    radicado: 'LF-2026-0145',
    clienteId: 'CLI-04',
    cliente: 'Textiles La Arenosa',
    servicio: 'Servicio integral',
    origen: 'Calle 17 # 28-04 · Barranquilla',
    destino: 'Centro de distribución · Valledupar',
    prioridad: 'Normal',
    pesoKg: 520,
    fechaSolicitud: '2026-11-23',
    fechaCompromiso: '2026-11-26',
    fechaEntrega: '2026-11-26',
    estado: 'Entregado',
    hub: 'HUB Barranquilla',
    transportadora: 'Ruta Costa',
    vehiculo: 'RC-118',
    ruta: 'BAQ → VUP · 210 km',
    evidencia: 'Acta firmada + registro fotográfico EV-0145',
    lineas: [
      { sku: 'SKU-1004', descripcion: 'Rollo de textil empaquetado', cantidad: 32, alistadas: 32 },
    ],
    eventos: [
      ev('23/11/2026 10:02', 'Solicitud recibida en el portal', 'Radicado LF-2026-0145.', 'Cliente · AC-01', 'info'),
      ev('23/11/2026 12:20', 'Solicitud validada', 'Datos verificados por el analista.', 'Analista · AC-03'),
      ev('24/11/2026 07:40', 'Mercancía recolectada', 'Acta de recolección firmada.', 'Conductor · AC-07'),
      ev('24/11/2026 15:10', 'Ingreso al HUB', 'Ubicación C-07 · HUB Barranquilla.', 'Bodega · AC-04'),
      ev('25/11/2026 10:30', 'Pedido alistado', '32 rollos verificados por escaneo.', 'Bodega · AC-04'),
      ev('25/11/2026 18:15', 'Despacho en ruta', 'Vehículo RC-118 · Ruta Costa.', 'Analista · AC-03'),
      ev('26/11/2026 13:05', 'Entrega confirmada', 'Acta firmada y evidencia fotográfica cargada.', 'Conductor · AC-07'),
    ],
  },
  {
    radicado: 'LF-2026-0146',
    clienteId: 'CLI-01',
    cliente: 'Distribuidora Costa Azul',
    servicio: 'Recolección y entrega',
    origen: 'Cra. 51 # 63-22 · Barranquilla',
    destino: 'Zona comercial · Santa Marta',
    prioridad: 'Normal',
    pesoKg: 310,
    fechaSolicitud: '2026-11-27',
    fechaCompromiso: '2026-11-29',
    estado: 'Registrado',
    hub: 'HUB Barranquilla',
    lineas: [
      { sku: 'SKU-1001', descripcion: 'Caja de bebida 330 ml · 24 und', cantidad: 24, alistadas: 0 },
    ],
    eventos: [
      ev('27/11/2026 09:18', 'Solicitud recibida en el portal', 'Radicado LF-2026-0146 · pendiente de validación.', 'Cliente · AC-01', 'info'),
    ],
  },
];

export const inventarioInicial: StockItem[] = [
  { sku: 'SKU-1001', descripcion: 'Caja de bebida 330 ml · 24 und', hub: 'HUB Barranquilla', ubicacion: 'A-12', disponible: 180, reservado: 40, minimo: 60 },
  { sku: 'SKU-1001', descripcion: 'Caja de bebida 330 ml · 24 und', hub: 'HUB Cartagena', ubicacion: 'A-03', disponible: 42, reservado: 10, minimo: 60 },
  { sku: 'SKU-1002', descripcion: 'Paquete de alimentos no perecibles', hub: 'HUB Cartagena', ubicacion: 'B-04', disponible: 96, reservado: 120, minimo: 80 },
  { sku: 'SKU-1003', descripcion: 'Caja farmacéutica temperatura controlada', hub: 'HUB Santa Marta', ubicacion: 'C-02', disponible: 24, reservado: 18, minimo: 30 },
  { sku: 'SKU-1004', descripcion: 'Rollo de textil empaquetado', hub: 'HUB Barranquilla', ubicacion: 'C-07', disponible: 64, reservado: 32, minimo: 25 },
  { sku: 'SKU-1005', descripcion: 'Pallet de artículos de aseo', hub: 'HUB Barranquilla', ubicacion: 'D-01', disponible: 14, reservado: 6, minimo: 20 },
  { sku: 'SKU-1005', descripcion: 'Pallet de artículos de aseo', hub: 'HUB Cartagena', ubicacion: 'D-05', disponible: 38, reservado: 0, minimo: 20 },
];

export const movimientosIniciales: Movimiento[] = [
  { id: 'MV-0001', fecha: '26/11/2026 16:50', tipo: 'Recepción', sku: 'SKU-1002', hub: 'HUB Cartagena', cantidad: 120, responsable: 'Bodega · AC-04' },
  { id: 'MV-0002', fecha: '25/11/2026 14:05', tipo: 'Recepción', sku: 'SKU-1001', hub: 'HUB Barranquilla', cantidad: 60, responsable: 'Bodega · AC-04' },
];

export const avisoPermanente =
  'PROTOTIPO ACADÉMICO · DATOS SIMULADOS · NO ES UN SISTEMA EN PRODUCCIÓN';
