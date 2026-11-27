/**
 * Datos institucionales y declaración de uso de inteligencia artificial.
 * Único punto de edición: portada, pie de página, versión imprimible y recorrido.
 */

export const institucional = {
  universidad: 'Universidad Libre',
  seccional: 'Seccional Barranquilla',
  facultad: 'Facultad de Ingeniería',
  asignatura: 'Arquitectura Empresarial',
  docente: 'Ing. Emiro Berrio',
  integrantes: ['Alejandro Cancino', 'Daniel Vega'],
  empresa: 'LogiFlow Caribe',
  producto: 'Portal de Arquitectura Empresarial',
  periodo: 'Periodo académico 2026-2',
  anio: '2026',
  urlPortal: 'https://alejo-090.github.io/LogiFlow-Caribe/',
  repositorio: 'https://github.com/Alejo-090/LogiFlow-Caribe',
};

export const declaracionIA = {
  version: '1.0',
  titulo: 'Declaración de uso de inteligencia artificial',
  resumen:
    'Este portal declara de forma explícita el alcance del apoyo de herramientas de inteligencia artificial generativa en su elaboración, y la responsabilidad plena del equipo sobre el contenido presentado.',
  clausulas: [
    {
      numero: '1',
      titulo: 'Alcance',
      texto:
        'Para la elaboración de este producto académico se utilizó un asistente de inteligencia artificial generativa como herramienta de apoyo, bajo supervisión y validación permanente de los integrantes del equipo. Su uso se limitó a las actividades descritas en la cláusula 2 y no sustituyó el criterio de los autores en ninguna decisión de contenido.',
    },
    {
      numero: '2',
      titulo: 'Usos específicos',
      texto:
        'La herramienta se empleó en: (a) estructuración y organización del contenido de las capas de arquitectura; (b) redacción asistida y revisión de estilo; (c) especificación y generación del código de la aplicación web —interfaz, componentes y diagramas—; y (d) verificación de coherencia de referencias cruzadas entre módulos.',
    },
    {
      numero: '3',
      titulo: 'Autoría del contenido',
      texto:
        'La definición del modelo de negocio, los objetivos estratégicos, los procesos, las entidades de información, la arquitectura propuesta y las decisiones de transformación son de autoría del equipo, discutidas y validadas por sus integrantes. Las propuestas tecnológicas se presentan como escenarios de arquitectura objetivo y no como implementaciones existentes.',
    },
    {
      numero: '4',
      titulo: 'Verificación humana',
      texto:
        'Todo el contenido generado fue revisado, corregido y aprobado por los integrantes. El equipo asume la responsabilidad plena sobre la exactitud, pertinencia y originalidad del producto presentado, así como sobre cualquier omisión que pudiera subsistir.',
    },
    {
      numero: '5',
      titulo: 'Naturaleza de la información',
      texto:
        'LogiFlow Caribe es una empresa ficticia con fines exclusivamente académicos. Las cifras presentadas son estimaciones declaradas y no se presentan como datos reales de una organización existente. No se emplearon datos personales de terceros ni información confidencial de ninguna entidad.',
    },
    {
      numero: '6',
      titulo: 'Trazabilidad de esta declaración',
      texto:
        'Esta declaración permanece visible en el portal y puede consultarse en cualquier momento durante la sustentación. Su versión y fecha se registran a continuación, de modo que cualquier cambio posterior pueda identificarse de forma verificable.',
    },
  ],
  firma: {
    lugar: 'Barranquilla, Colombia',
    nota: 'Declaración emitida por los autores del producto académico.',
  },
};
