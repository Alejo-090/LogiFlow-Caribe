import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, Eye, Target, TrendingUp } from 'lucide-react';
import {
  PageHeader,
  Section,
  Card,
  Callout,
  ComoLeer,
  Chip,
  Leyenda,
  NextLayer,
  Estado,
} from '@/components/ui';
import { ArchimateView, LeyendaArchimate } from '@/components/diagrams/ArchimateView';
import { vistaPorId } from '@/content/archimate';
import {
  objetivos,
  capacidades,
  mision,
  vision,
  proposito,
  valores,
  propuestaValor,
  principios,
} from '@/content/strategy';
import { procesos } from '@/content/business';

function BarraMadurez({ valor, objetivo }: { valor: number; objetivo: number }) {
  return (
    <div className="flex items-center gap-1.5">
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={`h-2 w-6 rounded-sm ${n <= valor ? 'bg-ink' : n <= objetivo ? 'bg-gold/45' : 'bg-mist-300'}`}
          title={n <= valor ? 'Madurez actual' : n <= objetivo ? 'Brecha a cerrar' : 'No requerido'}
        />
      ))}
      <span className="ml-1 font-mono text-[10.5px] tabular-nums text-ink-400">
        {valor} → {objetivo}
      </span>
    </div>
  );
}

export default function Estrategia() {
  const [sel, setSel] = useState(objetivos[0].id);
  const obj = objetivos.find((o) => o.id === sel)!;
  const vista = vistaPorId('AM-01')!;

  return (
    <>
      <PageHeader
        numero="01"
        capa="Estrategia"
        capaId="estrategia"
        titulo="Hacia dónde va la organización y qué debe ser capaz de hacer"
        lead="La arquitectura no empieza en los sistemas: empieza en una decisión sobre el futuro. Esta capa define el rumbo, los objetivos medibles y las capacidades que la operación debe alcanzar para sostenerlo."
        fase="Preliminar · A"
        faseNombre="Visión de arquitectura"
        pregunta="¿Qué debe lograr LogiFlow Caribe y con qué capacidades cuenta hoy para lograrlo?"
      />

      <div className="page-shell space-y-16 py-12">
        {/* 1.1 Identidad */}
        <Section
          numero="1.1"
          titulo="Identidad: el porqué antes del cómo"
          descripcion="Misión, visión y propósito no son texto decorativo: fijan el criterio con el que se aceptan o rechazan las decisiones de arquitectura."
        >
          <div className="grid gap-4 lg:grid-cols-3">
            <Card className="p-5">
              <div className="mb-3 flex items-center gap-2">
                <Compass className="size-4 text-teal" />
                <p className="eyebrow text-ink-400">Misión</p>
              </div>
              <p className="text-[13.5px] leading-relaxed text-body">{mision}</p>
            </Card>
            <Card className="p-5">
              <div className="mb-3 flex items-center gap-2">
                <Eye className="size-4 text-teal" />
                <p className="eyebrow text-ink-400">Visión</p>
              </div>
              <p className="text-[13.5px] leading-relaxed text-body">{vision}</p>
            </Card>
            <Card className="border-ink/20 bg-ink p-5 text-white">
              <div className="mb-3 flex items-center gap-2">
                <Target className="size-4 text-gold" />
                <p className="eyebrow text-gold/80">Propósito arquitectónico</p>
              </div>
              <p className="text-[13.5px] leading-relaxed text-white/75">{proposito}</p>
            </Card>
          </div>

          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {valores.map((v) => (
              <div key={v.nombre} className="rounded-lg border border-line bg-white p-4">
                <p className="text-[13px] font-semibold text-ink">{v.nombre}</p>
                <p className="mt-1.5 text-[12px] leading-relaxed text-body">{v.descripcion}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* 1.2 Objetivos */}
        <Section
          numero="1.2"
          titulo="Cinco objetivos estratégicos, medibles y trazables"
          descripcion="Cada objetivo declara indicador, línea base, meta y los procesos sobre los que actúa. La línea base es una estimación declarada: no se presenta como dato auditado."
        >
          <div className="grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="space-y-2">
              {objetivos.map((o) => (
                <button
                  key={o.id}
                  onClick={() => setSel(o.id)}
                  className={`w-full rounded-lg border p-3.5 text-left transition ${
                    sel === o.id
                      ? 'border-estrategia bg-estrategia-soft'
                      : 'border-line bg-white hover:border-ink-400/60'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10.5px] font-bold text-estrategia">{o.id}</span>
                    {sel === o.id && <TrendingUp className="size-3 text-estrategia" />}
                  </div>
                  <p className="mt-1 text-[13px] font-medium leading-snug text-ink">{o.titulo}</p>
                </button>
              ))}
            </div>

            <Card key={obj.id} className="fade-in p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-bold text-estrategia">{obj.id}</span>
                <span className="rounded-full bg-mist px-2 py-0.5 text-[10.5px] text-ink-600">
                  Horizonte: {obj.horizonte}
                </span>
              </div>
              <h3 className="mt-2 text-lg font-semibold leading-snug text-ink">{obj.titulo}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-body">{obj.descripcion}</p>

              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-line bg-mist/40 p-3">
                  <p className="eyebrow text-ink-400">Indicador</p>
                  <p className="mt-1 text-[12px] leading-snug text-ink">{obj.indicador}</p>
                </div>
                <div className="rounded-lg border border-line bg-mist/40 p-3">
                  <p className="eyebrow text-ink-400">Línea base</p>
                  <p className="mt-1 text-[12px] leading-snug text-ink">{obj.lineaBase}</p>
                </div>
                <div className="rounded-lg border border-teal/30 bg-teal-50 p-3">
                  <p className="eyebrow text-teal-700">Meta</p>
                  <p className="mt-1 text-[12px] font-medium leading-snug text-teal-700">{obj.meta}</p>
                </div>
              </div>

              <div className="mt-4 space-y-2">
                <div>
                  <p className="eyebrow mb-1.5 text-ink-400">Procesos que actúan sobre el objetivo</p>
                  <div className="flex flex-wrap gap-1.5">
                    {procesos
                      .filter((p) => obj.procesos.includes(p.id))
                      .map((p) => (
                        <Chip key={p.id} to="/negocio">
                          {p.id}
                          <span className="ml-1 font-sans text-[10.5px] font-normal text-body">{p.nombre}</span>
                        </Chip>
                      ))}
                  </div>
                </div>
                <div>
                  <p className="eyebrow mb-1.5 text-ink-400">Capacidades requeridas</p>
                  <div className="flex flex-wrap gap-1.5">
                    {obj.capacidades.map((c) => {
                      const cap = capacidades.find((x) => x.id === c);
                      return (
                        <Chip key={c} tone="gold">
                          {c} · {cap?.nombre}
                        </Chip>
                      );
                    })}
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </Section>

        {/* 1.3 Propuesta de valor */}
        <Section
          numero="1.3"
          titulo="Propuesta de valor: qué se ofrece y con qué se sostiene"
          descripcion="Los nueve bloques explican por qué una PYME elegiría a LogiFlow en lugar de contratar cada eslabón por separado."
        >
          <div className="grid gap-3 lg:grid-cols-5">
            {['CV-08', 'CV-07', 'CV-06', 'CV-02', 'CV-04', 'CV-03', 'CV-01', 'CV-05'].map((id) => {
              const b = propuestaValor.find((x) => x.id === id)!;
              const destacado = id === 'CV-02';
              const span =
                id === 'CV-08'
                  ? 'lg:row-span-2'
                  : id === 'CV-02'
                    ? 'lg:col-span-1 lg:row-span-2'
                    : id === 'CV-01'
                      ? 'lg:row-span-2'
                      : '';
              return (
                <div
                  key={id}
                  className={`rounded-xl border p-4 ${span} ${
                    destacado ? 'border-gold bg-gold-50' : 'border-line bg-white'
                  }`}
                >
                  <p className={`eyebrow ${destacado ? 'text-[#8a6415]' : 'text-ink-400'}`}>{b.titulo}</p>
                  <ul className="mt-2 space-y-1.5">
                    {b.items.map((i) => (
                      <li key={i} className="flex gap-1.5 text-[12px] leading-snug text-body">
                        <span className={`mt-1.5 inline-block size-1 shrink-0 rounded-full ${destacado ? 'bg-gold' : 'bg-teal/60'}`} />
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {['CV-09', 'CV-05'].map((id) => {
              const b = propuestaValor.find((x) => x.id === id)!;
              return (
                <div key={id} className="rounded-xl border border-line bg-white p-4">
                  <p className="eyebrow text-ink-400">{b.titulo}</p>
                  <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                    {b.items.map((i) => (
                      <li key={i} className="flex gap-1.5 text-[12px] leading-snug text-body">
                        <span className="mt-1.5 inline-block size-1 shrink-0 rounded-full bg-teal/60" />
                        {i}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Section>

        {/* 1.4 Capacidades */}
        <Section
          numero="1.4"
          titulo="Ocho capacidades y su distancia con el objetivo"
          descripcion="La madurez se valora de 1 a 5 con un criterio simple: 1 es práctica informal; 5 es práctica medida, documentada y automatizada. La valoración es una estimación del equipo, no una certificación."
        >
          <Card className="overflow-hidden">
            <div className="hidden grid-cols-[2.2fr_1fr_1.4fr] gap-4 border-b border-line bg-mist/60 px-5 py-2.5 text-[10.5px] font-semibold uppercase tracking-wider text-ink-400 sm:grid">
              <span>Capacidad</span>
              <span>Madurez actual → objetivo</span>
              <span>Procesos que la ejercen</span>
            </div>
            {capacidades.map((c) => (
              <div
                key={c.id}
                className="grid gap-3 border-b border-line/70 px-5 py-4 last:border-0 sm:grid-cols-[2.2fr_1fr_1.4fr] sm:items-center sm:gap-4"
              >
                <div>
                  <p className="text-[13px] font-semibold text-ink">
                    <span className="mr-1.5 font-mono text-[10.5px] font-bold text-estrategia">{c.id}</span>
                    {c.nombre}
                  </p>
                  <p className="mt-0.5 text-[11.5px] leading-relaxed text-body">{c.descripcion}</p>
                </div>
                <BarraMadurez valor={c.madurezActual} objetivo={c.madurezObjetivo} />
                <div className="flex flex-wrap gap-1">
                  {c.procesos.map((p) => (
                    <Chip key={p} to="/negocio">{p}</Chip>
                  ))}
                </div>
              </div>
            ))}
          </Card>
          <Leyenda
            items={[
              { color: '#102b46', label: 'Madurez actual', tipo: 'caja' },
              { color: '#EAAE42', label: 'Brecha a cerrar', tipo: 'caja' },
              { color: '#dce5ee', label: 'No requerido en el horizonte', tipo: 'caja' },
            ]}
          />
          <Callout tone="idea" titulo="Por qué importa la madurez">
            Las capacidades con mayor distancia —trazabilidad, gestión de información e integración tecnológica— son
            precisamente las que sostienen el objetivo OE-03. Eso explica por qué el roadmap prioriza datos y eventos
            antes que el portal del cliente.
          </Callout>
        </Section>

        {/* 1.5 Principios */}
        <Section
          numero="1.5"
          titulo="Principios de arquitectura"
          descripcion="Son las reglas que permiten decidir sin volver a discutir lo mismo en cada proyecto. Se aplican a todas las capas siguientes."
        >
          <div className="grid gap-3 md:grid-cols-2">
            {principios.map((p) => (
              <Card key={p.id} className="p-4">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-ink px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-white">{p.id}</span>
                  <p className="text-[13.5px] font-semibold text-ink">{p.nombre}</p>
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-body">{p.justificacion}</p>
              </Card>
            ))}
          </div>
        </Section>

        {/* 1.6 ArchiMate */}
        <Section
          id="am-01"
          numero="1.6"
          titulo="Vista ArchiMate: de los interesados a los requisitos"
          descripcion={`${vista.id} · ${vista.nombre}. ${vista.preguntas}`}
        >
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-estrategia/40 bg-estrategia-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-estrategia">
              ArchiMate 3.2 · Motivación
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

        {/* 1.7 Relaciones */}
        <Section numero="1.7" titulo="Qué hereda la siguiente capa" descripcion="Los objetivos y capacidades se convierten en procesos y responsabilidades en la capa de Negocio.">
          <div className="grid gap-4 sm:grid-cols-3">
            {[
              { t: 'Negocio', d: '14 procesos y 8 actores que ejecutan los objetivos.', to: '/negocio', c: '5 objetivos → 14 procesos' },
              { t: 'Información', d: 'Las capacidades de trazabilidad e información exigen 15 entidades.', to: '/informacion', c: '2 capacidades críticas → 15 entidades' },
              { t: 'Transformación', d: 'Las capacidades con menor madurez originan las brechas prioritarias.', to: '/transformacion', c: '8 brechas → 4 fases' },
            ].map((x) => (
              <Link key={x.t} to={x.to} className="group rounded-xl border border-line bg-white p-4 transition hover:border-ink-400/60">
                <div className="flex items-center justify-between">
                  <p className="text-[13.5px] font-semibold text-ink">{x.t}</p>
                  <ArrowRight className="size-4 text-ink-400 transition group-hover:translate-x-0.5" />
                </div>
                <p className="mt-1.5 text-[12px] leading-relaxed text-body">{x.d}</p>
                <p className="mt-3 font-mono text-[10.5px] text-teal">{x.c}</p>
              </Link>
            ))}
          </div>
          <div className="mt-6">
            <NextLayer to="/negocio" capa="Negocio" titulo="Procesos, actores y comportamiento BPMN" />
          </div>
        </Section>
      </div>
    </>
  );
}
