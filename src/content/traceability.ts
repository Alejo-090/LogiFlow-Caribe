/**
 * Trazabilidad transversal: cadenas verificables entre capas.
 */

import { objetivos, type Objetivo } from './strategy';
import { procesos, actores, type Proceso } from './business';
import { entidades, type Entidad } from './data-model';
import { aplicaciones, type Aplicacion } from './applications';
import { brechas, type Brecha } from './transformation';
import { fases, type Fase } from './roadmap';

export type Cadena = {
  objetivo: Objetivo;
  procesos: Proceso[];
  entidades: Entidad[];
  aplicaciones: Aplicacion[];
  brechas: Brecha[];
  fases: Fase[];
};

export function cadenaObjetivo(objetivoId: string): Cadena {
  const objetivo = objetivos.find((o) => o.id === objetivoId)!;
  const procs = procesos.filter((p) => p.objetivoIds.includes(objetivoId));
  const entIds = new Set(procs.flatMap((p) => p.datos.map((d) => d.entidad)));
  const appIds = new Set(procs.flatMap((p) => p.aplicaciones));
  const bs = brechas.filter(
    (b) => b.objetivoIds.includes(objetivoId) || b.procesos.some((p) => procs.some((x) => x.id === p)),
  );
  const faseIds = new Set(bs.flatMap((b) => b.fase));
  return {
    objetivo,
    procesos: procs,
    entidades: entidades.filter((e) => entIds.has(e.id)),
    aplicaciones: aplicaciones.filter((a) => appIds.has(a.id)),
    brechas: bs,
    fases: fases.filter((f) => faseIds.has(f.id)),
  };
}

export const cadenas: Cadena[] = objetivos.map((o) => cadenaObjetivo(o.id));

export function actorNombre(id: string) {
  return actores.find((a) => a.id === id)?.nombre ?? id;
}

export function procesosPorObjetivo(objetivoId: string) {
  return procesos.filter((p) => p.objetivoIds.includes(objetivoId));
}

export function entidadesPorObjetivo(objetivoId: string) {
  const pids = procesosPorObjetivo(objetivoId).map((p) => p.id);
  const entIds = new Set(
    procesos.filter((p) => pids.includes(p.id)).flatMap((p) => p.datos.map((d) => d.entidad)),
  );
  return entidades.filter((e) => entIds.has(e.id));
}

export function aplicacionesPorObjetivo(objetivoId: string) {
  const pids = procesosPorObjetivo(objetivoId).map((p) => p.id);
  return aplicaciones.filter((a) => a.procesos.some((p) => pids.includes(p)));
}

export function brechasPorObjetivo(objetivoId: string) {
  return brechas.filter((b) => b.objetivoIds.includes(objetivoId));
}
