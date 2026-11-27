/**
 * Validador de integridad del modelo de contenido.
 * Se ejecuta con `npm run validate` y también en desarrollo para detectar
 * referencias huérfanas entre capas.
 */

import { objetivos } from './strategy';
import { procesos, actores } from './business';
import { entidades } from './data-model';
import { aplicaciones, integraciones } from './applications';
import { brechas } from './transformation';
import { fases } from './roadmap';
import { elementos, vistas } from './archimate';

export type Hallazgo = { nivel: 'error' | 'aviso'; donde: string; mensaje: string };

export function validarModelo(): Hallazgo[] {
  const out: Hallazgo[] = [];
  const oe = new Set(objetivos.map((o) => o.id));
  const pr = new Set(procesos.map((p) => p.id));
  const en = new Set(entidades.map((e) => e.id));
  const ap = new Set(aplicaciones.map((a) => a.id));
  const br = new Set(brechas.map((b) => b.id));
  const fa = new Set(fases.map((f) => f.id));
  const ac = new Set(actores.map((a) => a.id));

  for (const p of procesos) {
    p.objetivoIds.forEach((id) => {
      if (!oe.has(id)) out.push({ nivel: 'error', donde: p.id, mensaje: `Objetivo inexistente: ${id}` });
    });
    p.datos.forEach((d) => {
      if (!en.has(d.entidad)) out.push({ nivel: 'error', donde: p.id, mensaje: `Entidad inexistente: ${d.entidad}` });
    });
    p.aplicaciones.forEach((id) => {
      if (!ap.has(id)) out.push({ nivel: 'error', donde: p.id, mensaje: `Aplicación inexistente: ${id}` });
    });
    if (!ac.has(p.dueno)) out.push({ nivel: 'error', donde: p.id, mensaje: `Dueño inexistente: ${p.dueno}` });
  }

  for (const e of entidades) {
    e.relaciones.forEach((r) => {
      if (!en.has(r.hacia)) out.push({ nivel: 'error', donde: e.id, mensaje: `Relación hacia entidad inexistente: ${r.hacia}` });
    });
    if (!procesos.some((p) => p.datos.some((d) => d.entidad === e.id))) {
      out.push({ nivel: 'aviso', donde: e.id, mensaje: 'Entidad sin proceso que la utilice.' });
    }
  }

  for (const a of aplicaciones) {
    a.procesos.forEach((id) => {
      if (!pr.has(id)) out.push({ nivel: 'error', donde: a.id, mensaje: `Proceso inexistente: ${id}` });
    });
    a.entidades.forEach((id) => {
      if (!en.has(id)) out.push({ nivel: 'error', donde: a.id, mensaje: `Entidad inexistente: ${id}` });
    });
    a.objetivoIds.forEach((id) => {
      if (!oe.has(id)) out.push({ nivel: 'error', donde: a.id, mensaje: `Objetivo inexistente: ${id}` });
    });
    a.brechas.forEach((id) => {
      if (!br.has(id)) out.push({ nivel: 'error', donde: a.id, mensaje: `Brecha inexistente: ${id}` });
    });
  }

  for (const b of brechas) {
    b.objetivoIds.forEach((id) => {
      if (!oe.has(id)) out.push({ nivel: 'error', donde: b.id, mensaje: `Objetivo inexistente: ${id}` });
    });
    b.procesos.forEach((id) => {
      if (!pr.has(id)) out.push({ nivel: 'error', donde: b.id, mensaje: `Proceso inexistente: ${id}` });
    });
    b.aplicaciones.forEach((id) => {
      if (!ap.has(id)) out.push({ nivel: 'error', donde: b.id, mensaje: `Aplicación inexistente: ${id}` });
    });
    if (!fa.has(b.fase)) out.push({ nivel: 'error', donde: b.id, mensaje: `Fase inexistente: ${b.fase}` });
  }

  for (const f of fases) {
    f.brechas.forEach((id) => {
      if (!br.has(id)) out.push({ nivel: 'error', donde: f.id, mensaje: `Brecha inexistente: ${id}` });
    });
    f.aplicaciones.forEach((id) => {
      if (!ap.has(id)) out.push({ nivel: 'error', donde: f.id, mensaje: `Aplicación inexistente: ${id}` });
    });
    f.actividades.forEach((a) => {
      if (!ac.has(a.responsable)) out.push({ nivel: 'error', donde: f.id, mensaje: `Responsable inexistente: ${a.responsable}` });
    });
  }

  const integ = new Set<string>([...ap, 'EXT-TRANSP', 'EXT-HUB']);
  for (const i of integraciones) {
    if (!integ.has(i.origen)) out.push({ nivel: 'error', donde: i.id, mensaje: `Origen de integración inexistente: ${i.origen}` });
    if (!integ.has(i.destino)) out.push({ nivel: 'error', donde: i.id, mensaje: `Destino de integración inexistente: ${i.destino}` });
  }

  const el = new Set(elementos.map((e) => e.id));
  for (const v of vistas) {
    v.nodos.forEach((n) => {
      if (!el.has(n.id)) out.push({ nivel: 'error', donde: v.id, mensaje: `Elemento ArchiMate inexistente: ${n.id}` });
    });
    v.relaciones.forEach((r) => {
      if (!el.has(r.from)) out.push({ nivel: 'error', donde: v.id, mensaje: `Origen de relación inexistente: ${r.from}` });
      if (!el.has(r.to)) out.push({ nivel: 'error', donde: v.id, mensaje: `Destino de relación inexistente: ${r.to}` });
    });
  }

  const refs = elementos.map((e) => e.ref).filter(Boolean) as string[];
  const universal = new Set<string>([...oe, ...pr, ...en, ...ap, ...ac, ...br, ...fa]);
  for (const r of refs) {
    if (!universal.has(r)) out.push({ nivel: 'error', donde: 'archimate', mensaje: `Referencia inexistente: ${r}` });
  }

  for (const o of objetivos) {
    if (!procesos.some((p) => p.objetivoIds.includes(o.id))) {
      out.push({ nivel: 'error', donde: o.id, mensaje: 'Objetivo sin proceso asociado.' });
    }
    if (!brechas.some((b) => b.objetivoIds.includes(o.id))) {
      out.push({ nivel: 'aviso', donde: o.id, mensaje: 'Objetivo sin brecha asociada.' });
    }
  }

  return out;
}

export const resumenValidacion = () => {
  const h = validarModelo();
  return {
    errores: h.filter((x) => x.nivel === 'error').length,
    avisos: h.filter((x) => x.nivel === 'aviso').length,
    hallazgos: h,
  };
};
