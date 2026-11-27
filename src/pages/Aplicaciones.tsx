import { useState } from 'react';
import { ArrowRight, Boxes, Database, Layers, Server, Users } from 'lucide-react';
import {
  PageHeader,
  Section,
  Card,
  Chip,
  Callout,
  ComoLeer,
  Leyenda,
  NextLayer,
  Estado,
  Tabla,
  Th,
  Td,
} from '@/components/ui';
import { MapaAplicaciones } from '@/components/diagrams/overview';
import { ArchimateView, LeyendaArchimate } from '@/components/diagrams/ArchimateView';
import { vistaPorId } from '@/content/archimate';
import { aplicaciones, integraciones, nombreApp } from '@/content/applications';
import { actores } from '@/content/business';
import { objetivos } from '@/content/strategy';
import { entidades } from '@/content/data-model';
import { brechas } from '@/content/transformation';

const criticidad: Record<string, string> = {
  alta: 'border-transformacion/40 bg-transformacion-soft text-transformacion',
  media: 'border-gold/50 bg-gold-50 text-[#8a6415]',
  baja: 'border-line bg-mist text-ink-600',
};

export default function Aplicaciones() {
  const [sel, setSel] = useState('AP-02');
  const app = aplicaciones.find((a) => a.id === sel)!;
  const vista = vistaPorId('AM-03')!;

  return (
    <>
      <PageHeader
        numero="04"
        capa="Aplicaciones"
        titulo="Qué sistemas sostienen los procesos y dónde termina cada responsabilidad"
        capaId="aplicaciones"
        lead="Siete sistemas propuestos, cada uno con un dominio delimitado. El OMS es dueño del pedido, el WMS del inventario y el TMS del transporte. El portal no duplica lógica: consume servicios."
        fase="C"
        faseNombre="Arquitectura de aplicaciones"
        pregunta="¿Qué sistemas soportan los procesos y cómo se integran?"
      />

      <div className="page-shell space-y-16 py-12">
        {/* 4.1 Panorama */}
        <Section
          numero="4.1"
          titulo="Panorama de aplicaciones"
          descripcion="Ninguno de estos sistemas existe hoy. La columna «estado actual» describe el mecanismo con el que la operación se ejecuta en este momento."
        >
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <Estado tipo="propuesto" />
            <span className="text-[11.5px] text-body">Arquitectura objetivo · no implementada</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {aplicaciones.map((a) => (
              <button
                key={a.id}
                onClick={() => setSel(a.id)}
                className={`rounded-xl border p-4 text-left transition ${
                  sel === a.id
                    ? 'border-aplicaciones bg-aplicaciones-soft'
                    : 'border-line bg-white hover:border-aplicaciones/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] font-bold text-aplicaciones">{a.id}</span>
                  <span className={`rounded-full border px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider ${criticidad[a.criticidad]}`}>
                    {a.criticidad}
                  </span>
                </div>
                <p className="mt-2 text-lg font-semibold leading-none text-ink">{a.sigla}</p>
                <p className="mt-1.5 text-[12px] font-medium leading-snug text-ink">{a.nombre}</p>
                <p className="mt-2 line-clamp-3 text-[11.5px] leading-relaxed text-body">{a.proposito}</p>
                <p className="mt-2 font-mono text-[9.5px] text-ink-400">{a.fase} · {a.modulos.length} módulos</p>
              </button>
            ))}
            <div className="rounded-xl border border-dashed border-line bg-mist/40 p-4">
              <Layers className="size-5 text-ink-400" />
              <p className="mt-2 text-[12.5px] font-semibold text-ink">Capa de integración</p>
              <p className="mt-1.5 text-[11.5px] leading-relaxed text-body">
                API Gateway y bus de eventos. No es un sistema de negocio: es el mecanismo que evita que los sistemas se
                conozcan entre sí de forma directa.
              </p>
            </div>
          </div>
        </Section>

        {/* 4.2 Ficha */}
        <Section
          numero="4.2"
          titulo="Ficha de la aplicación seleccionada"
          descripcion="Módulos, usuarios, procesos, entidades y decisiones de diseño. Cada relación enlaza con el módulo donde se define el elemento."
        >
          <Card className="fade-in p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-bold text-aplicaciones">{app.id}</span>
                  <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${criticidad[app.criticidad]}`}>
                    Criticidad {app.criticidad}
                  </span>
                  <span className="rounded-full bg-mist px-2 py-0.5 font-mono text-[10px] text-ink-600">{app.fase}</span>
                </div>
                <h3 className="mt-2 text-xl font-semibold text-ink">
                  {app.sigla} · {app.nombre}
                </h3>
                <p className="mt-2 max-w-3xl text-[13px] leading-relaxed text-body">{app.proposito}</p>
              </div>
            </div>

            <div className="mt-4 grid gap-3 md:grid-cols-2">
              <div className="rounded-lg border border-transformacion/25 bg-transformacion-soft/60 p-3.5">
                <p className="eyebrow text-transformacion">Estado actual · sin sistema</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-body">{app.estadoActual}</p>
              </div>
              <div className="rounded-lg border border-teal/25 bg-teal-50 p-3.5">
                <p className="eyebrow text-teal-700">Decisión de arquitectura</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-body">{app.decision}</p>
              </div>
            </div>

            <div className="mt-5">
              <p className="eyebrow mb-2 flex items-center gap-1.5 text-ink-400">
                <Boxes className="size-3.5" /> Módulos
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {app.modulos.map((m) => (
                  <div key={m.nombre} className="rounded-lg border border-line bg-white p-3">
                    <p className="text-[12.5px] font-semibold text-ink">{m.nombre}</p>
                    <p className="mt-1 text-[11.5px] leading-relaxed text-body">{m.descripcion}</p>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {m.procesos.map((p) => (
                        <Chip key={p} to="/negocio">{p}</Chip>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-5 grid gap-4 lg:grid-cols-2">
              <div>
                <p className="eyebrow mb-2 flex items-center gap-1.5 text-ink-400">
                  <Users className="size-3.5" /> Usuarios que la operan
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {app.usuarios.map((u) => (
                    <Chip key={u} to="/negocio">
                      {u} · {actores.find((a) => a.id === u)?.nombre}
                    </Chip>
                  ))}
                </div>

                <p className="eyebrow mb-2 mt-4 flex items-center gap-1.5 text-ink-400">
                  <Database className="size-3.5" /> Entidades de las que es dueña o consumidora
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {app.entidades.map((e) => (
                    <Chip key={e} to="/informacion">
                      {e} · {entidades.find((x) => x.id === e)?.nombre}
                    </Chip>
                  ))}
                </div>
              </div>

              <div>
                <p className="eyebrow mb-2 text-ink-400">Objetivos que habilita</p>
                <div className="flex flex-wrap gap-1.5">
                  {app.objetivoIds.map((o) => (
                    <Chip key={o} to="/estrategia" tone="gold">
                      {o} · {objetivos.find((x) => x.id === o)?.titulo.slice(0, 46)}…
                    </Chip>
                  ))}
                </div>

                <p className="eyebrow mb-2 mt-4 text-ink-400">Brechas que cierra</p>
                <div className="flex flex-wrap gap-1.5">
                  {app.brechas.map((b) => (
                    <Chip key={b} to="/transformacion">
                      {b} · {brechas.find((x) => x.id === b)?.titulo.slice(0, 38)}…
                    </Chip>
                  ))}
                </div>

                <p className="eyebrow mb-2 mt-4 text-ink-400">Procesos que soporta</p>
                <div className="flex flex-wrap gap-1.5">
                  {app.procesos.map((p) => (
                    <Chip key={p} to="/negocio">{p}</Chip>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </Section>

        {/* 4.3 Mapa */}
        <Section
          numero="4.3"
          titulo="Mapa de aplicaciones e integraciones"
          descripcion="Los sistemas no se conectan entre sí: publican y consumen servicios a través de la capa de integración. Las dos únicas fronteras externas son la transportadora y el operador del HUB."
        >
          <Card className="p-3 sm:p-4">
            <div className="diagram-scroll">
              <div className="min-w-[980px]">
                <MapaAplicaciones />
              </div>
            </div>
          </Card>
          <Leyenda
            items={[
              { color: '#5560ad', label: 'Aplicación propuesta', tipo: 'caja' },
              { color: '#102b46', label: 'Capa de integración', tipo: 'caja' },
              { color: '#a85b2b', label: 'Integración con tercero', tipo: 'linea' },
            ]}
          />
          <ComoLeer>
            Cada caja violeta es un sistema con un dominio propio. Las líneas discontinuas hacia la banda central no
            representan llamadas directas entre sistemas: representan que el sistema publica o consume una integración
            documentada. El portal (AP-07) sólo consume servicios: no guarda la definición del pedido, porque el dueño
            del pedido es el OMS.
          </ComoLeer>
        </Section>

        {/* 4.4 Integraciones */}
        <Section
          numero="4.4"
          titulo="Catálogo de integraciones"
          descripcion="Doce integraciones con origen, destino, información, protocolo y frecuencia. Cada una tiene una razón de existir; si no la tiene, no debería estar."
        >
          <Tabla>
            <thead>
              <tr>
                <Th>ID</Th>
                <Th>Origen → destino</Th>
                <Th>Información</Th>
                <Th>Protocolo</Th>
                <Th>Frecuencia</Th>
                <Th>Tipo</Th>
              </tr>
            </thead>
            <tbody>
              {integraciones.map((i) => (
                <tr key={i.id}>
                  <Td className="font-mono text-[10px]">{i.id}</Td>
                  <Td className="whitespace-nowrap text-[11.5px]">
                    <span className="font-medium text-ink">{nombreApp(i.origen)}</span>
                    <ArrowRight className="mx-1 inline size-3 text-ink-400" />
                    <span className="font-medium text-ink">{nombreApp(i.destino)}</span>
                    {i.externa && (
                      <span className="ml-1.5 rounded bg-transformacion-soft px-1 py-0.5 text-[8.5px] font-semibold uppercase text-transformacion">
                        externa
                      </span>
                    )}
                  </Td>
                  <Td className="text-[11.5px]">
                    {i.datos}
                    {i.nota && <span className="mt-1 block text-[10.5px] italic text-ink-400">{i.nota}</span>}
                  </Td>
                  <Td className="whitespace-nowrap text-[10.5px]">{i.protocolo}</Td>
                  <Td className="whitespace-nowrap text-[10.5px]">{i.frecuencia}</Td>
                  <Td>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-wider ${
                        i.tipo === 'síncrona'
                          ? 'bg-informacion-soft text-informacion'
                          : i.tipo === 'asíncrona'
                            ? 'bg-teal-50 text-teal-700'
                            : 'bg-gold-50 text-[#8a6415]'
                      }`}
                    >
                      {i.tipo}
                    </span>
                  </Td>
                </tr>
              ))}
            </tbody>
          </Tabla>
          <Callout tone="idea" titulo="Por qué el bus de eventos y no llamadas directas">
            OMS, WMS y TMS cambian de estado en momentos distintos. Si el OMS llamara directamente al WMS y el WMS
            estuviera caído, el pedido se perdería. Con un bus, el evento queda en cola y se procesa cuando el
            destinatario esté disponible. Es la diferencia entre una integración frágil y una operación tolerante a fallos.
          </Callout>
        </Section>

        {/* 4.5 ArchiMate */}
        <Section
          id="am-03"
          numero="4.5"
          titulo="Vista ArchiMate: componentes, servicios e interfaces"
          descripcion={`${vista.id} · ${vista.nombre}. ${vista.preguntas}`}
        >
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-aplicaciones/40 bg-aplicaciones-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-aplicaciones">
              ArchiMate 3.2 · Aplicación
            </span>
            <Estado tipo="propuesto" />
          </div>
          <Card className="p-3 sm:p-5">
            <div className="diagram-scroll">
              <div className="min-w-[900px]">
                <ArchimateView vista={vista} />
              </div>
            </div>
          </Card>
          <LeyendaArchimate />
          <ComoLeer>{vista.comoLeer}</ComoLeer>
          <div className="mt-4 rounded-lg border border-line bg-white p-4">
            <p className="flex items-center gap-2 text-[12.5px] font-semibold text-ink">
              <Server className="size-4 text-aplicaciones" /> Regla de diseño que se deriva de esta vista
            </p>
            <p className="mt-1.5 text-[12.5px] leading-relaxed text-body">
              Un componente sólo puede acceder a datos que él mismo publica como servicio. El portal no accede a la base
              de datos del OMS: consume el servicio de pedidos. Si mañana cambia la base de datos, el portal no se entera.
            </p>
          </div>
        </Section>

        <Section numero="4.6" titulo="Qué hereda la siguiente capa" descripcion="Los servicios de aplicación se ejecutan sobre una plataforma concreta: eso define la capa de Tecnología.">
          <NextLayer to="/tecnologia" capa="Tecnología" titulo="Nube, red, seguridad y continuidad" />
        </Section>
      </div>
    </>
  );
}
