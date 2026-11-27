/**
 * Correspondencia entre las capas del portal y el ciclo ADM de TOGAF.
 * Se usa como insignia en cada módulo y como tabla en /metodo.
 */

export type FaseAdm =
  | 'Preliminar'
  | 'A'
  | 'B'
  | 'C'
  | 'D'
  | 'E'
  | 'F'
  | 'G'
  | 'H';

export type CapaId =
  | 'estrategia'
  | 'negocio'
  | 'informacion'
  | 'aplicaciones'
  | 'tecnologia'
  | 'transformacion'
  | 'roadmap'
  | 'trazabilidad';

export const capas: Array<{
  id: CapaId;
  nombre: string;
  ruta: string;
  fase: string;
  faseNombre: string;
  pregunta: string;
  descripcion: string;
}> = [
  {
    id: 'estrategia',
    nombre: 'Estrategia',
    ruta: '/estrategia',
    fase: 'Preliminar · A',
    faseNombre: 'Visión de arquitectura',
    pregunta: '¿Hacia dónde va la organización y con qué capacidades?',
    descripcion:
      'Misión, visión, objetivos estratégicos, propuesta de valor y capacidades que orientan toda la arquitectura.',
  },
  {
    id: 'negocio',
    nombre: 'Negocio',
    ruta: '/negocio',
    fase: 'B',
    faseNombre: 'Arquitectura de negocio',
    pregunta: '¿Cómo opera la organización para entregar su propuesta de valor?',
    descripcion:
      'Cadena de valor, procesos estratégicos, principales y de apoyo, actores y comportamiento detallado en BPMN.',
  },
  {
    id: 'informacion',
    nombre: 'Información',
    ruta: '/informacion',
    fase: 'C',
    faseNombre: 'Arquitectura de datos',
    pregunta: '¿Qué información sostiene la operación y cómo se relaciona?',
    descripcion:
      'Entidades, modelo entidad-relación, diccionario de datos, flujos de información y matriz proceso–dato.',
  },
  {
    id: 'aplicaciones',
    nombre: 'Aplicaciones',
    ruta: '/aplicaciones',
    fase: 'C',
    faseNombre: 'Arquitectura de aplicaciones',
    pregunta: '¿Qué sistemas soportan los procesos y cómo se integran?',
    descripcion:
      'Siete sistemas propuestos, sus módulos, responsabilidades, integraciones y estado actual frente al objetivo.',
  },
  {
    id: 'tecnologia',
    nombre: 'Tecnología',
    ruta: '/tecnologia',
    fase: 'D',
    faseNombre: 'Arquitectura tecnológica',
    pregunta: '¿Sobre qué infraestructura se sostiene todo lo anterior?',
    descripcion:
      'Nube, red, cómputo, datos, servicios gestionados, seguridad de la información y continuidad del negocio.',
  },
  {
    id: 'transformacion',
    nombre: 'Transformación',
    ruta: '/transformacion',
    fase: 'E · F',
    faseNombre: 'Oportunidades, soluciones y migración',
    pregunta: '¿Qué debe cambiar y por qué?',
    descripcion:
      'Arquitectura actual, arquitectura objetivo, análisis de brechas y justificación de cada decisión de cambio.',
  },
  {
    id: 'roadmap',
    nombre: 'Roadmap',
    ruta: '/roadmap',
    fase: 'F · G',
    faseNombre: 'Plan de migración y gobierno',
    pregunta: '¿En qué orden, con qué responsables y en cuánto tiempo?',
    descripcion:
      'Cuatro fases en dieciocho meses, actividades, hitos, dependencias y criterios de éxito verificables.',
  },
  {
    id: 'trazabilidad',
    nombre: 'Trazabilidad',
    ruta: '/trazabilidad',
    fase: 'H',
    faseNombre: 'Gestión del cambio',
    pregunta: '¿Cómo se conecta una decisión estratégica con un servidor?',
    descripcion:
      'Matriz transversal que enlaza objetivos, procesos, datos, aplicaciones, tecnología, brechas y fases.',
  },
];

export const fasesAdm: Array<{
  fase: FaseAdm;
  nombre: string;
  descripcion: string;
  modulo: string;
}> = [
  {
    fase: 'Preliminar',
    nombre: 'Arquitectura preliminar',
    descripcion:
      'Definición del alcance, principios de arquitectura y gobierno del ejercicio.',
    modulo: 'Estrategia',
  },
  {
    fase: 'A',
    nombre: 'Visión de arquitectura',
    descripcion:
      'Objetivos estratégicos, capacidades y propuesta de valor que la arquitectura debe habilitar.',
    modulo: 'Estrategia',
  },
  {
    fase: 'B',
    nombre: 'Arquitectura de negocio',
    descripcion:
      'Procesos, actores y servicios de negocio; comportamiento mediante BPMN.',
    modulo: 'Negocio',
  },
  {
    fase: 'C',
    nombre: 'Arquitecturas de datos y aplicaciones',
    descripcion:
      'Entidades, relaciones, diccionario, sistemas e integraciones.',
    modulo: 'Información y Aplicaciones',
  },
  {
    fase: 'D',
    nombre: 'Arquitectura tecnológica',
    descripcion:
      'Infraestructura, red, nube, seguridad y continuidad.',
    modulo: 'Tecnología',
  },
  {
    fase: 'E',
    nombre: 'Oportunidades y soluciones',
    descripcion:
      'Identificación de brechas y definición de la arquitectura objetivo.',
    modulo: 'Transformación',
  },
  {
    fase: 'F',
    nombre: 'Plan de migración',
    descripcion:
      'Fases, actividades, dependencias y criterios de éxito del cambio.',
    modulo: 'Transformación y Roadmap',
  },
  {
    fase: 'G',
    nombre: 'Gobierno de la implementación',
    descripcion:
      'Seguimiento de hitos, control de avance y gestión de riesgos del roadmap.',
    modulo: 'Roadmap',
  },
  {
    fase: 'H',
    nombre: 'Gestión del cambio',
    descripcion:
      'Adopción organizacional y sostenibilidad de la transformación.',
    modulo: 'Trazabilidad',
  },
];
