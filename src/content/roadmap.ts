/**
 * Roadmap — cuatro fases en dieciocho meses.
 */

export type Actividad = {
  nombre: string;
  responsable: string;
  inicio: number;
  duracion: number;
  entregable: string;
};

export type Fase = {
  id: string;
  nombre: string;
  lema: string;
  inicio: number;
  fin: number;
  objetivo: string;
  brechas: string[];
  aplicaciones: string[];
  actividades: Actividad[];
  hitos: Array<{ nombre: string; mes: number }>;
  criteriosExito: string[];
  riesgoPrincipal: string;
};

export const fases: Fase[] = [
  {
    id: 'FA-01',
    nombre: 'Fundamentos y gobierno',
    lema: 'Ordenar antes de digitalizar',
    inicio: 0,
    fin: 3,
    objetivo:
      'Establecer el gobierno de la arquitectura, documentar los procesos críticos y poner la base de seguridad y privacidad que sostendrá todo lo demás.',
    brechas: ['BR-07', 'BR-08'],
    aplicaciones: [],
    actividades: [
      { nombre: 'Constituir el comité de arquitectura y aprobar los principios', responsable: 'AC-02', inicio: 0, duracion: 1, entregable: 'Acta de constitución y principios aprobados' },
      { nombre: 'Documentar los catorce procesos con dueño e indicadores', responsable: 'AC-03', inicio: 1, duracion: 2, entregable: 'Manual de procesos versionado' },
      { nombre: 'Definir la política de seguridad y privacidad de datos', responsable: 'AC-08', inicio: 1, duracion: 2, entregable: 'Política publicada y divulgada' },
      { nombre: 'Normalizar el diccionario de datos y las definiciones de indicadores', responsable: 'AC-08', inicio: 2, duracion: 1, entregable: 'Diccionario de datos v1' },
      { nombre: 'Seleccionar proveedor de nube y esquema de identidades', responsable: 'AC-02', inicio: 2, duracion: 1, entregable: 'Decisión de plataforma documentada' },
    ],
    hitos: [
      { nombre: 'Principios de arquitectura aprobados', mes: 1 },
      { nombre: 'Procesos documentados y publicados', mes: 3 },
      { nombre: 'Política de seguridad y privacidad vigente', mes: 3 },
    ],
    criteriosExito: [
      'Cero procesos críticos sin dueño definido',
      'Política de tratamiento de datos publicada y divulgada',
      'Diccionario de datos aprobado por dirección',
    ],
    riesgoPrincipal: 'Que la documentación se perciba como trámite y no se adopte en la operación.',
  },
  {
    id: 'FA-02',
    nombre: 'Núcleo operativo',
    lema: 'Un solo pedido, un solo inventario, un solo transporte',
    inicio: 3,
    fin: 9,
    objetivo:
      'Poner en operación el OMS, el WMS y el TMS, sustituyendo el registro manual y dando origen al dato confiable que alimentará la trazabilidad.',
    brechas: ['BR-01', 'BR-03', 'BR-04'],
    aplicaciones: ['AP-02', 'AP-03', 'AP-04'],
    actividades: [
      { nombre: 'Implementar el OMS y migrar los pedidos en curso', responsable: 'AC-03', inicio: 3, duracion: 3, entregable: 'OMS en producción' },
      { nombre: 'Desplegar el WMS en los dos primeros HUB', responsable: 'AC-04', inicio: 4, duracion: 3, entregable: 'Inventario controlado en HUB piloto' },
      { nombre: 'Implementar el TMS y formalizar órdenes de servicio', responsable: 'AC-03', inicio: 5, duracion: 3, entregable: 'TMS operando con transportadoras aliadas' },
      { nombre: 'Integrar OMS–WMS–TMS mediante el bus de eventos', responsable: 'AC-08', inicio: 6, duracion: 2, entregable: 'Flujo de pedido automatizado de extremo a extremo' },
      { nombre: 'Capacitar por rol y acompañar la transición', responsable: 'AC-08', inicio: 7, duracion: 2, entregable: 'Usuarios certificados en cada rol' },
    ],
    hitos: [
      { nombre: 'OMS en producción', mes: 6 },
      { nombre: 'Inventario controlado en los dos primeros HUB', mes: 7 },
      { nombre: 'Pedido gestionado de extremo a extremo sin registro manual', mes: 9 },
    ],
    criteriosExito: [
      'Al menos 80 % de los pedidos creados en el OMS',
      'Exactitud de inventario ≥ 95 % en los HUB piloto',
      'Órdenes de transporte formalizadas en el TMS',
    ],
    riesgoPrincipal: 'La adopción del personal del HUB, que no depende jerárquicamente de LogiFlow.',
  },
  {
    id: 'FA-03',
    nombre: 'Cliente y trazabilidad',
    lema: 'Que el cliente vea lo que nosotros vemos',
    inicio: 9,
    fin: 13,
    objetivo:
      'Exponer la operación al cliente: portal, portal de seguimiento y CRM, con notificaciones basadas en eventos reales del pedido.',
    brechas: ['BR-02'],
    aplicaciones: ['AP-01', 'AP-05', 'AP-07'],
    actividades: [
      { nombre: 'Implementar el servicio de seguimiento sobre el bus de eventos', responsable: 'AC-08', inicio: 9, duracion: 2, entregable: 'Registro único de eventos del pedido' },
      { nombre: 'Construir el portal del cliente con consulta por radicado', responsable: 'AC-08', inicio: 10, duracion: 3, entregable: 'Portal en producción' },
      { nombre: 'Implementar el CRM y unificar la ficha del cliente', responsable: 'AC-02', inicio: 10, duracion: 2, entregable: 'Base comercial única' },
      { nombre: 'Definir y activar notificaciones de eventos relevantes', responsable: 'AC-03', inicio: 11, duracion: 2, entregable: 'Notificaciones automáticas operando' },
      { nombre: 'Medir satisfacción y ajustar la experiencia', responsable: 'AC-02', inicio: 12, duracion: 1, entregable: 'Primera medición de satisfacción en el portal' },
    ],
    hitos: [
      { nombre: 'Trazabilidad completa del pedido disponible', mes: 11 },
      { nombre: 'Portal del cliente en producción', mes: 13 },
    ],
    criteriosExito: [
      'Consultas de estado resueltas sin intervención del analista',
      'Satisfacción del cliente ≥ 4,3 / 5 en la primera medición',
      'Cero eventos publicados sin confirmación del sistema de origen',
    ],
    riesgoPrincipal: 'Publicar información incorrecta y afectar la confianza del cliente.',
  },
  {
    id: 'FA-04',
    nombre: 'Integración y analítica',
    lema: 'Cerrar el ciclo del dato',
    inicio: 13,
    fin: 18,
    objetivo:
      'Integrar la facturación con la operación, consolidar los indicadores y consolidar la continuidad y el gobierno del cambio.',
    brechas: ['BR-05', 'BR-06'],
    aplicaciones: ['AP-06', 'AP-07'],
    actividades: [
      { nombre: 'Integrar el sistema financiero con el pedido cerrado', responsable: 'AC-02', inicio: 13, duracion: 3, entregable: 'Facturación automática desde el pedido' },
      { nombre: 'Implementar el tablero de indicadores consolidado', responsable: 'AC-03', inicio: 14, duracion: 2, entregable: 'Tablero operativo y comercial' },
      { nombre: 'Calcular margen por pedido, ruta y cliente', responsable: 'AC-02', inicio: 15, duracion: 2, entregable: 'Modelo de costos y margen' },
      { nombre: 'Ejecutar prueba de continuidad y restauración', responsable: 'AC-08', inicio: 16, duracion: 1, entregable: 'Informe de prueba de recuperación' },
      { nombre: 'Evaluar la adopción y ajustar el roadmap', responsable: 'AC-02', inicio: 17, duracion: 1, entregable: 'Informe de cierre y siguiente horizonte' },
    ],
    hitos: [
      { nombre: 'Facturación integrada a la operación', mes: 16 },
      { nombre: 'Tablero de indicadores en uso directivo', mes: 16 },
      { nombre: 'Prueba de continuidad aprobada', mes: 17 },
    ],
    criteriosExito: [
      'Facturación en ≤ 2 días desde la entrega',
      'Margen por pedido disponible para el 100 % de los servicios',
      'Restauración verificada dentro del RTO definido',
    ],
    riesgoPrincipal: 'Convertir el tablero en un reporte decorativo sin decisiones asociadas.',
  },
];

export const horizonteMeses = 18;

export const fasesPorBrecha = (brechaId: string) =>
  fases.filter((f) => f.brechas.includes(brechaId));

export const fasePorId = (id: string) => fases.find((f) => f.id === id);
