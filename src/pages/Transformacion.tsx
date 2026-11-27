import { useState } from 'react';
import { ArrowRight, Flag, ShieldAlert, Target, Wrench } from 'lucide-react';
import {
  PageHeader,
  Section,
  Card,
  Chip,
  Callout,
  ComoLeer,
  NextLayer,
  Tabla,
  Th,
  Td,
} from '@/components/ui';
import { ComparacionAsIsToBe, MatrizBrechas } from '@/components/diagrams/overview';
import { brechas } from '@/content/transformation';
import { fases } from '@/content/roadmap';
import { objetivos } from '@/content/strategy';
import { procesos } from '@/content/business';
import { nombreApp } from '@/content/applications';

function Escala({ valor, color }: { valor: number; color: string }) {
  return (
    <span className="inline-flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className="inline-block size-2 rounded-full"
          style={{ background: n <= valor ? color : '#dce5ee' }}
        />
      ))}
      <span className="ml-1 font-mono text-[10px] tabular-nums text-ink-400">{valor}/5</span>
    </span>
  );
}

export default function Transformacion() {
  const [sel, setSel] = useState('BR-01');
  const b = brechas.find((x) => x.id === sel)!;
  const fase = fases.find((f) => f.id === b.fase)!;

  return (
    <>
      <PageHeader
        numero="06"
        capa="Transformación"
        titulo="Qué debe cambiar, por qué y con qué esfuerzo"
        capaId="transformacion"
        lead="Ocho brechas entre la operación actual y la arquitectura objetivo. Cada una declara situación actual, situación objetivo, impacto, esfuerzo, riesgo y fase. No todas se resuelven al mismo tiempo."
        fase="E · F"
        faseNombre="Oportunidades, soluciones y migración"
        pregunta="¿Qué debe cambiar y por qué?"
      />

      <div className="page-shell space-y-16 py-12">
        {/* 6.1 As-Is / To-Be */}
        <Section
          numero="6.1"
          titulo="Arquitectura actual y arquitectura objetivo"
          descripcion="La comparación no es un antes/después decorativo: cada fila identifica el cambio de práctica que hace posible el resultado."
        >
          <Card className="p-3 sm:p-4">
            <div className="diagram-scroll">
              <div className="min-w-[980px]">
                <ComparacionAsIsToBe />
              </div>
            </div>
          </Card>
          <ComoLeer>
            Se lee por filas. La columna izquierda describe lo que ocurre hoy y no se presenta como una falla moral: es
            la consecuencia de haber crecido sin un modelo explícito. La columna central nombra el cambio de práctica; la
            derecha, el resultado verificable que la arquitectura propone. No hay una fila de «tecnología» separada de
            «negocio»: el cambio tecnológico sólo tiene sentido si cambia la práctica.
          </ComoLeer>
        </Section>

        {/* 6.2 Brechas */}
        <Section
          numero="6.2"
          titulo="Ocho brechas priorizadas"
          descripcion="Selecciona una brecha para ver su situación actual, su situación objetivo, el riesgo de no cerrarla y la mitigación prevista."
        >
          <div className="grid gap-5 lg:grid-cols-[0.75fr_1.25fr]">
            <div className="space-y-1.5">
              {brechas.map((x) => {
                const f = fases.find((y) => y.id === x.fase)!;
                return (
                  <button
                    key={x.id}
                    onClick={() => setSel(x.id)}
                    className={`w-full rounded-lg border p-3 text-left transition ${
                      sel === x.id
                        ? 'border-transformacion bg-transformacion-soft'
                        : 'border-line bg-white hover:border-transformacion/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] font-bold text-transformacion">{x.id}</span>
                      <span className="font-mono text-[9.5px] text-ink-400">impacto {x.impacto} · esfuerzo {x.esfuerzo}</span>
                    </div>
                    <p className="mt-1 text-[12px] font-medium leading-snug text-ink">{x.titulo}</p>
                    <p className="mt-1 text-[10px] text-ink-400">{f.id} · {f.nombre}</p>
                  </button>
                );
              })}
            </div>

            <Card className="fade-in p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-transformacion">{b.id}</span>
                <span className="rounded-full border border-transformacion/30 bg-transformacion-soft px-2 py-0.5 font-mono text-[10px] text-transformacion">
                  {b.fase} · {fase.nombre}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-semibold leading-snug text-ink">{b.titulo}</h3>
              <p className="mt-1 text-[11.5px] uppercase tracking-wider text-ink-400">{b.capa}</p>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="rounded-lg border border-line bg-mist/40 p-3">
                  <p className="eyebrow text-ink-400">Situación actual</p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-body">{b.situacionActual}</p>
                </div>
                <div className="rounded-lg border border-teal/25 bg-teal-50 p-3">
                  <p className="eyebrow text-teal-700">Situación objetivo</p>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-body">{b.situacionObjetivo}</p>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="flex items-center justify-between gap-2 rounded-lg border border-line p-3">
                  <span className="flex items-center gap-1.5 text-[11.5px] font-medium text-ink">
                    <Target className="size-3.5 text-gold" /> Impacto
                  </span>
                  <Escala valor={b.impacto} color="#b8831f" />
                </div>
                <div className="flex items-center justify-between gap-2 rounded-lg border border-line p-3">
                  <span className="flex items-center gap-1.5 text-[11.5px] font-medium text-ink">
                    <Wrench className="size-3.5 text-informacion" /> Esfuerzo
                  </span>
                  <Escala valor={b.esfuerzo} color="#2f6f9f" />
                </div>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div>
                  <p className="eyebrow mb-1.5 text-ink-400">Objetivos que atiende</p>
                  <div className="flex flex-wrap gap-1.5">
                    {b.objetivoIds.map((o) => (
                      <Chip key={o} to="/estrategia" tone="gold">
                        {o} · {objetivos.find((x) => x.id === o)?.titulo.slice(0, 34)}…
                      </Chip>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="eyebrow mb-1.5 text-ink-400">Procesos afectados</p>
                  <div className="flex flex-wrap gap-1.5">
                    {b.procesos.map((p) => (
                      <Chip key={p} to="/negocio">
                        {p} · {procesos.find((x) => x.id === p)?.nombre.slice(0, 28)}…
                      </Chip>
                    ))}
                  </div>
                </div>
              </div>

              {b.aplicaciones.length > 0 && (
                <div className="mt-3">
                  <p className="eyebrow mb-1.5 text-ink-400">Aplicaciones implicadas</p>
                  <div className="flex flex-wrap gap-1.5">
                    {b.aplicaciones.map((a) => (
                      <Chip key={a} to="/aplicaciones">
                        {a} · {nombreApp(a)}
                      </Chip>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-4 grid gap-3 md:grid-cols-2">
                <div className="rounded-lg border border-critical/20 bg-[#fbf0ef] p-3">
                  <p className="flex items-center gap-1.5 text-[11.5px] font-semibold text-critical">
                    <ShieldAlert className="size-3.5" /> Riesgo si no se cierra
                  </p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-body">{b.riesgo}</p>
                </div>
                <div className="rounded-lg border border-line bg-mist/40 p-3">
                  <p className="flex items-center gap-1.5 text-[11.5px] font-semibold text-ink">
                    <Flag className="size-3.5 text-teal" /> Mitigación prevista
                  </p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-body">{b.mitigacion}</p>
                </div>
              </div>
            </Card>
          </div>
        </Section>

        {/* 6.3 Matriz */}
        <Section
          numero="6.3"
          titulo="Matriz impacto / esfuerzo"
          descripcion="Una ayuda para decidir el orden, no una fórmula automática. La valoración es cualitativa y declarada como tal."
        >
          <Card className="p-3 sm:p-4">
            <div className="diagram-scroll">
              <div className="min-w-[920px]">
                <MatrizBrechas />
              </div>
            </div>
          </Card>
          <ComoLeer>
            El eje horizontal mide el impacto esperado sobre los objetivos; el vertical, el esfuerzo de cierre. El
            cuadrante inferior derecho concentra las acciones de mejor relación: alto impacto con bajo esfuerzo. Ahí están
            BR-07 y BR-08, ambas de la fase 1. El cuadrante superior derecho exige planificación: BR-03 y BR-04 dependen de
            que exista gobierno y dato confiable, por eso se abordan en la fase 2.
          </ComoLeer>
          <Callout tone="idea" titulo="La regla de secuencia">
            Primero se documenta y se gobierna; después se digitaliza el núcleo operativo; luego se expone al cliente; al
            final se integra la analítica. Invertir el orden produce el problema clásico: un portal atractivo que muestra
            información que nadie registró de forma confiable.
          </Callout>
        </Section>

        {/* 6.4 Decisiones */}
        <Section
          numero="6.4"
          titulo="Decisiones de transformación y su justificación"
          descripcion="Cada decisión tiene una razón explícita. Una arquitectura sin decisiones justificadas es sólo un conjunto de dibujos."
        >
          <Tabla>
            <thead>
              <tr>
                <Th>Decisión</Th>
                <Th>Alternativa descartada</Th>
                <Th>Por qué se elige esta opción</Th>
              </tr>
            </thead>
            <tbody>
              {[
                {
                  d: 'OMS como sistema dueño del pedido',
                  a: 'Mantener el pedido en hoja de cálculo y correo',
                  p: 'Sin un dueño único del estado, cada área construye su versión y la trazabilidad es imposible. El OMS concentra el ciclo de vida y los demás sistemas lo consultan.',
                },
                {
                  d: 'Integración por eventos sobre bus',
                  a: 'Llamadas directas entre sistemas',
                  p: 'Los sistemas cambian de estado en momentos distintos. El bus desacopla y tolera fallos; una llamada directa convierte la caída de un sistema en pérdida de pedidos.',
                },
                {
                  d: 'WMS operado por el personal del HUB con rol restringido',
                  a: 'Que LogiFlow registre el inventario desde su oficina',
                  p: 'El dato nace donde ocurre el movimiento. Registrarlo a distancia agrega un intermediario y un retraso que destruye la exactitud.',
                },
                {
                  d: 'Portal que consume servicios, sin lógica propia',
                  a: 'Portal con base de datos propia',
                  p: 'Duplicar la definición del pedido crea dos verdades. El portal debe mostrar lo que el OMS y el seguimiento ya saben.',
                },
                {
                  d: 'Facturación evaluada como servicio del mercado',
                  a: 'Desarrollar un sistema financiero propio',
                  p: 'El volumen no justifica un desarrollo propio y el cumplimiento tributario exige un proveedor autorizado. La decisión se toma en la fase 4.',
                },
              ].map((x) => (
                <tr key={x.d}>
                  <Td className="text-[11.5px] font-medium text-ink">{x.d}</Td>
                  <Td className="text-[11.5px] italic text-ink-400">{x.a}</Td>
                  <Td className="text-[11.5px]">{x.p}</Td>
                </tr>
              ))}
            </tbody>
          </Tabla>
        </Section>

        <Section numero="6.5" titulo="Qué hereda la siguiente capa" descripcion="Las brechas y decisiones se convierten en fases, actividades, responsables y criterios de éxito.">
          <NextLayer to="/roadmap" capa="Roadmap" titulo="Cuatro fases, dieciocho meses, hitos verificables" />
          <div className="mt-4 flex flex-wrap gap-2">
            {fases.map((f) => (
              <span key={f.id} className="flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-[11.5px] text-body">
                <ArrowRight className="size-3.5 text-transformacion" />
                {f.id} · {f.nombre}
              </span>
            ))}
          </div>
        </Section>
      </div>
    </>
  );
}
