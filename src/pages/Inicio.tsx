import { ArrowRight, Building2, Network, Radar, Route as RouteIcon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { capas } from '@/config/togaf';
import { institucional } from '@/config/institucional';
import { tonos } from '@/lib/tono';
import { objetivos } from '@/content/strategy';
import { procesos } from '@/content/business';
import { entidades } from '@/content/data-model';
import { aplicaciones } from '@/content/applications';
import { fases } from '@/content/roadmap';

const flujo = [
  'Solicitud',
  'Validación',
  'Recolección',
  'HUB',
  'Almacenamiento',
  'Preparación',
  'Transporte',
  'Distribución',
  'Entrega',
];

export default function Inicio() {
  return (
    <>
      {/* ── Portada ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b border-line bg-ink text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.13]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        <div className="pointer-events-none absolute -right-40 -top-24 size-[520px] rounded-full bg-teal/20 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 size-[380px] rounded-full bg-gold/10 blur-3xl" />

        <div className="page-shell relative py-16 lg:py-24">
          <div className="flex flex-wrap items-center gap-3 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white/50">
            <span>{institucional.universidad} · {institucional.seccional}</span>
            <span className="size-1 rounded-full bg-gold" />
            <span>{institucional.asignatura}</span>
          </div>

          <div className="mt-8 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div>
              <h1 className="max-w-3xl text-4xl font-semibold leading-[1.05] tracking-tight sm:text-5xl lg:text-[3.6rem]">
                La arquitectura de una red logística{' '}
                <span className="italic text-gold">sin activos propios</span>.
              </h1>
              <p className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-white/70">
                LogiFlow Caribe coordina recolección, almacenamiento y distribución para PYMES del Caribe colombiano.
                No tiene flota ni bodegas: tiene una red de aliados y, sobre todo, la obligación de que la información
                sea confiable en cada eslabón.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/estrategia"
                  className="group inline-flex items-center gap-2 rounded-lg bg-gold px-5 py-3 text-sm font-semibold text-ink transition hover:bg-gold-100"
                >
                  Explorar la arquitectura
                  <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/trazabilidad"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-medium text-white/85 transition hover:border-white/60 hover:bg-white/5"
                >
                  Ver la cadena completa
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { n: '14', l: 'procesos definidos' },
                { n: '15', l: 'entidades de datos' },
                { n: '7', l: 'sistemas propuestos' },
                { n: '18', l: 'meses de roadmap' },
              ].map((k) => (
                <div key={k.l} className="rounded-xl border border-white/15 bg-white/[0.04] p-4 backdrop-blur-sm">
                  <p className="text-3xl font-semibold tabular-nums tracking-tight text-white">{k.n}</p>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-white/45">{k.l}</p>
                </div>
              ))}
              <div className="col-span-2 rounded-xl border border-gold/25 bg-gold/[0.07] p-4">
                <p className="text-[11px] uppercase tracking-wider text-gold/80">Estado del trabajo</p>
                <p className="mt-1 text-[13px] leading-relaxed text-white/70">
                  Arquitectura <span className="font-semibold text-white">objetivo</span>. Los sistemas se presentan
                  como propuesta; no se declara nada como implementado.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Modelo de negocio ───────────────────────────────── */}
      <section className="border-b border-line bg-white">
        <div className="page-shell py-14 lg:py-16">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow text-ink-400">El modelo en una frase</p>
              <h2 className="mt-3 text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl">
                Coordinamos la logística de otros, con el control de información de una operación propia.
              </h2>
              <p className="lead mt-5">
                La empresa no invierte en camiones ni en bodegas: contrata transportadoras y alquila espacios de
                almacenamiento. Su ventaja no está en los activos, sino en la coordinación, la supervisión y el dato.
                Por eso la arquitectura empresarial no es un adorno: es el activo central del negocio.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { icono: RouteIcon, t: 'Sin flota', d: 'La capacidad de transporte se contrata a transportadoras regionales bajo acuerdos de servicio.' },
                { icono: Building2, t: 'Sin bodegas', d: 'El almacenamiento se alquila a operadores de HUB, con condiciones y responsabilidades definidas.' },
                { icono: Radar, t: 'Con control', d: 'Pedidos, inventario, rutas y entregas se gobiernan desde un solo modelo de información.' },
              ].map((c) => (
                <div key={c.t} className="rounded-xl border border-line bg-mist/40 p-4">
                  <c.icono className="size-5 text-teal" />
                  <p className="mt-3 text-sm font-semibold text-ink">{c.t}</p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-body">{c.d}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 rounded-xl border border-line bg-mist/40 p-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <p className="eyebrow text-ink-400">Flujo operativo</p>
              <Link to="/negocio" className="text-[11.5px] font-medium text-teal hover:underline">
                Ver los procesos y el BPMN →
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-y-2">
              {flujo.map((f, i) => (
                <div key={f} className="flex items-center">
                  <span className="rounded-md border border-line bg-white px-2.5 py-1.5 text-[11.5px] font-medium text-ink-600">
                    {f}
                  </span>
                  {i < flujo.length - 1 && <ArrowRight className="mx-1.5 size-3 text-ink-400/60" />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Mapa de capas ───────────────────────────────────── */}
      <section className="bg-mist">
        <div className="page-shell py-14 lg:py-20">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow text-ink-400">El portal</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
              Ocho capas, una sola cadena de decisiones
            </h2>
            <p className="lead mt-4">
              Cada capa hereda lo definido en la anterior y lo concreta. La última, trazabilidad, es la que demuestra
              que la cadena existe de verdad.
            </p>
          </div>

          <div className="grid gap-2.5">
            {capas.map((c, i) => {
              const t = tonos[c.id];
              return (
                <Link
                  key={c.id}
                  to={c.ruta}
                  className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-xl border border-line bg-white p-4 transition hover:border-ink-400/60 hover:shadow-[0_2px_18px_rgba(16,43,70,0.07)] sm:gap-6 sm:p-5"
                >
                  <div className="flex items-center gap-3 sm:gap-4">
                    <span className="font-mono text-[11px] tabular-nums text-ink-400">0{i + 1}</span>
                    <span className="hidden size-10 place-items-center rounded-lg sm:grid" style={{ background: t.hexFondo }}>
                      <span className="size-2.5 rounded-full" style={{ background: t.hex }} />
                    </span>
                    <span className="w-24 text-[13px] font-semibold text-ink sm:w-36 sm:text-sm">{c.nombre}</span>
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] text-body">{c.descripcion}</p>
                    <p className="mt-0.5 hidden text-[11px] text-ink-400 sm:block">
                      {c.pregunta}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className="hidden rounded-full border px-2 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider sm:inline"
                      style={{ borderColor: `${t.hex}55`, color: t.hex }}
                    >
                      ADM {c.fase}
                    </span>
                    <ArrowRight className="size-4 text-ink-400 transition group-hover:translate-x-0.5 group-hover:text-ink" />
                  </div>
                </Link>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col gap-4 rounded-xl border border-gold/40 bg-gold-50 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <Network className="mt-0.5 size-5 shrink-0 text-[#8a6415]" />
              <div>
                <p className="text-sm font-semibold text-[#6d4f10]">La capa que cierra el recorrido: trazabilidad</p>
                <p className="mt-1 max-w-2xl text-[12.5px] leading-relaxed text-[#7a5c1d]">
                  Una matriz que sigue un objetivo estratégico hasta el servidor que lo sostiene, pasando por proceso,
                  dato, aplicación y brecha.
                </p>
              </div>
            </div>
            <Link
              to="/trazabilidad"
              className="shrink-0 rounded-lg bg-ink px-4 py-2 text-[12.5px] font-semibold text-white transition hover:bg-ink-800"
            >
              Abrir la matriz
            </Link>
          </div>
        </div>
      </section>

      {/* ── Cifras del modelo ───────────────────────────────── */}
      <section className="border-t border-line bg-white">
        <div className="page-shell py-14">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {[
              { valor: `${objetivos.length}`, etiqueta: 'objetivos estratégicos', nota: 'Cada uno con indicador, línea base y meta.' },
              { valor: `${procesos.length}`, etiqueta: 'procesos', nota: '3 estratégicos, 6 principales y 5 de apoyo.' },
              { valor: `${entidades.length}`, etiqueta: 'entidades', nota: 'Con diccionario completo y relaciones explícitas.' },
              { valor: `${aplicaciones.length}`, etiqueta: 'sistemas', nota: 'Propuestos con responsabilidades delimitadas.' },
            ].map((k) => (
              <div key={k.etiqueta} className="border-l-2 border-gold/40 pl-4">
                <p className="text-3xl font-semibold tabular-nums tracking-tight text-ink">{k.valor}</p>
                <p className="mt-1 text-[12px] font-medium uppercase tracking-wider text-ink-400">{k.etiqueta}</p>
                <p className="mt-2 text-[12.5px] leading-relaxed text-body">{k.nota}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Cómo leer ───────────────────────────────────────── */}
      <section className="border-t border-line bg-mist/60">
        <div className="page-shell py-14">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="eyebrow text-ink-400">Cómo leer este portal</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-ink">
                Tres reglas que hacen el recorrido verificable
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-body">
                El portal está diseñado para una sustentación: cada afirmación se puede abrir, cada relación se puede
                rastrear y cada diagrama se explica antes de exigir interpretación.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Link to="/metodo" className="rounded-lg border border-line bg-white px-3 py-2 text-[12px] font-medium text-ink-600 transition hover:border-ink-400">
                  Marco y notaciones
                </Link>
                <Link to="/declaracion-ia" className="rounded-lg border border-line bg-white px-3 py-2 text-[12px] font-medium text-ink-600 transition hover:border-ink-400">
                  Declaración de uso de IA
                </Link>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { n: '01', t: 'Estado explícito', d: 'Cada elemento indica si es actual o propuesto. Ninguna propuesta se presenta como implementación.' },
                { n: '02', t: 'Identificadores', d: 'OE, PM, EN, AP, BR y FA permiten seguir un elemento entre módulos sin ambigüedad.' },
                { n: '03', t: 'Relaciones probadas', d: 'El validador del modelo reporta cualquier referencia huérfana entre capas.' },
              ].map((x) => (
                <div key={x.n} className="rounded-xl border border-line bg-white p-4">
                  <span className="font-mono text-[11px] font-semibold text-gold">{x.n}</span>
                  <p className="mt-2 text-sm font-semibold text-ink">{x.t}</p>
                  <p className="mt-1.5 text-[12.5px] leading-relaxed text-body">{x.d}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Prototipo ───────────────────────────────────────── */}
      <section className="border-t border-line bg-white">
        <div className="page-shell py-10">
          <div className="flex flex-col gap-5 rounded-xl border border-teal/30 bg-teal-50/60 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow text-teal-700">Demostración</p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                El prototipo de la plataforma propuesta
              </h2>
              <p className="mt-2 max-w-2xl text-[12.5px] leading-relaxed text-body">
                Radique un pedido, avance su estado, reciba inventario, asigne transporte y consulte el tablero directivo.
                Seis pantallas navegables con datos simulados y trazabilidad hacia el modelo.
              </p>
            </div>
            <Link
              to="/prototipo"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-teal px-4 py-2.5 text-[12.5px] font-semibold text-white transition hover:bg-teal-700"
            >
              Abrir el prototipo <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── Fases resumen ───────────────────────────────────── */}
      <section className="border-t border-line bg-white">
        <div className="page-shell py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow text-ink-400">Transformación</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-ink">
                Cuatro fases para pasar de la práctica manual a la operación gobernada
              </h2>
            </div>
            <Link to="/roadmap" className="text-[12.5px] font-medium text-teal hover:underline">
              Ver el roadmap completo →
            </Link>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {fases.map((f) => (
              <div key={f.id} className="rounded-xl border border-line p-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10.5px] font-semibold text-ink-400">{f.id}</span>
                  <span className="text-[10.5px] tabular-nums text-ink-400">mes {f.inicio}–{f.fin}</span>
                </div>
                <p className="mt-2 text-[13.5px] font-semibold text-ink">{f.nombre}</p>
                <p className="mt-1 text-[11.5px] italic text-body">{f.lema}</p>
                <div className="mt-3 flex flex-wrap gap-1">
                  {f.brechas.map((b) => (
                    <span key={b} className="rounded bg-mist px-1.5 py-0.5 font-mono text-[9.5px] text-ink-600">{b}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
