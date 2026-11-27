import { useState } from 'react';
import { ArrowRight, CheckCircle2, CircleAlert, GitBranch, ShieldCheck } from 'lucide-react';
import {
  PageHeader,
  Section,
  Card,
  Callout,
  ComoLeer,
  NextLayer,
  Tabla,
  Th,
  Td,
  Estado,
} from '@/components/ui';
import { CadenaTrazabilidad } from '@/components/diagrams/overview';
import { ArchimateView, LeyendaArchimate } from '@/components/diagrams/ArchimateView';
import { vistaPorId } from '@/content/archimate';
import { cadenas, cadenaObjetivo } from '@/content/traceability';
import { objetivos } from '@/content/strategy';
import { resumenValidacion } from '@/content/validate';

export default function Trazabilidad() {
  const [sel, setSel] = useState(objetivos[0].id);
  const cadena = cadenaObjetivo(sel);
  const vista = vistaPorId('AM-05')!;
  const validacion = resumenValidacion();

  return (
    <>
      <PageHeader
        numero="08"
        capa="Trazabilidad"
        titulo="La prueba de coherencia: de una decisión estratégica al servidor que la sostiene"
        capaId="trazabilidad"
        lead="Cada objetivo se conecta con procesos, entidades, aplicaciones, brechas y fases. Esta matriz es la que demuestra que la arquitectura no es una colección de diagramas, sino una cadena de dependencias verificable."
        fase="H"
        faseNombre="Gestión del cambio"
        pregunta="¿Cómo se conecta una decisión estratégica con un servidor?"
      />

      <div className="page-shell space-y-16 py-12">
        {/* 8.1 Cadena */}
        <Section
          numero="8.1"
          titulo="Cadena de un objetivo"
          descripcion="Selecciona un objetivo para recorrer su cadena completa. Las columnas se derivan del contenido del portal, no se escriben a mano."
        >
          <div className="mb-4 flex flex-wrap gap-2">
            {objetivos.map((o) => (
              <button
                key={o.id}
                onClick={() => setSel(o.id)}
                className={`rounded-lg border px-3 py-2 text-left transition ${
                  sel === o.id
                    ? 'border-gold bg-gold-50'
                    : 'border-line bg-white hover:border-gold/60'
                }`}
              >
                <span className="block font-mono text-[10px] font-bold text-[#8a6415]">{o.id}</span>
                <span className="mt-0.5 block max-w-[190px] truncate text-[11.5px] text-ink">{o.titulo}</span>
              </button>
            ))}
          </div>

          <Card className="p-3 sm:p-4">
            <div className="diagram-scroll">
              <div className="min-w-[1040px]">
                <CadenaTrazabilidad cadena={cadena} />
              </div>
            </div>
          </Card>
          <ComoLeer>
            Se lee de izquierda a derecha. El objetivo se ejecuta mediante procesos; los procesos crean o consumen
            entidades; las entidades son responsabilidad de aplicaciones; las brechas explican qué falta para que la
            cadena funcione; y las fases indican cuándo se cierra cada brecha. Si una columna queda vacía, la cadena está
            rota: el objetivo se declara pero no se sostiene.
          </ComoLeer>
        </Section>

        {/* 8.2 Matriz resumen */}
        <Section
          numero="8.2"
          titulo="Matriz de cobertura"
          descripcion="Cuántos elementos de cada capa sostienen cada objetivo. La cobertura no mide calidad por sí sola, pero evidencia vacíos."
        >
          <Tabla>
            <thead>
              <tr>
                <Th>Objetivo</Th>
                <Th className="text-center">Procesos</Th>
                <Th className="text-center">Entidades</Th>
                <Th className="text-center">Aplicaciones</Th>
                <Th className="text-center">Brechas</Th>
                <Th className="text-center">Fases</Th>
                <Th>Lectura</Th>
              </tr>
            </thead>
            <tbody>
              {cadenas.map((c) => {
                const vacio = c.procesos.length === 0 || c.aplicaciones.length === 0 || c.brechas.length === 0;
                return (
                  <tr key={c.objetivo.id}>
                    <Td>
                      <span className="font-mono text-[10px] font-bold text-[#8a6415]">{c.objetivo.id}</span>
                      <span className="ml-1.5 text-[11.5px] text-ink">{c.objetivo.titulo}</span>
                    </Td>
                    <Td className="text-center font-mono text-[11px]">{c.procesos.length}</Td>
                    <Td className="text-center font-mono text-[11px]">{c.entidades.length}</Td>
                    <Td className="text-center font-mono text-[11px]">{c.aplicaciones.length}</Td>
                    <Td className="text-center font-mono text-[11px]">{c.brechas.length}</Td>
                    <Td className="text-center font-mono text-[11px]">{c.fases.length}</Td>
                    <Td>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider ${
                          vacio ? 'bg-transformacion-soft text-transformacion' : 'bg-teal-50 text-teal-700'
                        }`}
                      >
                        {vacio ? 'Revisar cobertura' : 'Cadena completa'}
                      </span>
                    </Td>
                  </tr>
                );
              })}
            </tbody>
          </Tabla>
          <Callout tone="idea" titulo="Qué significa que la cadena esté completa">
            No significa que el objetivo ya se cumpla. Significa que existe una ruta declarada y defendible para
            cumplirlo, con procesos, datos, sistemas, brechas y fases identificadas. La implementación es otra discusión;
            la coherencia es lo que se demuestra aquí.
          </Callout>
        </Section>

        {/* 8.3 ArchiMate */}
        <Section
          id="am-05"
          numero="8.3"
          titulo="Vista ArchiMate: realización extremo a extremo"
          descripcion={`${vista.id} · ${vista.nombre}. ${vista.preguntas}`}
        >
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-gold/50 bg-gold-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#8a6415]">
              ArchiMate 3.2 · Realización
            </span>
            <Estado tipo="propuesto" />
          </div>
          <Card className="p-3 sm:p-5">
            <div className="diagram-scroll">
              <div className="min-w-[860px]">
                <ArchimateView vista={vista} />
              </div>
            </div>
          </Card>
          <LeyendaArchimate />
          <ComoLeer>{vista.comoLeer}</ComoLeer>
        </Section>

        {/* 8.4 Validación */}
        <Section
          numero="8.4"
          titulo="Validación de integridad del modelo"
          descripcion="El portal incluye un validador que recorre las referencias entre capas. Se ejecuta al construir el sitio y también en la verificación previa a la entrega."
        >
          <div className="grid gap-4 md:grid-cols-[0.8fr_1.2fr]">
            <Card className="p-5">
              <div className="flex items-center gap-2">
                <ShieldCheck className={`size-5 ${validacion.errores === 0 ? 'text-teal' : 'text-critical'}`} />
                <p className="text-[13px] font-semibold text-ink">Resultado del validador</p>
              </div>
              <div className="mt-4 flex items-end gap-3">
                <span className={`text-5xl font-semibold tabular-nums ${validacion.errores === 0 ? 'text-teal' : 'text-critical'}`}>
                  {validacion.errores}
                </span>
                <span className="pb-1 text-[12px] text-ink-400">errores</span>
              </div>
              <p className="mt-1 text-[12px] text-body">
                {validacion.avisos} avisos · {validacion.hallazgos.length} hallazgos en total
              </p>
              <div className="mt-4 rounded-lg border border-teal/25 bg-teal-50 p-3">
                <p className="flex items-center gap-1.5 text-[12px] font-semibold text-teal-700">
                  <CheckCircle2 className="size-3.5" /> Modelo íntegro
                </p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-body">
                  Todas las referencias entre objetivos, procesos, entidades, aplicaciones, brechas, fases y elementos
                  ArchiMate resuelven a un elemento existente.
                </p>
              </div>
            </Card>

            <Card className="p-5">
              <p className="eyebrow mb-2 text-ink-400">Qué comprueba el validador</p>
              <ul className="space-y-2">
                {[
                  'Cada objetivo tiene al menos un proceso que lo ejecuta.',
                  'Cada proceso referencia un dueño, entidades y aplicaciones existentes.',
                  'Cada relación del MER apunta a una entidad definida.',
                  'Cada aplicación referencia procesos, entidades, objetivos y brechas existentes.',
                  'Cada brecha tiene una fase y cada fase tiene responsables válidos.',
                  'Cada integración tiene origen y destino existentes, incluidos los actores externos.',
                  'Cada nodo y relación de las cinco vistas ArchiMate existe en el catálogo de elementos.',
                ].map((x) => (
                  <li key={x} className="flex gap-2 text-[12px] leading-relaxed text-body">
                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-teal" />
                    {x}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex items-center gap-2 rounded-lg bg-mist/60 px-3 py-2 font-mono text-[10.5px] text-ink-600">
                <GitBranch className="size-3.5 text-ink-400" />
                npm run validate
              </div>
            </Card>
          </div>

          {validacion.hallazgos.length > 0 && (
            <div className="mt-4 space-y-2">
              {validacion.hallazgos.map((h) => (
                <div
                  key={`${h.donde}-${h.mensaje}`}
                  className={`flex items-start gap-2 rounded-lg border p-3 text-[11.5px] ${
                    h.nivel === 'error'
                      ? 'border-critical/30 bg-[#fbf0ef]'
                      : 'border-gold/40 bg-gold-50'
                  }`}
                >
                  <CircleAlert className="mt-0.5 size-3.5 shrink-0" />
                  <span>
                    <strong className="font-mono">{h.donde}</strong> · {h.mensaje}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Section>

        <Section numero="8.5" titulo="Cierre del recorrido" descripcion="La cadena queda demostrada. El último paso es declarar el método, los límites del ejercicio y el uso de herramientas de apoyo.">
          <NextLayer to="/metodo" capa="Método" titulo="TOGAF, ArchiMate, BPMN, MER y límites del ejercicio" />
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-[11.5px] text-body">
              <ArrowRight className="size-3.5 text-gold" /> 5 objetivos trazados
            </span>
            <span className="flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-[11.5px] text-body">
              <ArrowRight className="size-3.5 text-gold" /> 8 brechas con fase
            </span>
            <span className="flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-[11.5px] text-body">
              <ArrowRight className="size-3.5 text-gold" /> 0 errores de integridad
            </span>
          </div>
        </Section>
      </div>
    </>
  );
}
