/**
 * Contenido de la página /metodo: marco TOGAF, notaciones y criterios de lectura.
 */

export const notaciones = [
  {
    id: 'TOGAF',
    nombre: 'TOGAF ADM',
    version: '10',
    pregunta: '¿En qué orden y con qué gobierno se construye la arquitectura?',
    rol: 'Método',
    descripcion:
      'El ciclo de desarrollo de arquitectura organiza el trabajo en fases. Aquí se usa como columna vertebral: cada capa del portal corresponde a una fase del ciclo, y el roadmap corresponde al plan de migración.',
    dondeVive: 'Insignia en el encabezado de cada módulo y tabla de correspondencia.',
    noHace: 'No es una notación de diagramas: no define cómo dibujar, sino qué decidir y en qué orden.',
  },
  {
    id: 'ARCHIMATE',
    nombre: 'ArchiMate',
    version: '3.2',
    pregunta: '¿Cómo se relacionan los elementos entre capas?',
    rol: 'Lenguaje de arquitectura',
    descripcion:
      'Lenguaje estándar de The Open Group para describir arquitecturas. Permite expresar en un mismo modelo motivación, negocio, aplicación y tecnología, con relaciones tipadas como realización, servicio o asignación.',
    dondeVive: 'Cinco vistas distribuidas entre Estrategia, Negocio, Aplicaciones y Tecnología.',
    noHace: 'No describe el comportamiento detallado de un proceso paso a paso; para eso se usa BPMN.',
  },
  {
    id: 'BPMN',
    nombre: 'BPMN',
    version: '2.0',
    pregunta: '¿Cómo se comporta un proceso en el tiempo?',
    rol: 'Notación de proceso',
    descripcion:
      'Modela el flujo de actividades, eventos y decisiones con carriles por participante. Se usa para los procesos donde el comportamiento y las excepciones son relevantes.',
    dondeVive: 'Tres diagramas en el módulo de Negocio.',
    noHace: 'No modela la estructura de datos ni la infraestructura tecnológica.',
  },
  {
    id: 'MER',
    nombre: 'Modelo entidad-relación',
    version: 'Chen / notación pie de gallo',
    pregunta: '¿Cómo se estructura y relaciona la información?',
    rol: 'Notación de datos',
    descripcion:
      'Define entidades, atributos, claves y cardinalidades. Es la base del diccionario de datos y de la matriz proceso–dato.',
    dondeVive: 'Un diagrama en el módulo de Información.',
    noHace: 'No describe procesos ni decisiones; describe estructura y reglas de integridad.',
  },
];

export const criteriosLectura = [
  {
    titulo: 'Estado del elemento',
    texto:
      'Toda ficha y todo elemento de diagrama indica si es ACTUAL —lo que existe hoy— o PROPUESTO —lo que la arquitectura objetivo plantea—. Ninguna propuesta se presenta como implementación existente.',
  },
  {
    titulo: 'Identificadores',
    texto:
      'Cada elemento tiene un identificador estable: OE para objetivos, CA para capacidades, PM/PE/PA para procesos, EN para entidades, AP para aplicaciones, BR para brechas, FA para fases y AM para vistas ArchiMate. Los identificadores permiten rastrear relaciones entre módulos.',
  },
  {
    titulo: 'Relaciones verificables',
    texto:
      'Las relaciones no son decorativas. Un objetivo se vincula a procesos, los procesos a entidades y aplicaciones, las brechas a fases. Si una relación no existe, el validador lo reporta en la construcción del portal.',
  },
  {
    titulo: 'Divulgación progresiva',
    texto:
      'Cada módulo presenta primero la idea fuerza y luego permite profundizar. Los diagramas se explican con una leyenda y un párrafo de lectura antes de exigir interpretación.',
  },
];

export const alcanceYLimites = [
  {
    tipo: 'Incluido',
    items: [
      'Modelo de negocio, estrategia y capacidades',
      'Catorce procesos con comportamiento BPMN en los casos críticos',
      'Quince entidades con diccionario y modelo relacional',
      'Siete sistemas propuestos e integraciones documentadas',
      'Arquitectura tecnológica objetivo y controles de seguridad',
      'Análisis de brechas y roadmap de dieciocho meses',
    ],
  },
  {
    tipo: 'Excluido',
    items: [
      'Implementación real de los sistemas propuestos',
      'Integración efectiva con transportadoras u operadores de HUB',
      'Certificaciones ISO o habilitaciones tributarias',
      'Estimaciones financieras detalladas de inversión',
      'Aplicaciones móviles nativas para conductor o bodega',
    ],
  },
];
