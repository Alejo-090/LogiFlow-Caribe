/**
 * Capa Aplicaciones — sistemas propuestos, sus módulos e integraciones.
 * IMPORTANTE: todos los sistemas son PROPUESTOS. El estado actual describe
 * el mecanismo con el que la operación se ejecuta hoy.
 */

export type Modulo = {
  nombre: string;
  descripcion: string;
  procesos: string[];
};

export type Aplicacion = {
  id: string;
  sigla: string;
  nombre: string;
  proposito: string;
  estadoActual: string;
  criticidad: 'alta' | 'media' | 'baja';
  fase: string;
  modulos: Modulo[];
  usuarios: string[];
  procesos: string[];
  entidades: string[];
  objetivoIds: string[];
  brechas: string[];
  decision: string;
};

export const aplicaciones: Aplicacion[] = [
  {
    id: 'AP-01',
    sigla: 'CRM',
    nombre: 'Gestión de relaciones con el cliente',
    proposito:
      'Concentrar la información comercial de las PYMES: contacto, historial de servicio, acuerdos y seguimiento de la relación.',
    estadoActual: 'Hojas de cálculo por analista y conversaciones dispersas en mensajería.',
    criticidad: 'media',
    fase: 'FA-03',
    modulos: [
      { nombre: 'Registro de clientes', descripcion: 'Ficha única del cliente con datos legales, contactos y condiciones comerciales.', procesos: ['PE-02'] },
      { nombre: 'Historial de servicio', descripcion: 'Pedidos, novedades y nivel de servicio de cada cliente en una sola vista.', procesos: ['PE-02', 'PA-04'] },
      { nombre: 'Acuerdos y tarifas', descripcion: 'Condiciones pactadas, vigencias y responsables de la relación.', procesos: ['PE-02'] },
    ],
    usuarios: ['AC-02', 'AC-03'],
    procesos: ['PE-02', 'PM-01'],
    entidades: ['EN-01'],
    objetivoIds: ['OE-05', 'OE-04'],
    brechas: ['BR-01', 'BR-02'],
    decision:
      'Se implementa como módulo del ecosistema y no como producto independiente, dado el tamaño de la operación y el volumen de clientes del horizonte.',
  },
  {
    id: 'AP-02',
    sigla: 'OMS',
    nombre: 'Sistema de gestión de pedidos',
    proposito:
      'Ser el sistema dueño del pedido: recibe la solicitud, controla su estado, orquesta las etapas y conserva la historia completa.',
    estadoActual: 'Registro manual en correo y hoja de cálculo; el estado se reconstruye preguntando al analista.',
    criticidad: 'alta',
    fase: 'FA-02',
    modulos: [
      { nombre: 'Registro y validación', descripcion: 'Captura de la solicitud, verificación de datos y confirmación del pedido.', procesos: ['PM-01'] },
      { nombre: 'Ciclo de vida del pedido', descripcion: 'Máquina de estados desde registrado hasta cerrado, con reglas de transición.', procesos: ['PM-01', 'PM-06'] },
      { nombre: 'Programación operativa', descripcion: 'Asignación de fechas, prioridades y responsables por etapa.', procesos: ['PM-02', 'PM-05', 'PM-06'] },
      { nombre: 'Líneas de pedido', descripcion: 'Productos, cantidades solicitadas y cantidades efectivamente alistadas.', procesos: ['PM-01', 'PM-05'] },
    ],
    usuarios: ['AC-01', 'AC-03'],
    procesos: ['PM-01', 'PM-05', 'PM-06'],
    entidades: ['EN-03', 'EN-15', 'EN-01', 'EN-04'],
    objetivoIds: ['OE-02', 'OE-01'],
    brechas: ['BR-01', 'BR-02'],
    decision:
      'Es el núcleo del ecosistema. Los demás sistemas se integran a él y no duplican la definición del pedido.',
  },
  {
    id: 'AP-03',
    sigla: 'WMS',
    nombre: 'Sistema de gestión de almacenes',
    proposito:
      'Controlar el inventario en los HUB: ingresos, ubicaciones, movimientos, alistamiento y exactitud del stock.',
    estadoActual: 'Cuaderno de bodega y hoja de cálculo del operador; el stock se concilia por conteo físico.',
    criticidad: 'alta',
    fase: 'FA-02',
    modulos: [
      { nombre: 'Recepción', descripcion: 'Ingreso de mercancía contra acta, verificación y asignación de ubicación.', procesos: ['PM-03'] },
      { nombre: 'Inventario y ubicaciones', descripcion: 'Saldo por producto, lote y ubicación dentro de cada HUB.', procesos: ['PM-04'] },
      { nombre: 'Movimientos', descripcion: 'Kardex de ingresos, salidas, ajustes y traslados con responsable.', procesos: ['PM-03', 'PM-04', 'PM-05'] },
      { nombre: 'Alistamiento', descripcion: 'Orden de preparación, verificación por escaneo y empaque.', procesos: ['PM-05'] },
      { nombre: 'Conteo cíclico', descripcion: 'Programación de conteos y conciliación de diferencias.', procesos: ['PM-04'] },
    ],
    usuarios: ['AC-03', 'AC-04'],
    procesos: ['PM-03', 'PM-04', 'PM-05'],
    entidades: ['EN-05', 'EN-06', 'EN-07', 'EN-04'],
    objetivoIds: ['OE-02', 'OE-03', 'OE-01'],
    brechas: ['BR-03', 'BR-01'],
    decision:
      'Se opera con dispositivos de lectura en el HUB. El personal del proveedor accede con rol restringido a las funciones de su sitio.',
  },
  {
    id: 'AP-04',
    sigla: 'TMS',
    nombre: 'Sistema de gestión del transporte',
    proposito:
      'Asignar transportadora, vehículo y ruta; controlar el despacho y consolidar el costo del transporte.',
    estadoActual: 'Asignación telefónica y por mensajería; la ruta se define con criterio del analista.',
    criticidad: 'alta',
    fase: 'FA-02',
    modulos: [
      { nombre: 'Órdenes de transporte', descripcion: 'Solicitud de servicio a la transportadora con condiciones y ventana.', procesos: ['PM-02', 'PM-06'] },
      { nombre: 'Asignación de vehículo', descripcion: 'Disponibilidad, capacidad y condiciones del vehículo aportado.', procesos: ['PM-06'] },
      { nombre: 'Planeación de rutas', descripcion: 'Agrupación de entregas por zona y ventana de tiempo.', procesos: ['PM-06'] },
      { nombre: 'Control de despacho', descripcion: 'Salida, avance y cierre del servicio con la transportadora.', procesos: ['PM-06'] },
      { nombre: 'Costos de transporte', descripcion: 'Tarifa aplicada, flete y conciliación con el proveedor.', procesos: ['PM-06', 'PA-01'] },
    ],
    usuarios: ['AC-03', 'AC-06'],
    procesos: ['PE-03', 'PM-02', 'PM-06'],
    entidades: ['EN-08', 'EN-09', 'EN-10', 'EN-11'],
    objetivoIds: ['OE-01', 'OE-03'],
    brechas: ['BR-04', 'BR-07'],
    decision:
      'No se construye un optimizador de rutas avanzado en el horizonte: se prioriza trazabilidad y asignación controlada.',
  },
  {
    id: 'AP-05',
    sigla: 'TRZ',
    nombre: 'Sistema de seguimiento y trazabilidad',
    proposito:
      'Registrar cada evento del pedido y exponerlo de forma comprensible al cliente y al equipo operativo.',
    estadoActual: 'El estado se consulta llamando al analista; no existe registro sistemático de eventos.',
    criticidad: 'alta',
    fase: 'FA-03',
    modulos: [
      { nombre: 'Registro de eventos', descripcion: 'Captura del evento con fecha, responsable, ubicación y evidencia.', procesos: ['PM-02', 'PM-03', 'PM-05', 'PM-06'] },
      { nombre: 'Línea de tiempo del pedido', descripcion: 'Vista cronológica de todos los eventos, filtrada por visibilidad.', procesos: ['PM-06'] },
      { nombre: 'Consulta del cliente', descripcion: 'Estado público del pedido mediante número de radicado.', procesos: ['PM-06'] },
      { nombre: 'Novedades', descripcion: 'Registro, seguimiento y cierre de incidentes con impacto.', procesos: ['PA-04', 'PM-06'] },
    ],
    usuarios: ['AC-01', 'AC-03', 'AC-07'],
    procesos: ['PM-02', 'PM-03', 'PM-06'],
    entidades: ['EN-12', 'EN-13', 'EN-11'],
    objetivoIds: ['OE-03', 'OE-04'],
    brechas: ['BR-02', 'BR-06'],
    decision:
      'La trazabilidad se implementa como capacidad transversal alimentada por eventos de OMS, WMS y TMS, no como un registro paralelo.',
  },
  {
    id: 'AP-06',
    sigla: 'FIN',
    nombre: 'Sistema financiero y de facturación',
    proposito:
      'Emitir facturas a partir de pedidos entregados, registrar costos de proveedores y medir el margen por servicio.',
    estadoActual: 'Facturación sobre plantilla ofimática; conciliación de costos al cierre de mes.',
    criticidad: 'alta',
    fase: 'FA-04',
    modulos: [
      { nombre: 'Facturación', descripcion: 'Generación de la factura desde el pedido cerrado y sus tarifas.', procesos: ['PA-01'] },
      { nombre: 'Cuentas por cobrar', descripcion: 'Vencimientos, pagos y estado de cartera por cliente.', procesos: ['PA-01'] },
      { nombre: 'Cuentas por pagar', descripcion: 'Obligaciones con transportadoras y operadores de HUB.', procesos: ['PA-01', 'PA-05'] },
      { nombre: 'Margen por pedido', descripcion: 'Ingreso facturado menos costo logístico directo.', procesos: ['PA-01'] },
    ],
    usuarios: ['AC-02'],
    procesos: ['PA-01', 'PA-05', 'PE-01'],
    entidades: ['EN-14', 'EN-03', 'EN-08'],
    objetivoIds: ['OE-01', 'OE-04'],
    brechas: ['BR-05'],
    decision:
      'Se evalúa un servicio financiero del mercado antes que un desarrollo propio; la decisión se toma en la fase 4 con criterios de costo y cumplimiento tributario.',
  },
  {
    id: 'AP-07',
    sigla: 'WEB',
    nombre: 'Plataforma web y portal',
    proposito:
      'Punto único de acceso para clientes y equipo interno: solicitudes, estado de pedidos, documentos y administración.',
    estadoActual: 'No existe. La relación se sostiene por teléfono, correo y mensajería.',
    criticidad: 'alta',
    fase: 'FA-03',
    modulos: [
      { nombre: 'Portal del cliente', descripcion: 'Solicitud de servicio, consulta de estado y descarga de documentos.', procesos: ['PM-01', 'PM-06'] },
      { nombre: 'Consola operativa', descripcion: 'Bandeja unificada de pedidos, novedades y alertas para el equipo.', procesos: ['PM-01', 'PM-06', 'PA-04'] },
      { nombre: 'Administración', descripcion: 'Usuarios, roles, permisos y parametrización general.', procesos: ['PA-03'] },
      { nombre: 'Tablero de indicadores', descripcion: 'Indicadores operativos y comerciales con corte diario.', procesos: ['PA-04', 'PE-01'] },
    ],
    usuarios: ['AC-01', 'AC-02', 'AC-03', 'AC-08'],
    procesos: ['PM-01', 'PM-06', 'PA-03', 'PA-04'],
    entidades: ['EN-01', 'EN-02', 'EN-03', 'EN-12'],
    objetivoIds: ['OE-02', 'OE-03', 'OE-04'],
    brechas: ['BR-02', 'BR-06', 'BR-08'],
    decision:
      'Es la cara visible de la arquitectura: integra los sistemas existentes mediante servicios y no replica su lógica de negocio.',
  },
];

export type Integracion = {
  id: string;
  origen: string;
  destino: string;
  datos: string;
  protocolo: string;
  frecuencia: string;
  tipo: 'síncrona' | 'asíncrona' | 'lote';
  externa?: boolean;
  nota?: string;
};

export const integraciones: Integracion[] = [
  {
    id: 'IN-01',
    origen: 'AP-07',
    destino: 'AP-02',
    datos: 'Solicitud de servicio y datos de la mercancía',
    protocolo: 'REST / HTTPS · JSON',
    frecuencia: 'Por evento',
    tipo: 'síncrona',
  },
  {
    id: 'IN-02',
    origen: 'AP-02',
    destino: 'AP-01',
    datos: 'Cliente, condiciones comerciales y contacto',
    protocolo: 'REST / HTTPS · JSON',
    frecuencia: 'Al confirmar el pedido',
    tipo: 'síncrona',
  },
  {
    id: 'IN-03',
    origen: 'AP-02',
    destino: 'AP-03',
    datos: 'Orden de alistamiento y líneas del pedido',
    protocolo: 'Cola de mensajes · evento',
    frecuencia: 'Por evento',
    tipo: 'asíncrona',
  },
  {
    id: 'IN-04',
    origen: 'AP-03',
    destino: 'AP-02',
    datos: 'Confirmación de alistamiento y disponibilidad real',
    protocolo: 'Cola de mensajes · evento',
    frecuencia: 'Por evento',
    tipo: 'asíncrona',
  },
  {
    id: 'IN-05',
    origen: 'AP-02',
    destino: 'AP-04',
    datos: 'Orden de transporte con origen, destino y ventana',
    protocolo: 'REST / HTTPS · JSON',
    frecuencia: 'Por pedido',
    tipo: 'síncrona',
  },
  {
    id: 'IN-06',
    origen: 'AP-04',
    destino: 'AP-05',
    datos: 'Eventos de despacho, ruta y entrega',
    protocolo: 'Bus de eventos',
    frecuencia: 'Tiempo real',
    tipo: 'asíncrona',
  },
  {
    id: 'IN-07',
    origen: 'AP-05',
    destino: 'AP-07',
    datos: 'Estado y línea de tiempo del pedido',
    protocolo: 'REST / HTTPS · consulta',
    frecuencia: 'Bajo demanda',
    tipo: 'síncrona',
  },
  {
    id: 'IN-08',
    origen: 'AP-02',
    destino: 'AP-06',
    datos: 'Pedido entregado y orden de facturación',
    protocolo: 'REST / HTTPS · JSON',
    frecuencia: 'Al cerrar el pedido',
    tipo: 'síncrona',
  },
  {
    id: 'IN-09',
    origen: 'AP-04',
    destino: 'AP-06',
    datos: 'Costo de flete por servicio',
    protocolo: 'Archivo plano · SFTP',
    frecuencia: 'Diaria',
    tipo: 'lote',
  },
  {
    id: 'IN-10',
    origen: 'AP-03',
    destino: 'AP-05',
    datos: 'Movimientos de inventario y novedades de bodega',
    protocolo: 'Bus de eventos',
    frecuencia: 'Por evento',
    tipo: 'asíncrona',
  },
  {
    id: 'IN-11',
    origen: 'AP-04',
    destino: 'EXT-TRANSP',
    datos: 'Orden de servicio de transporte y confirmación de cumplimiento',
    protocolo: 'API REST del proveedor',
    frecuencia: 'Por servicio',
    tipo: 'síncrona',
    externa: true,
    nota: 'La interfaz depende de la capacidad tecnológica de cada transportadora; se define un esquema mínimo de intercambio.',
  },
  {
    id: 'IN-12',
    origen: 'AP-03',
    destino: 'EXT-HUB',
    datos: 'Ingresos, movimientos y conteos del HUB',
    protocolo: 'Aplicación móvil con sincronización',
    frecuencia: 'Por evento',
    tipo: 'asíncrona',
    externa: true,
    nota: 'El personal del operador del HUB registra en dispositivo propio con rol restringido.',
  },
];

export const appPorId = (id: string) => aplicaciones.find((a) => a.id === id);
export const nombreApp = (id: string) =>
  id === 'EXT-TRANSP'
    ? 'Transportadora'
    : id === 'EXT-HUB'
      ? 'Operador de HUB'
      : (appPorId(id)?.sigla ?? id);
