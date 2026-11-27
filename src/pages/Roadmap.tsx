import { useState } from 'react';
import { ArrowRight, CalendarClock, CheckCircle2, Flag, Target, TriangleAlert } from 'lucide-react';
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
import { Gantt } from '@/components/diagrams/overview';
import { fases, horizonteMeses } from '@/content/roadmap';
import { actores } from '@/content/business';

const colorFase: Record<string, string> = {
  'FA-01': '#b8831f',
  'FA-02': '#087e8b',
  'FA-03': '#5560ad',
  'FA-04': '#a85b2b',
};

const nombreActor = (id: string) => actores.find((a) => a.id === id)?.nombre ?? id;

export default function Roadmap() {
  const [sel, setSel] = useState('FA-01');
  const f = fases.find((x) => x.id === sel)!;

  return (
    <>
      <PageHeader
        numero="07"
        capa="Roadmap"
        titulo="El orden del cambio: cuatro fases, dieciocho meses, hitos verificables"
        capaId="roadmap"
        lead="El roadmap no es una lista de deseos. Cada fase declara objetivo, actividades con responsable y entregable, hitos medibles, criterios de éxito y el riesgo principal que puede hacerla fracasar."
        fase="F · G"
        faseNombre="Plan de migración y gobierno"
        pregunta="¿En qué orden, con qué responsables y en cuánto tiempo?"
      />

      <div className="page-shell space-y-16 py-12">
        {/* 7.1 Gantt */}
        <Section
          numero="7.1"
          titulo="Cronograma general"
          descripcion={`${horizonteMeses} meses de horizonte. Las barras son actividades; los rombos, hitos verificables. La fase 1 no produce software: produce gobierno y condiciones.`}
        >
          <Card className="p-3 sm:p-4">
            <div className="diagram-scroll">
              <div className="min-w-[980px]">
                <Gantt />
              </div>
            </div>
          </Card>
          <ComoLeer>
            Cada fila gris clara agrupa una fase. Las barras de color son actividades con duración declarada; el número
            dentro de la barra indica los meses. Los rombos marcan hitos: no son entregables parciales, son verificaciones
            que deben cumplirse para avanzar. Observa que las actividades se solapan dentro de una fase —eso es realista—
            pero las fases no se solapan entre sí.
          </ComoLeer>
        </Section>

        {/* 7.2 Fases */}
        <Section
          numero="7.2"
          titulo="Detalle de cada fase"
          descripcion="Selecciona una fase para ver sus actividades, responsables, entregables, hitos y criterios de éxito."
        >
          <div className="mb-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {fases.map((x) => (
              <button
                key={x.id}
                onClick={() => setSel(x.id)}
                className={`rounded-lg border p-3 text-left transition ${
                  sel === x.id ? 'bg-white shadow-sm' : 'border-line bg-white/60 hover:bg-white'
                }`}
                style={{ borderColor: sel === x.id ? colorFase[x.id] : undefined }}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] font-bold" style={{ color: colorFase[x.id] }}>
                    {x.id}
                  </span>
                  <span className="font-mono text-[10px] text-ink-400">M{x.inicio}–M{x.fin}</span>
                </div>
                <p className="mt-1 text-[12.5px] font-semibold leading-snug text-ink">{x.nombre}</p>
                <p className="mt-0.5 text-[10.5px] italic text-body">{x.lema}</p>
              </button>
            ))}
          </div>

          <Card className="fade-in overflow-hidden">
            <div className="border-b border-line p-5" style={{ borderTop: `3px solid ${colorFase[f.id]}` }}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-[11px] font-bold" style={{ color: colorFase[f.id] }}>
                    {f.id}
                  </span>
                  <h3 className="mt-1 text-xl font-semibold text-ink">{f.nombre}</h3>
                  <p className="mt-1 text-[12.5px] italic text-body">{f.lema}</p>
                </div>
                <div className="flex flex-wrap gap-1">
                  {f.brechas.map((b) => (
                    <Chip key={b} to="/transformacion">{b}</Chip>
                  ))}
                </div>
              </div>
              <p className="mt-3 max-w-3xl text-[13px] leading-relaxed text-body">{f.objetivo}</p>
              {f.aplicaciones.length > 0 && (
                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="text-[10.5px] font-semibold uppercase tracking-wider text-ink-400">Sistemas:</span>
                  {f.aplicaciones.map((a) => (
                    <Chip key={a} to="/aplicaciones">{a}</Chip>
                  ))}
                </div>
              )}
            </div>

            <div className="p-5">
              <p className="eyebrow mb-2 flex items-center gap-1.5 text-ink-400">
                <CalendarClock className="size-3.5" /> Actividades y entregables
              </p>
              <Tabla className="border-0">
                <thead>
                  <tr>
                    <Th>Actividad</Th>
                    <Th>Responsable</Th>
                    <Th className="text-center">Inicio</Th>
                    <Th className="text-center">Duración</Th>
                    <Th>Entregable</Th>
                  </tr>
                </thead>
                <tbody>
                  {f.actividades.map((a) => (
                    <tr key={a.nombre}>
                      <Td className="text-[11.5px]">{a.nombre}</Td>
                      <Td className="whitespace-nowrap text-[11px]">{nombreActor(a.responsable)}</Td>
                      <Td className="text-center font-mono text-[10.5px]">M{a.inicio}</Td>
                      <Td className="text-center font-mono text-[10.5px]">{a.duracion} m</Td>
                      <Td className="text-[11px] text-ink-600">{a.entregable}</Td>
                    </tr>
                  ))}
                </tbody>
              </Tabla>

              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div>
                  <p className="eyebrow mb-2 flex items-center gap-1.5 text-ink-400">
                    <Flag className="size-3.5" /> Hitos
                  </p>
                  <div className="space-y-2">
                    {f.hitos.map((h) => (
                      <div key={h.nombre} className="flex items-start gap-2 text-[12px]">
                        <span
                          className="mt-0.5 inline-grid size-5 shrink-0 place-items-center rounded-full text-[8.5px] font-bold text-white"
                          style={{ background: colorFase[f.id] }}
                        >
                          M{h.mes}
                        </span>
                        <span className="text-body">{h.nombre}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="eyebrow mb-2 flex items-center gap-1.5 text-ink-400">
                    <CheckCircle2 className="size-3.5" /> Criterios de éxito
                  </p>
                  <ul className="space-y-1.5">
                    {f.criteriosExito.map((c) => (
                      <li key={c} className="flex gap-1.5 text-[12px] leading-snug text-body">
                        <span className="mt-1.5 size-1 shrink-0 rounded-full bg-teal" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-4 rounded-lg border border-critical/20 bg-[#fbf0ef] p-3">
                <p className="flex items-center gap-1.5 text-[11.5px] font-semibold text-critical">
                  <TriangleAlert className="size-3.5" /> Riesgo principal de la fase
                </p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-body">{f.riesgoPrincipal}</p>
              </div>
            </div>
          </Card>
        </Section>

        {/* 7.3 Dependencias */}
        <Section
          numero="7.3"
          titulo="Dependencias: por qué este orden y no otro"
          descripcion="Cada fase habilita la siguiente. Si se invierte el orden, el resultado se degrada aunque cada actividad esté bien ejecutada."
        >
          <Tabla>
            <thead>
              <tr>
                <Th>Fase</Th>
                <Th>Depende de</Th>
                <Th>Qué se pierde si se adelanta</Th>
              </tr>
            </thead>
            <tbody>
              {[
                { f: 'FA-01', d: 'Nada. Es habilitante.', p: 'Si no existe, las decisiones tecnológicas se toman por urgencia y sin criterios comunes.' },
                { f: 'FA-02', d: 'FA-01: procesos documentados, diccionario y política de datos.', p: 'Sin modelo de datos acordado, los sistemas reproducen las definiciones contradictorias que ya existen.' },
                { f: 'FA-03', d: 'FA-02: pedido e inventario con registro confiable.', p: 'Se publicaría al cliente información que aún no es correcta, con daño directo a la confianza.' },
                { f: 'FA-04', d: 'FA-02 y FA-03: operación y eventos disponibles.', p: 'La facturación y los indicadores se alimentarían de datos incompletos; el margen sería una estimación disfrazada de cálculo.' },
              ].map((x) => (
                <tr key={x.f}>
                  <Td className="whitespace-nowrap font-mono text-[10.5px] font-semibold" style={{ color: colorFase[x.f] }}>
                    {x.f}
                  </Td>
                  <Td className="text-[11.5px] font-medium text-ink">{x.d}</Td>
                  <Td className="text-[11.5px]">{x.p}</Td>
                </tr>
              ))}
            </tbody>
          </Tabla>

          <div className="mt-4 grid gap-3 md:grid-cols-3">
            <Card className="p-4">
              <Target className="size-4 text-gold" />
              <p className="mt-2 text-[12.5px] font-semibold text-ink">Gobierno de la implementación</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-body">
                El comité de arquitectura revisa hitos al cierre de cada fase y aprueba el paso a la siguiente. No se
                avanza por calendario: se avanza por criterio cumplido.
              </p>
            </Card>
            <Card className="p-4">
              <Target className="size-4 text-teal" />
              <p className="mt-2 text-[12.5px] font-semibold text-ink">Medición del avance</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-body">
                Cada fase tiene criterios verificables. «OMS en producción» no es un criterio: «80 % de los pedidos
                creados en el OMS» sí lo es.
              </p>
            </Card>
            <Card className="p-4">
              <Target className="size-4 text-transformacion" />
              <p className="mt-2 text-[12.5px] font-semibold text-ink">Gestión del cambio</p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-body">
                La adopción se trata como riesgo de arquitectura, no como comunicación interna. Capacitación por rol y
                acompañamiento en la operación diaria están en el plan.
              </p>
            </Card>
          </div>

          <Callout tone="alerta" titulo="Lo que este roadmap no promete">
            No promete que la operación esté transformada en dieciocho meses. Promete que al mes 18 existirán las
            condiciones —gobierno, dato confiable, trazabilidad y facturación integrada— para sostener la transformación.
            La adopción efectiva depende de la organización, no sólo del plan.
          </Callout>
        </Section>

        <Section numero="7.4" titulo="Qué hereda la siguiente capa" descripcion="El roadmap describe el cambio; la trazabilidad demuestra que cada fase responde a un objetivo y a una brecha concreta.">
          <NextLayer to="/trazabilidad" capa="Trazabilidad" titulo="La cadena completa, del objetivo al servidor" />
          <div className="mt-4 flex flex-wrap gap-2">
            {fases.map((x) => (
              <span key={x.id} className="flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-[11.5px] text-body">
                <ArrowRight className="size-3.5" style={{ color: colorFase[x.id] }} />
                {x.id} → {x.hitos.length} hitos
              </span>
            ))}
          </div>
        </Section>
      </div>
    </>
  );
}
