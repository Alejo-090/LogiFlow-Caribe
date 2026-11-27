import { useState } from 'react';
import { Database, KeyRound, Link2, Table2 } from 'lucide-react';
import { PageHeader, Section, Card, Chip, ComoLeer, Callout, NextLayer, Tabla, Th, Td } from '@/components/ui';
import { Mer, LeyendaMer } from '@/components/diagrams/Mer';
import { entidades, procesosDeEntidad, flujosInformacion, matrizCrud } from '@/content/data-model';

const dominios = [
  { id: 'comercial', nombre: 'Comercial', color: '#2f6f9f' },
  { id: 'operativo', nombre: 'Operativo', color: '#087e8b' },
  { id: 'almacenamiento', nombre: 'Almacenamiento', color: '#5560ad' },
  { id: 'transporte', nombre: 'Transporte', color: '#a85b2b' },
  { id: 'seguimiento', nombre: 'Seguimiento', color: '#b8831f' },
  { id: 'financiero', nombre: 'Financiero', color: '#102b46' },
  { id: 'seguridad', nombre: 'Seguridad', color: '#5c7896' },
] as const;

const colorUso: Record<string, string> = {
  C: 'bg-teal-100 text-teal-700',
  R: 'bg-mist-200 text-ink-600',
  U: 'bg-gold-100 text-[#7a5410]',
  D: 'bg-[#f3dcd8] text-[#8f3a31]',
};

export default function Informacion() {
  const [sel, setSel] = useState('EN-03');
  const ent = entidades.find((e) => e.id === sel)!;
  const usadaEn = procesosDeEntidad(sel);

  return (
    <>
      <PageHeader
        numero="03"
        capa="Información"
        capaId="informacion"
        titulo="Qué información sostiene la operación y cómo se relaciona"
        lead="Un pedido, un inventario y una entrega son objetos distintos con reglas distintas. Esta capa define quince entidades, sus atributos y sus relaciones, para que cada área hable del mismo dato con el mismo significado."
        fase="C"
        faseNombre="Arquitectura de datos"
        pregunta="¿Qué datos existen, quién los crea y cómo se relacionan?"
      />

      <div className="page-shell space-y-16 py-12">
        {/* 3.1 Panorama */}
        <Section
          numero="3.1"
          titulo="Panorama del dominio de datos"
          descripcion="Quince entidades agrupadas por dominio. La agrupación no es cosmética: muestra qué área es dueña funcional de cada dato."
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {dominios.map((d) => {
              const lista = entidades.filter((e) => e.dominio === d.id);
              if (!lista.length) return null;
              return (
                <div key={d.id} className="rounded-xl border border-line bg-white p-4">
                  <div className="flex items-center justify-between">
                    <p className="text-[12px] font-semibold" style={{ color: d.color }}>{d.nombre}</p>
                    <span className="font-mono text-[10px] text-ink-400">{lista.length}</span>
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {lista.map((e) => (
                      <button
                        key={e.id}
                        onClick={() => setSel(e.id)}
                        className={`rounded border px-1.5 py-0.5 font-mono text-[9.5px] transition ${
                          sel === e.id ? 'border-ink bg-ink text-white' : 'border-line text-ink-600 hover:border-ink-400'
                        }`}
                        title={e.nombre}
                      >
                        {e.id}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-[11px] leading-snug text-body">
                    {lista.map((e) => e.nombre).join(' · ')}
                  </p>
                </div>
              );
            })}
          </div>
          <Callout tone="info" titulo="Por qué hay quince y no doce">
            El enunciado inicial proponía doce entidades. El modelo exige tres más para ser correcto: <strong>DetallePedido</strong>,
            porque un pedido contiene varios productos y la relación muchos-a-muchos necesita una entidad asociativa;{' '}
            <strong>MovimientoInventario</strong>, porque sin kardex no se puede auditar una diferencia de stock; y{' '}
            <strong>Novedad</strong>, porque una incidencia no es un simple cambio de estado del pedido.
          </Callout>
        </Section>

        {/* 3.2 MER */}
        <Section
          numero="3.2"
          titulo="Modelo entidad-relación"
          descripcion="Diagrama lógico con las claves y los atributos principales. El diccionario completo de cada entidad está en la sección siguiente."
        >
          <Card className="p-3 sm:p-4">
            <div className="diagram-scroll">
              <div className="min-w-[1100px]">
                <Mer />
              </div>
            </div>
          </Card>
          <LeyendaMer />
          <ComoLeer>
            Cada caja es una entidad; la banda de color indica su dominio. <strong>PK</strong> identifica el registro y{' '}
            <strong>FK</strong> materializa una relación. El pie de gallo señala el extremo «muchos»: un cliente tiene
            muchos pedidos, pero cada pedido pertenece a un solo cliente. Las líneas discontinuas no son relaciones
            débiles: son simplemente trazos para no competir visualmente con las cajas.
          </ComoLeer>
        </Section>

        {/* 3.3 Diccionario */}
        <Section
          numero="3.3"
          titulo="Diccionario de datos"
          descripcion="Cada atributo declara tipo, obligatoriedad y significado. Un dato sin definición documentada no debería existir en un sistema."
        >
          <div className="grid gap-5 lg:grid-cols-[0.7fr_1.3fr]">
            <div className="min-w-0 space-y-3">
              {dominios.map((d) => {
                const lista = entidades.filter((e) => e.dominio === d.id);
                if (!lista.length) return null;
                return (
                  <div key={d.id}>
                    <p className="mb-1 text-[10px] font-semibold uppercase tracking-wider" style={{ color: d.color }}>
                      {d.nombre}
                    </p>
                    <div className="space-y-1">
                      {lista.map((e) => (
                        <button
                          key={e.id}
                          onClick={() => setSel(e.id)}
                          className={`flex w-full items-center gap-2 rounded-md border px-2.5 py-1.5 text-left transition ${
                            sel === e.id ? 'border-informacion bg-informacion-soft' : 'border-transparent hover:bg-white'
                          }`}
                        >
                          <span className="font-mono text-[10px] text-ink-400">{e.id}</span>
                          <span className="text-[12px] font-medium text-ink">{e.nombre}</span>
                          <span className="ml-auto font-mono text-[9.5px] text-ink-400">{e.atributos.length}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            <Card className="fade-in min-w-0 p-0">
              <div className="border-b border-line p-4">
                <div className="flex flex-wrap items-center gap-2">
                  <Database className="size-4 text-informacion" />
                  <span className="font-mono text-[10.5px] font-bold text-informacion">{ent.id}</span>
                  <h3 className="text-base font-semibold text-ink">{ent.nombre}</h3>
                  <span className="rounded-full bg-mist px-2 py-0.5 text-[10px] capitalize text-ink-600">{ent.dominio}</span>
                </div>
                <p className="mt-2 text-[12.5px] leading-relaxed text-body">{ent.proposito}</p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-[11.5px]">
                  <thead>
                    <tr className="bg-mist/60">
                      <Th>Atributo</Th>
                      <Th>Tipo</Th>
                      <Th className="text-center">Oblig.</Th>
                      <Th>Clave</Th>
                      <Th>Descripción</Th>
                    </tr>
                  </thead>
                  <tbody>
                    {ent.atributos.map((a) => (
                      <tr key={a.nombre}>
                        <Td className="whitespace-nowrap font-mono text-[10.5px] text-ink">{a.nombre}</Td>
                        <Td className="whitespace-nowrap text-[10.5px] text-ink-600">{a.tipo}</Td>
                        <Td className="text-center">
                          {a.obligatorio ? (
                            <span className="text-teal">Sí</span>
                          ) : (
                            <span className="text-ink-400">No</span>
                          )}
                        </Td>
                        <Td>
                          {a.pk && (
                            <span className="inline-flex items-center gap-1 rounded bg-gold-50 px-1.5 py-0.5 font-mono text-[9px] font-bold text-[#8a6415]">
                              <KeyRound className="size-2.5" /> PK
                            </span>
                          )}
                          {a.fk && (
                            <span className="inline-flex items-center gap-1 rounded bg-informacion-soft px-1.5 py-0.5 font-mono text-[9px] font-bold text-informacion">
                              FK → {a.fk}
                            </span>
                          )}
                        </Td>
                        <Td className="text-[11px] leading-snug">{a.descripcion}</Td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="border-t border-line p-4">
                <p className="eyebrow mb-2 flex items-center gap-1 text-ink-400">
                  <Link2 className="size-3" /> Relaciones
                </p>
                <div className="space-y-1.5">
                  {ent.relaciones.map((r) => (
                    <div key={`${r.hacia}-${r.descripcion}`} className="flex items-start gap-2 text-[11.5px]">
                      <span className="shrink-0 rounded bg-mist px-1.5 py-0.5 font-mono text-[9.5px] text-ink-600">{r.cardinalidad}</span>
                      <span className="text-body">
                        <strong className="text-ink">{entidades.find((x) => x.id === r.hacia)?.nombre}</strong> — {r.descripcion}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="eyebrow mb-2 mt-4 flex items-center gap-1 text-ink-400">
                  <Table2 className="size-3" /> Procesos que la utilizan
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {usadaEn.map((p) => (
                    <Chip key={p.id} to="/negocio">
                      {p.id}
                      <span className="ml-1 font-sans text-[10px] font-normal text-body">{p.nombre.slice(0, 30)}…</span>
                    </Chip>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        </Section>

        {/* 3.4 Matriz CRUD */}
        <Section
          numero="3.4"
          titulo="Matriz proceso–entidad"
          descripcion="Qué proceso crea, lee, actualiza o elimina cada entidad. Es la prueba de que el modelo de datos no está separado de la operación."
        >
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr>
                    <th className="sticky left-0 z-10 border-b border-line bg-mist/90 px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-ink-400">
                      Proceso
                    </th>
                    {entidades.map((e) => (
                      <th
                        key={e.id}
                        className="border-b border-line bg-mist/60 px-1 py-2 align-bottom text-[9px] font-medium text-ink-600"
                        title={e.nombre}
                      >
                        <span className="block [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
                          <span className="font-mono text-[8.5px] text-ink-400">{e.id}</span> {e.nombre}
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {matrizCrud.map((fila) => (
                    <tr key={fila.proceso} className="hover:bg-mist/30">
                      <td className="sticky left-0 z-10 border-b border-line/70 bg-white px-3 py-1.5">
                        <span className="font-mono text-[9.5px] text-ink-400">{fila.proceso}</span>{' '}
                        <span className="text-[10.5px] text-ink">{fila.nombre.slice(0, 34)}{fila.nombre.length > 34 ? '…' : ''}</span>
                      </td>
                      {entidades.map((e) => {
                        const uso = fila.celdas[e.id] ?? '';
                        return (
                          <td key={e.id} className="border-b border-line/70 px-1 py-1.5 text-center">
                            {uso ? (
                              <span className="inline-flex gap-0.5">
                                {uso.split('').map((u) => (
                                  <span key={u} className={`inline-grid size-4 place-items-center rounded text-[8.5px] font-bold ${colorUso[u]}`}>
                                    {u}
                                  </span>
                                ))}
                              </span>
                            ) : (
                              <span className="text-[10px] text-line">·</span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
          <div className="mt-3 flex flex-wrap gap-4">
            {[
              { l: 'C · crea', k: 'C' },
              { l: 'R · lee', k: 'R' },
              { l: 'U · actualiza', k: 'U' },
              { l: 'D · elimina (baja lógica)', k: 'D' },
            ].map((x) => (
              <span key={x.k} className="flex items-center gap-1.5 text-[11px] text-body">
                <span className={`inline-grid size-4 place-items-center rounded text-[8.5px] font-bold ${colorUso[x.k]}`}>{x.k}</span>
                {x.l}
              </span>
            ))}
          </div>
          <Callout tone="idea" titulo="Lectura de la matriz">
            Ninguna entidad es creada por más de un proceso. Ese es el criterio de <strong>sistema de registro</strong>:
            si dos procesos pudieran crear la misma entidad, existirían dos versiones del mismo dato. La matriz también
            revela los procesos que solo leen: son candidatos naturales a consumir información de otros, nunca a duplicarla.
          </Callout>
        </Section>

        {/* 3.5 Flujos */}
        <Section
          numero="3.5"
          titulo="Flujos de información entre actores"
          descripcion="Quién entrega qué dato a quién, con qué frecuencia y por qué medio. Los flujos actuales se ejecutan por teléfono; los propuestos, por interfaz."
        >
          <Tabla>
            <thead>
              <tr>
                <Th>ID</Th>
                <Th>Origen</Th>
                <Th>Destino</Th>
                <Th>Información</Th>
                <Th>Frecuencia</Th>
                <Th>Medio propuesto</Th>
                <Th>Proceso</Th>
              </tr>
            </thead>
            <tbody>
              {flujosInformacion.map((f) => (
                <tr key={f.id}>
                  <Td className="font-mono text-[10px]">{f.id}</Td>
                  <Td className="whitespace-nowrap text-[11.5px]">{f.origen}</Td>
                  <Td className="whitespace-nowrap text-[11.5px]">{f.destino}</Td>
                  <Td className="text-[11.5px]">{f.datos}</Td>
                  <Td className="whitespace-nowrap text-[11px]">{f.frecuencia}</Td>
                  <Td className="text-[11px]">{f.medio}</Td>
                  <Td className="whitespace-nowrap font-mono text-[10px]">{f.proceso}</Td>
                </tr>
              ))}
            </tbody>
          </Tabla>
        </Section>

        <Section numero="3.6" titulo="Qué hereda la siguiente capa" descripcion="Cada entidad debe tener un sistema dueño. Esa asignación define la arquitectura de aplicaciones.">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { t: 'CRM', e: 'EN-01' },
              { t: 'OMS', e: 'EN-03 · EN-15' },
              { t: 'WMS', e: 'EN-05 · EN-06 · EN-07' },
              { t: 'TMS', e: 'EN-09 · EN-10 · EN-11' },
            ].map((x) => (
              <div key={x.t} className="rounded-lg border border-line bg-white p-3.5">
                <p className="text-[12.5px] font-semibold text-ink">{x.t}</p>
                <p className="mt-1 font-mono text-[10.5px] text-aplicaciones">{x.e}</p>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <NextLayer to="/aplicaciones" capa="Aplicaciones" titulo="Sistemas, módulos e integraciones" />
          </div>
        </Section>
      </div>
    </>
  );
}
