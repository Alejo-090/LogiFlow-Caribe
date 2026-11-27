import { useState } from 'react';
import { ArrowRight, Boxes, Database, MonitorSmartphone, UserRound } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader, Section, Card, Chip, ComoLeer, Callout, Leyenda, NextLayer, Tabla, Th, Td } from '@/components/ui';
import { BpmnSolicitud, BpmnOperativo, BpmnNovedades } from '@/components/diagrams/bpmn-flows';
import { ArchimateView, LeyendaArchimate } from '@/components/diagrams/ArchimateView';
import { vistaPorId } from '@/content/archimate';
import { actores, procesos, raci, cadenaValor, apoyoCadena, type Proceso } from '@/content/business';
import { objetivos } from '@/content/strategy';
import { entidades } from '@/content/data-model';
import { aplicaciones } from '@/content/applications';

const grupos = [
  { tipo: 'estrategico' as const, titulo: 'Estratégicos', desc: 'Definen el rumbo, las alianzas y el gobierno de la arquitectura.', color: '#b8831f', fondo: '#fbf1dd' },
  { tipo: 'principal' as const, titulo: 'Principales', desc: 'Ejecutan el servicio y sostienen directamente la propuesta de valor.', color: '#087e8b', fondo: '#e3f2f3' },
  { tipo: 'apoyo' as const, titulo: 'De apoyo', desc: 'Proveen condiciones, recursos y control para que los principales funcionen.', color: '#5560ad', fondo: '#ebecf8' },
];

function nombreActor(id: string) {
  return actores.find((a) => a.id === id)?.nombre ?? id;
}

function FichaProceso({ p }: { p: Proceso }) {
  return (
    <Card className="fade-in p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <span className="font-mono text-[10.5px] font-bold text-negocio">{p.id}</span>
          <h3 className="mt-1 text-lg font-semibold leading-snug text-ink">{p.nombre}</h3>
        </div>
        <span className="rounded-full bg-mist px-2 py-0.5 text-[10.5px] text-ink-600">Dueño: {nombreActor(p.dueno)}</span>
      </div>
      <p className="mt-2 text-[13px] leading-relaxed text-body">{p.proposito}</p>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <p className="eyebrow mb-1.5 text-ink-400">Entradas</p>
          <ul className="space-y-1">
            {p.entradas.map((e) => (
              <li key={e} className="flex gap-1.5 text-[12px] leading-snug text-body">
                <span className="mt-1.5 size-1 shrink-0 rounded-full bg-ink-400" />
                {e}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow mb-1.5 text-ink-400">Salidas</p>
          <ul className="space-y-1">
            {p.salidas.map((e) => (
              <li key={e} className="flex gap-1.5 text-[12px] leading-snug text-body">
                <span className="mt-1.5 size-1 shrink-0 rounded-full bg-teal" />
                {e}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-4 space-y-2.5">
        <div>
          <p className="eyebrow mb-1.5 flex items-center gap-1 text-ink-400">
            <Database className="size-3" /> Entidades que usa
          </p>
          <div className="flex flex-wrap gap-1.5">
            {p.datos.map((d) => (
              <Chip key={d.entidad} to="/informacion">
                {d.entidad}
                <span className="ml-1 font-sans text-[10px] font-semibold text-teal">{d.uso}</span>
                <span className="ml-1 font-sans text-[10px] font-normal text-body">
                  {entidades.find((e) => e.id === d.entidad)?.nombre}
                </span>
              </Chip>
            ))}
          </div>
        </div>
        <div>
          <p className="eyebrow mb-1.5 flex items-center gap-1 text-ink-400">
            <MonitorSmartphone className="size-3" /> Aplicaciones de soporte
          </p>
          <div className="flex flex-wrap gap-1.5">
            {p.aplicaciones.length ? (
              p.aplicaciones.map((a) => (
                <Chip key={a} to="/aplicaciones">
                  {a} · {aplicaciones.find((x) => x.id === a)?.sigla}
                </Chip>
              ))
            ) : (
              <span className="text-[12px] italic text-ink-400">Sin sistema dedicado: se ejecuta con herramientas ofimáticas.</span>
            )}
          </div>
        </div>
        <div>
          <p className="eyebrow mb-1.5 flex items-center gap-1 text-ink-400">
            <Boxes className="size-3" /> Objetivos que atiende
          </p>
          <div className="flex flex-wrap gap-1.5">
            {p.objetivoIds.map((o) => (
              <Chip key={o} to="/estrategia" tone="gold">
                {o} · {objetivos.find((x) => x.id === o)?.titulo.slice(0, 42)}…
              </Chip>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 rounded-lg border border-line bg-mist/40 p-3">
        <p className="eyebrow mb-1.5 text-ink-400">Indicadores</p>
        <div className="grid gap-1.5 sm:grid-cols-2">
          {p.indicadores.map((i) => (
            <div key={i.nombre} className="text-[12px] leading-snug">
              <span className="text-body">{i.nombre}: </span>
              <span className="font-medium text-ink">{i.meta}</span>
            </div>
          ))}
        </div>
      </div>
      {p.nota && <p className="mt-3 border-l-2 border-gold pl-3 text-[11.5px] italic leading-relaxed text-body">{p.nota}</p>}
    </Card>
  );
}

export default function Negocio() {
  const [sel, setSel] = useState('PM-06');
  const p = procesos.find((x) => x.id === sel)!;
  const vista = vistaPorId('AM-02')!;

  return (
    <>
      <PageHeader
        numero="02"
        capa="Negocio"
        capaId="negocio"
        titulo="Cómo opera la organización para cumplir lo que promete"
        lead="La estrategia se ejecuta en procesos. Aquí se descomponen la cadena de valor y las responsabilidades, y se modela el comportamiento real —incluidas las excepciones— con BPMN."
        fase="B"
        faseNombre="Arquitectura de negocio"
        pregunta="¿Quién hace qué, en qué orden y con qué reglas, para entregar el servicio?"
        acciones={
          <Link to="/informacion" className="rounded-lg border border-line bg-white px-3 py-2 text-[12px] font-medium text-ink-600 hover:border-ink-400">
            Ver los datos que produce →
          </Link>
        }
      />

      <div className="page-shell space-y-16 py-12">
        {/* 2.1 Cadena de valor */}
        <Section
          numero="2.1"
          titulo="Cadena de valor"
          descripcion="Seis actividades primarias que transforman una solicitud en una entrega confirmada, atravesadas por ocho procesos de apoyo y estrategia."
        >
          <Card className="p-4 sm:p-5">
            <div className="grid gap-2 md:grid-cols-6">
              {cadenaValor.map((c, i) => (
                <div key={c.id} className="relative rounded-lg border border-negocio/25 bg-negocio-soft/60 p-3">
                  <span className="font-mono text-[9.5px] font-bold text-negocio">{String(i + 1).padStart(2, '0')}</span>
                  <p className="mt-1 text-[12.5px] font-semibold leading-snug text-ink">{c.nombre}</p>
                  <p className="mt-1 text-[11px] leading-snug text-body">{c.descripcion}</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {c.procesos.map((x) => (
                      <button
                        key={x}
                        onClick={() => setSel(x)}
                        className="rounded bg-white px-1.5 py-0.5 font-mono text-[9.5px] text-negocio transition hover:bg-negocio hover:text-white"
                      >
                        {x}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 rounded-lg border border-dashed border-line bg-mist/50 p-3">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="eyebrow text-ink-400">Actividades de apoyo y estrategia</span>
                {apoyoCadena.map((id) => (
                  <button
                    key={id}
                    onClick={() => setSel(id)}
                    className="rounded border border-line bg-white px-1.5 py-0.5 font-mono text-[9.5px] text-ink-600 transition hover:border-ink-400"
                  >
                    {id}
                  </button>
                ))}
              </div>
            </div>
          </Card>
        </Section>

        {/* 2.2 + 2.3 Mapa y ficha */}
        <Section
          id="procesos"
          numero="2.2"
          titulo="Mapa de procesos y ficha de detalle"
          descripcion="Catorce procesos en tres niveles. Selecciona cualquiera para ver su propósito, dueño, entradas, salidas, datos, sistemas e indicadores."
        >
          <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="space-y-4">
              {grupos.map((g) => {
                const lista = procesos.filter((x) => x.tipo === g.tipo);
                return (
                  <div key={g.tipo} className="rounded-xl border border-line bg-white p-4">
                    <div className="flex items-center justify-between">
                      <p className="text-[12.5px] font-semibold" style={{ color: g.color }}>
                        {g.titulo}
                      </p>
                      <span className="font-mono text-[10px] text-ink-400">{lista.length}</span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-body">{g.desc}</p>
                    <div className="mt-3 space-y-1">
                      {lista.map((x) => (
                        <button
                          key={x.id}
                          onClick={() => setSel(x.id)}
                          className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left transition ${
                            sel === x.id ? 'bg-mist' : 'hover:bg-mist/60'
                          }`}
                        >
                          <span className="w-12 shrink-0 font-mono text-[10px] font-semibold" style={{ color: g.color }}>
                            {x.id}
                          </span>
                          <span className={`text-[12px] leading-snug ${sel === x.id ? 'font-semibold text-ink' : 'text-body'}`}>
                            {x.nombre}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="lg:sticky lg:top-32 lg:self-start">
              <FichaProceso p={p} />
            </div>
          </div>
        </Section>

        {/* 2.4 BPMN 01 */}
        <Section
          numero="2.3"
          titulo="BPMN-01 · Atención y validación de la solicitud"
          descripcion="El proceso empieza antes de que exista un pedido: hay que decidir si la solicitud es viable. Aquí se ve con claridad la frontera entre el cliente y la operación."
        >
          <Card className="p-3 sm:p-4">
            <div className="diagram-scroll">
              <div className="min-w-[900px]">
                <BpmnSolicitud />
              </div>
            </div>
          </Card>
          <Leyenda
            items={[
              { color: '#102b46', label: 'Flujo de secuencia', tipo: 'linea' },
              { color: '#2f6f9f', label: 'Flujo de mensaje (entre participantes)', tipo: 'linea' },
              { color: '#087e8b', label: 'Tarea de usuario', tipo: 'caja' },
              { color: '#5560ad', label: 'Tarea de servicio (automática)', tipo: 'caja' },
            ]}
          />
          <ComoLeer>
            Los dos rectángulos grandes son <strong>pools</strong>: el cliente y LogiFlow son organizaciones distintas y
            no comparten flujo de secuencia. Las líneas discontinuas son <strong>flujos de mensaje</strong>. La compuerta
            «¿Información completa?» es excluyente: solo uno de los dos caminos continúa. Si la información falta, la
            solicitud se devuelve y no se crea un pedido parcial.
          </ComoLeer>
        </Section>

        {/* 2.5 BPMN 02 */}
        <Section
          numero="2.4"
          titulo="BPMN-02 · Ciclo operativo de extremo a extremo"
          descripcion="Los nueve pasos del flujo operativo, distribuidos en cuatro carriles. Es el diagrama que demuestra dónde se pierde o se gana trazabilidad."
        >
          <Card className="p-3 sm:p-4">
            <div className="diagram-scroll">
              <div className="min-w-[980px]">
                <BpmnOperativo />
              </div>
            </div>
          </Card>
          <ComoLeer>
            Se lee de izquierda a derecha. El carril superior coordina; el segundo ejecuta la operación física en el HUB;
            el tercero transporta; el cuarto registra. Observa que el flujo <strong>baja y sube entre carriles</strong>:
            eso representa traspasos de responsabilidad, y cada traspaso es un punto donde la información puede perderse.
            Por eso cada cruce relevante termina en una tarea de servicio que registra el evento.
          </ComoLeer>
          <Callout tone="alerta" titulo="Dónde está el riesgo del proceso">
            Entre «Recolectar mercancía» y «Recibir y ubicar en HUB» hay un traspaso físico y documental entre dos
            empresas distintas. Si el acta de recolección no coincide con lo recibido, la diferencia se descubre días
            después. El diseño lo controla con verificación en la recepción y registro de novedad en el momento.
          </Callout>
        </Section>

        {/* 2.6 BPMN 03 */}
        <Section
          numero="2.5"
          titulo="BPMN-03 · Gestión de novedades y devoluciones"
          descripcion="El camino que casi nunca se modela y que define la calidad del servicio: qué ocurre cuando algo sale mal."
        >
          <Card className="p-3 sm:p-4">
            <div className="diagram-scroll">
              <div className="min-w-[940px]">
                <BpmnNovedades />
              </div>
            </div>
          </Card>
          <ComoLeer>
            Dos compuertas excluyentes encadenadas. La primera separa las novedades que afectan la mercancía de las que
            solo afectan el tiempo. La segunda decide entre reponer o devolver. Los tres eventos de fin son distintos a
            propósito: una entrega reprogramada, una novedad resuelta y una devolución cerrada no son el mismo resultado y
            no deben reportarse igual.
          </ComoLeer>
        </Section>

        {/* 2.7 Actores + RACI */}
        <Section
          numero="2.6"
          titulo="Actores y matriz RACI"
          descripcion="Ocho actores, cinco internos y tres externos. La matriz elimina la ambigüedad de «todos hacemos de todo»."
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {actores.map((a) => (
              <div key={a.id} className="rounded-xl border border-line bg-white p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold text-negocio">{a.id}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider ${
                      a.tipo === 'interno' ? 'bg-teal-50 text-teal-700' : 'bg-mist-200 text-ink-600'
                    }`}
                  >
                    {a.tipo}
                  </span>
                </div>
                <p className="mt-1.5 flex items-start gap-1.5 text-[13px] font-semibold leading-snug text-ink">
                  <UserRound className="mt-0.5 size-3.5 shrink-0 text-ink-400" />
                  {a.nombre}
                </p>
                <p className="mt-1 text-[11.5px] leading-snug text-body">{a.rol}</p>
                <ul className="mt-2 space-y-1">
                  {a.responsabilidades.slice(0, 3).map((r) => (
                    <li key={r} className="flex gap-1.5 text-[11px] leading-snug text-body">
                      <span className="mt-1.5 size-1 shrink-0 rounded-full bg-gold" />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <p className="eyebrow mb-2 text-ink-400">Matriz RACI · procesos × actores</p>
            <Tabla>
              <thead>
                <tr>
                  <Th className="sticky left-0 z-10 bg-mist">Proceso</Th>
                  {actores.map((a) => (
                    <Th key={a.id} className="text-center">
                      <span className="block text-[9px]">{a.id}</span>
                      <span className="block max-w-[70px] truncate text-[9.5px] font-medium normal-case tracking-normal text-ink-600">
                        {a.nombre}
                      </span>
                    </Th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {procesos.map((pr) => (
                  <tr key={pr.id}>
                    <Td className="sticky left-0 z-10 bg-white">
                      <span className="font-mono text-[10px] text-ink-400">{pr.id}</span>{' '}
                      <span className="text-[11.5px] text-ink">{pr.nombre}</span>
                    </Td>
                    {actores.map((a) => {
                      const v = raci[pr.id]?.[a.id] ?? '';
                      const color =
                        v === 'R' ? 'bg-ink text-white' : v === 'A' ? 'bg-gold text-ink' : v === 'C' ? 'bg-teal-50 text-teal-700' : v === 'I' ? 'bg-mist text-ink-400' : 'text-transparent';
                      return (
                        <Td key={a.id} className="text-center">
                          <span className={`inline-grid size-5 place-items-center rounded text-[10px] font-bold ${color}`}>
                            {v || '·'}
                          </span>
                        </Td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </Tabla>
          </div>
          <Leyenda
            items={[
              { color: '#102b46', label: 'R · ejecuta', tipo: 'caja' },
              { color: '#EAAE42', label: 'A · responde', tipo: 'caja' },
              { color: '#087e8b', label: 'C · consultado', tipo: 'caja' },
              { color: '#f0f4f8', label: 'I · informado', tipo: 'caja' },
            ]}
          />
          <Callout tone="idea" titulo="Qué revela la matriz">
            Los procesos principales tienen un solo responsable de ejecución y un responsable de resultado distinto.
            El caso más delicado es PM-06: el analista responde, pero quien ejecuta la entrega es el conductor. Esa
            separación es exactamente la brecha que cubre la trazabilidad automática.
          </Callout>
        </Section>

        {/* 2.8 ArchiMate */}
        <Section
          id="am-02"
          numero="2.7"
          titulo="Vista ArchiMate: actores, procesos y servicio"
          descripcion={`${vista.id} · ${vista.nombre}. ${vista.preguntas}`}
        >
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-negocio/40 bg-negocio-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-negocio">
              ArchiMate 3.2 · Negocio
            </span>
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

        <Section numero="2.8" titulo="Qué hereda la siguiente capa" descripcion="Cada proceso consume y produce información. Esa información se convierte en el modelo de datos.">
          <NextLayer to="/informacion" capa="Información" titulo="Entidades, MER y diccionario de datos" />
          <div className="mt-4 flex flex-wrap gap-2">
            {procesos.slice(0, 4).map((x) => (
              <Link key={x.id} to="/informacion" className="rounded-lg border border-line bg-white px-3 py-2 text-[12px] text-body transition hover:border-ink-400">
                {x.id} → {x.datos.map((d) => d.entidad).join(', ')}
                <ArrowRight className="ml-1 inline size-3" />
              </Link>
            ))}
          </div>
        </Section>
      </div>
    </>
  );
}
