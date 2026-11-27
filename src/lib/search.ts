import { objetivos, capacidades } from '@/content/strategy';
import { procesos, actores } from '@/content/business';
import { entidades } from '@/content/data-model';
import { aplicaciones } from '@/content/applications';
import { brechas } from '@/content/transformation';
import { fases } from '@/content/roadmap';
import { vistas } from '@/content/archimate';

export type Hit = {
  id: string;
  tipo: string;
  titulo: string;
  detalle: string;
  ruta: string;
};

const vistasRuta: Record<string, string> = {
  'AM-01': '/estrategia',
  'AM-02': '/negocio',
  'AM-03': '/aplicaciones',
  'AM-04': '/tecnologia',
  'AM-05': '/trazabilidad',
};

export const indice: Hit[] = [
  { id: 'inicio', tipo: 'Módulo', titulo: 'Inicio', detalle: 'Identidad y resumen empresarial', ruta: '/' },
  { id: 'estrategia', tipo: 'Módulo', titulo: 'Estrategia', detalle: 'Misión, visión, objetivos y capacidades', ruta: '/estrategia' },
  { id: 'negocio', tipo: 'Módulo', titulo: 'Negocio', detalle: 'Procesos, actores y BPMN', ruta: '/negocio' },
  { id: 'informacion', tipo: 'Módulo', titulo: 'Información', detalle: 'Entidades, MER y diccionario', ruta: '/informacion' },
  { id: 'aplicaciones', tipo: 'Módulo', titulo: 'Aplicaciones', detalle: 'Sistemas, módulos e integraciones', ruta: '/aplicaciones' },
  { id: 'tecnologia', tipo: 'Módulo', titulo: 'Tecnología', detalle: 'Infraestructura, nube y seguridad', ruta: '/tecnologia' },
  { id: 'transformacion', tipo: 'Módulo', titulo: 'Transformación', detalle: 'As-Is, To-Be y brechas', ruta: '/transformacion' },
  { id: 'roadmap', tipo: 'Módulo', titulo: 'Roadmap', detalle: 'Fases, actividades e hitos', ruta: '/roadmap' },
  { id: 'trazabilidad', tipo: 'Módulo', titulo: 'Trazabilidad', detalle: 'Cadena estrategia → tecnología', ruta: '/trazabilidad' },
  { id: 'prototipo', tipo: 'Módulo', titulo: 'Prototipo', detalle: 'Demostración navegable de la plataforma propuesta', ruta: '/prototipo' },
  { id: 'metodo', tipo: 'Módulo', titulo: 'Marco y notaciones', detalle: 'TOGAF, ArchiMate, BPMN y MER', ruta: '/metodo' },
  ...objetivos.map((o) => ({ id: o.id, tipo: 'Objetivo', titulo: `${o.id} · ${o.titulo}`, detalle: o.descripcion, ruta: '/estrategia' })),
  ...capacidades.map((c) => ({ id: c.id, tipo: 'Capacidad', titulo: `${c.id} · ${c.nombre}`, detalle: c.descripcion, ruta: '/estrategia' })),
  ...procesos.map((p) => ({ id: p.id, tipo: 'Proceso', titulo: `${p.id} · ${p.nombre}`, detalle: p.proposito, ruta: '/negocio' })),
  ...actores.map((a) => ({ id: a.id, tipo: 'Actor', titulo: `${a.id} · ${a.nombre}`, detalle: a.rol, ruta: '/negocio' })),
  ...entidades.map((e) => ({ id: e.id, tipo: 'Entidad', titulo: `${e.id} · ${e.nombre}`, detalle: e.proposito, ruta: '/informacion' })),
  ...aplicaciones.map((a) => ({ id: a.id, tipo: 'Aplicación', titulo: `${a.sigla} · ${a.nombre}`, detalle: a.proposito, ruta: '/aplicaciones' })),
  ...brechas.map((b) => ({ id: b.id, tipo: 'Brecha', titulo: `${b.id} · ${b.titulo}`, detalle: b.situacionObjetivo, ruta: '/transformacion' })),
  ...fases.map((f) => ({ id: f.id, tipo: 'Fase', titulo: `${f.id} · ${f.nombre}`, detalle: f.objetivo, ruta: '/roadmap' })),
  ...vistas.map((v) => ({ id: v.id, tipo: 'Vista ArchiMate', titulo: `${v.id} · ${v.nombre}`, detalle: v.descripcion, ruta: vistasRuta[v.id] ?? '/' })),
];

export function buscar(q: string): Hit[] {
  const t = q.trim().toLowerCase();
  if (t.length < 2) return [];
  const palabras = t.split(/\s+/);
  return indice
    .map((h) => {
      const texto = `${h.id} ${h.tipo} ${h.titulo} ${h.detalle}`.toLowerCase();
      let score = 0;
      for (const p of palabras) {
        if (h.id.toLowerCase() === p) score += 30;
        else if (h.id.toLowerCase().startsWith(p)) score += 14;
        else if (h.titulo.toLowerCase().includes(p)) score += 8;
        else if (texto.includes(p)) score += 3;
        else return { h, score: -1 };
      }
      return { h, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 14)
    .map((x) => x.h);
}
