/**
 * Recorrido guiado de la sustentación: diez estaciones.
 */

export type Estacion = {
  numero: number;
  titulo: string;
  ruta: string;
  ancla?: string;
  duracion: string;
  foco: string;
  queDecir: string;
};

export const estaciones: Estacion[] = [
  {
    numero: 1,
    titulo: 'El problema y la promesa',
    ruta: '/',
    duracion: '1 min',
    foco: 'Identidad, modelo asset-light y mapa de las seis capas.',
    queDecir:
      'LogiFlow coordina logística para PYMES del Caribe sin poseer flota ni bodegas. Toda su operación depende de terceros, y esa es exactamente la razón por la que necesita arquitectura: sin un modelo explícito de información y responsabilidades, coordinar terceros se vuelve improvisación.',
  },
  {
    numero: 2,
    titulo: 'La estrategia que exige la arquitectura',
    ruta: '/estrategia',
    duracion: '2 min',
    foco: 'Cinco objetivos con indicador y la vista ArchiMate de motivación.',
    queDecir:
      'Los cinco objetivos no son declaraciones: cada uno tiene indicador, línea base y meta. La vista de motivación muestra por qué existen: el cliente PYME necesita visibilidad, la dirección necesita costos medibles, y de ahí se derivan los requisitos que la solución debe cumplir.',
  },
  {
    numero: 3,
    titulo: 'Los procesos, y el BPMN que los demuestra',
    ruta: '/negocio',
    ancla: 'procesos',
    duracion: '3 min',
    foco: 'Mapa de catorce procesos, matriz RACI y BPMN del ciclo operativo.',
    queDecir:
      'La cadena de valor se descompone en catorce procesos con dueño e indicadores. El BPMN del ciclo operativo muestra el comportamiento real, incluidos los caminos de excepción: qué pasa cuando la mercancía llega incompleta o el cliente rechaza la entrega. Ahí es donde se prueba que el proceso está diseñado y no solo descrito.',
  },
  {
    numero: 4,
    titulo: 'La información como sistema de registro',
    ruta: '/informacion',
    duracion: '2 min',
    foco: 'Modelo entidad-relación, diccionario y matriz proceso–dato.',
    queDecir:
      'Quince entidades con diccionario completo. La matriz proceso–dato demuestra qué proceso crea, lee o actualiza cada entidad, y eso permite responder una pregunta clave: qué pasa con la información si un proceso falla. La respuesta está en el modelo, no en la intuición.',
  },
  {
    numero: 5,
    titulo: 'Siete sistemas, una sola lógica',
    ruta: '/aplicaciones',
    duracion: '2 min',
    foco: 'Panorama de aplicaciones, integraciones y vista ArchiMate de aplicación.',
    queDecir:
      'Los siete sistemas no se proponen como productos independientes por capricho: cada uno tiene un dominio delimitado. El OMS es dueño del pedido, el WMS del inventario, el TMS del transporte. El portal no duplica lógica: consume servicios. Eso evita el problema clásico de tener la misma información en cuatro lugares.',
  },
  {
    numero: 6,
    titulo: 'La infraestructura que lo sostiene',
    ruta: '/tecnologia',
    duracion: '2 min',
    foco: 'Diagrama de despliegue, controles de seguridad y continuidad.',
    queDecir:
      'La arquitectura tecnológica sigue la misma lógica del negocio: nada propio que no sea necesario. Nube gestionada, red segmentada, identidades individuales y respaldos verificados. Los objetivos de recuperación están declarados —cuatro horas y una hora— porque un plan de continuidad sin números no es un plan.',
  },
  {
    numero: 7,
    titulo: 'Qué cambia y por qué',
    ruta: '/transformacion',
    duracion: '2 min',
    foco: 'Comparación As-Is / To-Be y las ocho brechas priorizadas.',
    queDecir:
      'Ocho brechas, cada una con situación actual, situación objetivo, impacto, esfuerzo y fase. No todas se resuelven al mismo tiempo: dos se abordan en los primeros tres meses porque son habilitantes —procesos documentados y política de seguridad— y sin ellas el resto no se sostiene.',
  },
  {
    numero: 8,
    titulo: 'El plan: cuatro fases, dieciocho meses',
    ruta: '/roadmap',
    duracion: '2 min',
    foco: 'Gantt, hitos, responsables y criterios de éxito por fase.',
    queDecir:
      'El roadmap no es una lista de deseos: cada fase tiene actividades con responsable, hitos verificables y criterios de éxito medibles. La secuencia importa: primero el pedido y el inventario, después el cliente. Si se invierte, se publica información que aún no es confiable.',
  },
  {
    numero: 9,
    titulo: 'La cadena completa, de la estrategia al servidor',
    ruta: '/trazabilidad',
    duracion: '2 min',
    foco: 'Matriz de trazabilidad y vista de realización extremo a extremo.',
    queDecir:
      'Aquí está la prueba de coherencia. Tomemos el objetivo de trazabilidad: se concreta en un requisito, lo ejecuta un proceso, lo soporta un servicio de aplicación, lo implementa un componente y lo sostiene un bus de eventos sobre una base de datos. Si se cae cualquier eslabón, el objetivo no se cumple. Eso es arquitectura empresarial: una cadena verificable, no una colección de diagramas.',
  },
  {
    numero: 10,
    titulo: 'Cierre y transparencia',
    ruta: '/metodo',
    duracion: '1 min',
    foco: 'Marco metodológico, límites del ejercicio y declaración de uso de IA.',
    queDecir:
      'El trabajo se apoya en TOGAF como método, ArchiMate como lenguaje y BPMN y MER como notaciones especializadas. Declaramos también el alcance: esto es una arquitectura objetivo, no una implementación. Y declaramos el uso de herramientas de inteligencia artificial con el detalle que consta en la página de transparencia.',
  },
];

export const duracionTotal = '20 minutos';
