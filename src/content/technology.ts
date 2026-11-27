/**
 * Capa Tecnología — infraestructura propuesta, seguridad y continuidad.
 * Todo el contenido describe un escenario objetivo; no una infraestructura existente.
 */

export type ElementoTecnologico = {
  nombre: string;
  funcion: string;
  especificacion: string;
  estado: 'propuesto';
};

export type CapaTecnologica = {
  id: string;
  nombre: string;
  descripcion: string;
  icono: string;
  elementos: ElementoTecnologico[];
};

export const capasTecnologia: CapaTecnologica[] = [
  {
    id: 'BT-01',
    nombre: 'Borde y acceso',
    icono: 'shield',
    descripcion:
      'Punto de entrada de todo el tráfico. Concentra la protección perimetral, la terminación TLS y la distribución de contenido estático.',
    elementos: [
      { nombre: 'WAF gestionado', funcion: 'Filtra tráfico malicioso y ataques comunes sobre la aplicación web.', especificacion: 'Reglas OWASP Top 10, protección DDoS y límite de tasa por IP.', estado: 'propuesto' },
      { nombre: 'CDN y balanceador', funcion: 'Distribuye contenido estático y reparte la carga entre instancias.', especificacion: 'Terminación TLS 1.2+, caché de activos, health checks cada 30 s.', estado: 'propuesto' },
      { nombre: 'DNS y certificados', funcion: 'Resolución del dominio y gestión automatizada de certificados.', especificacion: 'Registros gestionados, renovación automática, HSTS activo.', estado: 'propuesto' },
    ],
  },
  {
    id: 'BT-02',
    nombre: 'Red y conectividad',
    icono: 'network',
    descripcion:
      'Segmentación de la red y canales de comunicación con sedes, HUB y transportadoras.',
    elementos: [
      { nombre: 'Red privada virtual (VPC)', funcion: 'Aísla los recursos internos del acceso público.', especificacion: 'Subredes pública, privada de aplicación y privada de datos; grupos de seguridad por capa.', estado: 'propuesto' },
      { nombre: 'VPN sitio a sitio', funcion: 'Conecta los HUB con la plataforma central para el registro de movimientos.', especificacion: 'Túnel cifrado IPsec, acceso restringido a los servicios de inventario.', estado: 'propuesto' },
      { nombre: 'Enlaces redundantes de sede', funcion: 'Evita la interrupción de la operación administrativa por caída del proveedor.', especificacion: 'Doble proveedor de internet con conmutación automática.', estado: 'propuesto' },
    ],
  },
  {
    id: 'BT-03',
    nombre: 'Cómputo y aplicación',
    icono: 'server',
    descripcion:
      'Ejecución de los servicios de negocio en contenedores, con escalamiento horizontal y despliegues controlados.',
    elementos: [
      { nombre: 'Clúster de contenedores', funcion: 'Ejecuta los servicios de OMS, WMS, TMS, seguimiento y portal.', especificacion: 'Orquestación gestionada, mínimo dos réplicas por servicio crítico.', estado: 'propuesto' },
      { nombre: 'API Gateway', funcion: 'Punto único de exposición de servicios hacia el portal y los socios.', especificacion: 'Autenticación por token, cuotas por cliente, registro de llamadas.', estado: 'propuesto' },
      { nombre: 'Bus de eventos', funcion: 'Transporta eventos de pedido, inventario y entrega entre sistemas.', especificacion: 'Colas duraderas con reintento y cola de mensajes fallidos.', estado: 'propuesto' },
      { nombre: 'Aplicación móvil de conductor', funcion: 'Registro de evidencia y eventos en campo.', especificacion: 'Aplicación web progresiva con funcionamiento sin conexión y sincronización posterior.', estado: 'propuesto' },
    ],
  },
  {
    id: 'BT-04',
    nombre: 'Datos y almacenamiento',
    icono: 'database',
    descripcion:
      'Persistencia transaccional, evidencias documentales y repositorio analítico.',
    elementos: [
      { nombre: 'Base de datos relacional gestionada', funcion: 'Sostiene la operación transaccional de todos los sistemas.', especificacion: 'PostgreSQL gestionado, réplica de lectura, respaldo automático cada 24 h.', estado: 'propuesto' },
      { nombre: 'Almacenamiento de objetos', funcion: 'Conserva evidencias de entrega, actas y documentos.', especificacion: 'Versionado activo, cifrado en reposo, ciclo de vida a 5 años.', estado: 'propuesto' },
      { nombre: 'Repositorio analítico', funcion: 'Consolida información para indicadores y análisis de desempeño.', especificacion: 'Copia diaria desde la base transaccional; consultas separadas de la operación.', estado: 'propuesto' },
    ],
  },
  {
    id: 'BT-05',
    nombre: 'Integración con terceros',
    icono: 'link',
    descripcion:
      'Interfaces con transportadoras y operadores de HUB, con esquemas mínimos de intercambio.',
    elementos: [
      { nombre: 'Conectores de transportadoras', funcion: 'Envía órdenes de servicio y recibe confirmaciones.', especificacion: 'Adaptador por proveedor sobre un contrato común de orden y evento.', estado: 'propuesto' },
      { nombre: 'Sincronización con HUB', funcion: 'Recibe movimientos registrados en los centros de almacenamiento.', especificacion: 'Sincronización por lotes cortos con resolución de conflictos por marca de tiempo.', estado: 'propuesto' },
    ],
  },
  {
    id: 'BT-06',
    nombre: 'Operación, observabilidad y respaldo',
    icono: 'activity',
    descripcion:
      'Capacidad de saber qué está pasando y de recuperar el servicio ante un incidente.',
    elementos: [
      { nombre: 'Registro centralizado', funcion: 'Concentra trazas y errores de todos los servicios.', especificacion: 'Retención de 90 días, alertas por umbral de error.', estado: 'propuesto' },
      { nombre: 'Monitoreo y alertas', funcion: 'Vigila disponibilidad, tiempos de respuesta y saturación.', especificacion: 'Tablero operativo, alertas a soporte con escalamiento por severidad.', estado: 'propuesto' },
      { nombre: 'Respaldo y restauración', funcion: 'Permite recuperar datos ante pérdida o corrupción.', especificacion: 'Respaldo diario cifrado, prueba de restauración trimestral documentada.', estado: 'propuesto' },
    ],
  },
];

export const serviciosGestionados = [
  { servicio: 'Cómputo en contenedores', uso: 'Ejecución de los servicios de negocio', modelo: 'PaaS' },
  { servicio: 'Base de datos relacional', uso: 'Persistencia transaccional', modelo: 'PaaS' },
  { servicio: 'Almacenamiento de objetos', uso: 'Evidencias y documentos', modelo: 'IaaS' },
  { servicio: 'Cola de mensajes y bus de eventos', uso: 'Integración asíncrona', modelo: 'PaaS' },
  { servicio: 'WAF y CDN', uso: 'Protección y distribución', modelo: 'Servicio gestionado' },
  { servicio: 'Gestor de secretos', uso: 'Credenciales y claves', modelo: 'PaaS' },
  { servicio: 'Observabilidad', uso: 'Logs, métricas y alertas', modelo: 'SaaS' },
  { servicio: 'Gestión de identidades', uso: 'Autenticación y roles', modelo: 'SaaS' },
];

export const controlesSeguridad = [
  {
    dominio: 'Identidad y acceso',
    controles: [
      'Autenticación con segundo factor para personal interno y acceso administrativo.',
      'Roles definidos por función: administrador, analista, bodega, transportadora, soporte y cliente.',
      'Principio de mínimo privilegio y revisión trimestral de accesos.',
      'Sesiones con expiración y cierre por inactividad.',
    ],
  },
  {
    dominio: 'Protección de datos',
    controles: [
      'Cifrado en tránsito (TLS 1.2+) y en reposo para base de datos y objetos.',
      'Clasificación de datos: públicos, internos, confidenciales y datos personales.',
      'Minimización: solo se capturan los datos necesarios para la operación.',
      'Retención definida y eliminación segura al vencer el plazo.',
    ],
  },
  {
    dominio: 'Seguridad de la aplicación',
    controles: [
      'Validación de entradas y control de acceso en cada servicio, no solo en la interfaz.',
      'Registro de auditoría de operaciones sensibles (ajustes de inventario, anulaciones).',
      'Gestión de dependencias y revisión de vulnerabilidades antes de cada despliegue.',
      'Separación de ambientes de desarrollo, pruebas y producción.',
    ],
  },
  {
    dominio: 'Red y operación',
    controles: [
      'Segmentación de red y grupos de seguridad por capa.',
      'Acceso administrativo exclusivamente por canal cifrado y desde redes autorizadas.',
      'Respaldos cifrados con prueba de restauración documentada.',
      'Plan de respuesta a incidentes con roles y tiempos definidos.',
    ],
  },
];

export const cumplimiento = [
  {
    norma: 'Ley 1581 de 2012 y Decreto 1377 de 2013',
    alcance: 'Protección de datos personales',
    aplicacion:
      'Política de tratamiento, autorización del titular, aviso de privacidad en el portal y procedimiento de consulta y reclamo.',
  },
  {
    norma: 'ISO/IEC 27001',
    alcance: 'Sistema de gestión de seguridad de la información',
    aplicacion:
      'Referencia para el análisis de riesgos, los controles de acceso y la gestión de incidentes. No implica certificación en el horizonte del roadmap.',
  },
  {
    norma: 'ISO 22301',
    alcance: 'Continuidad del negocio',
    aplicacion:
      'Base para definir objetivos de recuperación, respaldos y pruebas periódicas de restauración.',
  },
  {
    norma: 'Buenas prácticas de facturación electrónica (DIAN)',
    alcance: 'Cumplimiento tributario',
    aplicacion:
      'El sistema financiero debe operar con proveedor autorizado de facturación electrónica; la integración se contempla en la fase 4.',
  },
];

export const continuidad = {
  disponibilidadObjetivo: '99,5 % mensual para servicios críticos',
  rto: '4 horas',
  rpo: '1 hora',
  respaldo: 'Diario completo, incremental cada 6 horas, retención de 30 días en línea y 12 meses en almacenamiento frío.',
  pruebas: 'Restauración verificada cada trimestre con acta de resultado.',
  escenarioDesastre:
    'Pérdida de la región principal: reconstrucción de servicios en la región secundaria a partir de infraestructura como código y del último respaldo validado.',
  limitacion:
    'El escenario de recuperación se declara como objetivo de diseño; su implementación efectiva depende de la fase 4 del roadmap.',
};

export const dimensionamiento = [
  { variable: 'Usuarios internos', estimacion: '25', nota: 'Administración, operaciones y soporte' },
  { variable: 'Usuarios de cliente', estimacion: '180', nota: 'Contactos de las PYMES atendidas' },
  { variable: 'Pedidos por mes (horizonte)', estimacion: '1.800', nota: 'Crecimiento estimado desde 700 actuales' },
  { variable: 'Eventos de trazabilidad por mes', estimacion: '14.000', nota: 'Promedio de 8 eventos por pedido' },
  { variable: 'Evidencias almacenadas por mes', estimacion: '12 GB', nota: 'Fotos y firmas de entrega' },
  { variable: 'Retención documental', estimacion: '5 años', nota: 'Exigencia comercial y tributaria' },
];
