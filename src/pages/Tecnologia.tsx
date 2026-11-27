import {
  Activity,
  ArrowRight,
  Cloud,
  Database,
  FileCheck2,
  Layers,
  Link2,
  Lock,
  Network,
  Server,
  ShieldCheck,
} from 'lucide-react';
import {
  PageHeader,
  Section,
  Card,
  Callout,
  ComoLeer,
  Estado,
  Kpi,
  Leyenda,
  NextLayer,
  Tabla,
  Th,
  Td,
} from '@/components/ui';
import { MapaDespliegue } from '@/components/diagrams/overview';
import { ArchimateView, LeyendaArchimate } from '@/components/diagrams/ArchimateView';
import { vistaPorId } from '@/content/archimate';
import {
  capasTecnologia,
  continuidad,
  controlesSeguridad,
  cumplimiento,
  dimensionamiento,
  serviciosGestionados,
} from '@/content/technology';

const iconos: Record<string, typeof ShieldCheck> = {
  shield: ShieldCheck,
  network: Network,
  server: Server,
  database: Database,
  link: Link2,
  activity: Activity,
};

export default function Tecnologia() {
  const vista = vistaPorId('AM-04')!;

  return (
    <>
      <PageHeader
        numero="05"
        capa="Tecnología"
        titulo="La plataforma que sostiene la operación, sin construir un centro de datos"
        capaId="tecnologia"
        lead="La arquitectura tecnológica sigue la misma lógica del negocio: nada propio que no sea necesario. Nube gestionada, red segmentada, identidades individuales y respaldos verificados. Todo el contenido describe un escenario objetivo."
        fase="D"
        faseNombre="Arquitectura tecnológica"
        pregunta="¿Sobre qué infraestructura se sostiene todo lo anterior?"
      />

      <div className="page-shell space-y-16 py-12">
        {/* 5.1 Enfoque */}
        <Section
          numero="5.1"
          titulo="Enfoque: capacidad variable, control central"
          descripcion="Una empresa sin flota ni bodegas no debería construir infraestructura propia. La plataforma se contrata como servicio y se gobierna con reglas claras."
        >
          <div className="grid gap-4 lg:grid-cols-3">
            {[
              { icono: Cloud, t: 'Nube gestionada', d: 'Cómputo, base de datos, colas y almacenamiento se consumen como servicio. La capacidad crece con la operación, no con la inversión.' },
              { icono: Layers, t: 'Separación por capas', d: 'Borde, red, cómputo, datos e integración tienen responsabilidades distintas y controles de acceso independientes.' },
              { icono: Lock, t: 'Seguridad desde el diseño', d: 'Identidades individuales, segundo factor, cifrado en tránsito y en reposo, y registro de auditoría de operaciones sensibles.' },
            ].map((x) => (
              <Card key={x.t} className="p-5">
                <x.icono className="size-5 text-tecnologia" />
                <p className="mt-3 text-[13.5px] font-semibold text-ink">{x.t}</p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-body">{x.d}</p>
              </Card>
            ))}
          </div>

          <div className="mt-6 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {capasTecnologia.map((c) => {
              const Icono = iconos[c.icono] ?? Server;
              return (
                <div key={c.id} className="rounded-xl border border-line bg-white p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-bold text-tecnologia">{c.id}</span>
                    <Icono className="size-4 text-ink-400" />
                  </div>
                  <p className="mt-1.5 text-[13px] font-semibold text-ink">{c.nombre}</p>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-body">{c.descripcion}</p>
                  <ul className="mt-2.5 space-y-1">
                    {c.elementos.map((e) => (
                      <li key={e.nombre} className="flex gap-1.5 text-[11px] leading-snug text-ink-600">
                        <span className="mt-1.5 size-1 shrink-0 rounded-full bg-tecnologia/50" />
                        {e.nombre}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </Section>

        {/* 5.2 Despliegue */}
        <Section
          numero="5.2"
          titulo="Diagrama de despliegue"
          descripcion="Qué se ejecuta dónde y qué puede hablar con qué. La segmentación no es un detalle de infraestructura: es un control de seguridad verificable."
        >
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Estado tipo="propuesto" />
            <span className="text-[11.5px] text-body">Escenario objetivo · nube gestionada</span>
          </div>
          <Card className="p-3 sm:p-4">
            <div className="diagram-scroll">
              <div className="min-w-[980px]">
                <MapaDespliegue />
              </div>
            </div>
          </Card>
          <Leyenda
            items={[
              { color: '#102b46', label: 'Nodo o servicio de plataforma', tipo: 'caja' },
              { color: '#2f6f9f', label: 'Servicio de red o integración', tipo: 'caja' },
              { color: '#5c7896', label: 'Flujo permitido', tipo: 'linea' },
            ]}
          />
          <ComoLeer>
            De arriba hacia abajo: el tráfico entra por el borde, atraviesa el API Gateway y llega a los servicios del
            clúster. Los servicios leen y escriben en la base de datos o en el almacenamiento de objetos. El bus de
            eventos comunica cambios entre servicios sin llamadas directas. Los dispositivos de campo —HUB, conductor y
            equipo administrativo— se conectan por VPN o por el portal, y nunca acceden directamente a la base de datos.
          </ComoLeer>
        </Section>

        {/* 5.3 Servicios gestionados */}
        <Section
          numero="5.3"
          titulo="Servicios gestionados y dimensionamiento"
          descripcion="El dimensionamiento es una estimación declarada para el horizonte de dieciocho meses, no una medición de producción."
        >
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
            <Tabla>
              <thead>
                <tr>
                  <Th>Servicio</Th>
                  <Th>Uso</Th>
                  <Th>Modelo</Th>
                </tr>
              </thead>
              <tbody>
                {serviciosGestionados.map((s) => (
                  <tr key={s.servicio}>
                    <Td className="text-[11.5px] font-medium text-ink">{s.servicio}</Td>
                    <Td className="text-[11.5px]">{s.uso}</Td>
                    <Td className="whitespace-nowrap font-mono text-[10px]">{s.modelo}</Td>
                  </tr>
                ))}
              </tbody>
            </Tabla>
            <Card className="p-4">
              <p className="eyebrow mb-3 text-ink-400">Dimensionamiento del horizonte</p>
              <div className="space-y-3">
                {dimensionamiento.map((d) => (
                  <div key={d.variable} className="flex items-baseline justify-between gap-3 border-b border-line/60 pb-2 last:border-0 last:pb-0">
                    <div>
                      <p className="text-[12px] font-medium text-ink">{d.variable}</p>
                      <p className="text-[10.5px] text-ink-400">{d.nota}</p>
                    </div>
                    <span className="shrink-0 font-mono text-[12px] font-semibold tabular-nums text-tecnologia">{d.estimacion}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </Section>

        {/* 5.4 Seguridad */}
        <Section
          numero="5.4"
          titulo="Controles de seguridad de la información"
          descripcion="Cuatro dominios con controles concretos. No se declara certificación: se declara intención de diseño y referencia normativa."
        >
          <div className="grid gap-3 md:grid-cols-2">
            {controlesSeguridad.map((d) => (
              <Card key={d.dominio} className="p-4">
                <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
                  <ShieldCheck className="size-4 text-teal" />
                  {d.dominio}
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {d.controles.map((c) => (
                    <li key={c} className="flex gap-2 text-[11.5px] leading-relaxed text-body">
                      <span className="mt-1.5 size-1 shrink-0 rounded-full bg-teal" />
                      {c}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </Section>

        {/* 5.5 Cumplimiento */}
        <Section
          numero="5.5"
          titulo="Cumplimiento normativo y continuidad"
          descripcion="La arquitectura declara qué normas toma como referencia y qué límites tiene esa declaración."
        >
          <Tabla>
            <thead>
              <tr>
                <Th>Norma o referencia</Th>
                <Th>Alcance</Th>
                <Th>Cómo se aplica en el diseño</Th>
              </tr>
            </thead>
            <tbody>
              {cumplimiento.map((c) => (
                <tr key={c.norma}>
                  <Td className="text-[11.5px] font-medium text-ink">{c.norma}</Td>
                  <Td className="whitespace-nowrap text-[11px]">{c.alcance}</Td>
                  <Td className="text-[11.5px]">{c.aplicacion}</Td>
                </tr>
              ))}
            </tbody>
          </Tabla>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Kpi valor={continuidad.disponibilidadObjetivo} etiqueta="Disponibilidad objetivo" nota="Servicios críticos, mensual." />
            <Kpi valor={continuidad.rto} etiqueta="RTO" nota="Tiempo máximo para restaurar el servicio." />
            <Kpi valor={continuidad.rpo} etiqueta="RPO" nota="Pérdida máxima de datos aceptable." />
            <Kpi valor="Trimestral" etiqueta="Prueba de restauración" nota="Con acta de resultado." />
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-2">
            <Card className="p-4">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold text-ink">
                <FileCheck2 className="size-4 text-teal" /> Respaldo
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-body">{continuidad.respaldo}</p>
              <p className="mt-2 text-[11.5px] leading-relaxed text-body">{continuidad.pruebas}</p>
            </Card>
            <Card className="p-4">
              <p className="flex items-center gap-2 text-[12.5px] font-semibold text-ink">
                <Cloud className="size-4 text-teal" /> Escenario de desastre
              </p>
              <p className="mt-1.5 text-[12px] leading-relaxed text-body">{continuidad.escenarioDesastre}</p>
              <p className="mt-2 border-l-2 border-gold pl-2 text-[11px] italic leading-relaxed text-body">
                {continuidad.limitacion}
              </p>
            </Card>
          </div>
        </Section>

        {/* 5.6 ArchiMate */}
        <Section
          id="am-04"
          numero="5.6"
          titulo="Vista ArchiMate: servicios de tecnología y red"
          descripcion={`${vista.id} · ${vista.nombre}. ${vista.preguntas}`}
        >
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-tecnologia/40 bg-tecnologia-soft px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-tecnologia">
              ArchiMate 3.2 · Tecnología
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
          <Callout tone="alerta" titulo="Límite explícito de esta capa">
            La infraestructura se presenta como diseño objetivo. No hay contratos de nube firmados, ni ambientes
            desplegados, ni pruebas de carga ejecutadas. La declaración de continuidad es un objetivo de diseño cuya
            implementación efectiva corresponde a la fase 4 del roadmap.
          </Callout>
        </Section>

        <Section numero="5.7" titulo="Qué hereda la siguiente capa" descripcion="Con la plataforma definida, el siguiente paso es explicar qué cambia, con qué esfuerzo y en qué orden.">
          <NextLayer to="/transformacion" capa="Transformación" titulo="As-Is, To-Be y brechas priorizadas" />
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-[11.5px] text-body">
              <ArrowRight className="size-3.5 text-teal" /> 6 dominios tecnológicos
            </span>
            <span className="flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-[11.5px] text-body">
              <ArrowRight className="size-3.5 text-teal" /> 8 servicios gestionados
            </span>
            <span className="flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-2 text-[11.5px] text-body">
              <ArrowRight className="size-3.5 text-teal" /> 4 dominios de control
            </span>
          </div>
        </Section>
      </div>
    </>
  );
}
