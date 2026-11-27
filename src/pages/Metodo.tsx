import { ArrowRight, BookOpen, Compass, Layers, ScrollText, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader, Section, Card, Callout, NextLayer } from '@/components/ui';
import { MapaNotaciones } from '@/components/diagrams/overview';
import { fasesAdm } from '@/config/togaf';
import { alcanceYLimites, criteriosLectura, notaciones } from '@/content/notaciones';
import { institucional } from '@/config/institucional';
import { resumenValidacion } from '@/content/validate';

export default function Metodo() {
  const validacion = resumenValidacion();

  return (
    <>
      <PageHeader
        numero="09"
        capa="Método"
        titulo="Con qué método, con qué lenguaje y con qué límites se construyó esta arquitectura"
        capaId="trazabilidad"
        lead="TOGAF organiza el trabajo, ArchiMate expresa las relaciones, BPMN detalla el comportamiento y el MER estructura los datos. Ninguna notación sustituye a las demás; cada una responde una pregunta distinta."
        fase="Transversal"
        faseNombre="Marco metodológico y transparencia"
        pregunta="¿Cómo se garantiza que el modelo sea coherente y defendible?"
      />

      <div className="page-shell space-y-16 py-12">
        {/* 9.1 TOGAF */}
        <Section
          numero="9.1"
          titulo="TOGAF ADM como columna vertebral"
          descripcion="El ciclo de desarrollo de arquitectura se usa como método, no como adorno. Cada capa del portal corresponde a una fase del ciclo y declara qué decisión resuelve."
        >
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
            {fasesAdm.map((f, i) => (
              <div key={f.fase} className="rounded-xl border border-line bg-white p-4">
                <div className="flex items-center justify-between">
                  <span className="inline-grid size-7 place-items-center rounded-full bg-ink font-mono text-[10px] font-bold text-white">
                    {f.fase === 'Preliminar' ? 'P' : f.fase}
                  </span>
                  <span className="font-mono text-[9.5px] text-ink-400">{String(i + 1).padStart(2, '0')}/09</span>
                </div>
                <p className="mt-2 text-[12.5px] font-semibold text-ink">{f.nombre}</p>
                <p className="mt-1 text-[11.5px] leading-relaxed text-body">{f.descripcion}</p>
                <p className="mt-2 font-mono text-[10px] text-teal">{f.modulo}</p>
              </div>
            ))}
          </div>
          <Callout tone="info" titulo="El ADM es iterativo, no una cascada">
            En la práctica, una decisión de la fase D puede obligar a revisar la fase B. El portal presenta las capas en
            orden para facilitar la lectura, pero el modelo se construyó con revisión cruzada: cada vez que cambiaba una
            entidad o una aplicación, se verificaban las referencias de las demás capas.
          </Callout>
        </Section>

        {/* 9.2 Notaciones */}
        <Section
          numero="9.2"
          titulo="Cuatro instrumentos, cuatro preguntas"
          descripcion="La elección de la notación no es estética: depende de la pregunta que se necesita responder."
        >
          <Card className="p-3 sm:p-4">
            <div className="diagram-scroll">
              <div className="min-w-[900px]">
                <MapaNotaciones />
              </div>
            </div>
          </Card>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {notaciones.map((n) => (
              <Card key={n.id} className="p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-[13.5px] font-semibold text-ink">{n.nombre}</p>
                  <span className="rounded-full bg-mist px-2 py-0.5 font-mono text-[9.5px] text-ink-600">{n.version}</span>
                </div>
                <p className="mt-1 text-[10.5px] font-semibold uppercase tracking-wider text-teal">{n.rol}</p>
                <p className="mt-2 text-[12px] leading-relaxed text-body">{n.descripcion}</p>
                <div className="mt-3 space-y-1.5 border-t border-line/60 pt-2.5">
                  <p className="text-[11px] text-body">
                    <span className="font-semibold text-ink">Dónde vive: </span>
                    {n.dondeVive}
                  </p>
                  <p className="text-[11px] text-body">
                    <span className="font-semibold text-ink">Qué no hace: </span>
                    {n.noHace}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </Section>

        {/* 9.3 Criterios */}
        <Section
          numero="9.3"
          titulo="Criterios de lectura del portal"
          descripcion="Cuatro reglas que permiten verificar el contenido sin confiar en la presentación."
        >
          <div className="grid gap-3 md:grid-cols-2">
            {criteriosLectura.map((c, i) => (
              <div key={c.titulo} className="rounded-xl border border-line bg-white p-4">
                <span className="font-mono text-[11px] font-bold text-gold">0{i + 1}</span>
                <p className="mt-1.5 text-[13px] font-semibold text-ink">{c.titulo}</p>
                <p className="mt-1 text-[12px] leading-relaxed text-body">{c.texto}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* 9.4 Alcance */}
        <Section
          numero="9.4"
          titulo="Alcance y límites declarados"
          descripcion="Un trabajo académico gana credibilidad cuando dice con claridad qué no hizo."
        >
          <div className="grid gap-4 md:grid-cols-2">
            {alcanceYLimites.map((b) => (
              <Card key={b.tipo} className="p-5">
                <p className={`text-[12.5px] font-semibold ${b.tipo === 'Incluido' ? 'text-teal-700' : 'text-transformacion'}`}>
                  {b.tipo}
                </p>
                <ul className="mt-3 space-y-2">
                  {b.items.map((x) => (
                    <li key={x} className="flex gap-2 text-[12px] leading-relaxed text-body">
                      <span
                        className={`mt-1.5 size-1.5 shrink-0 rounded-full ${
                          b.tipo === 'Incluido' ? 'bg-teal' : 'bg-transformacion'
                        }`}
                      />
                      {x}
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
          <Callout tone="alerta" titulo="Nada propuesto se presenta como implementado">
            Los siete sistemas, la infraestructura, las integraciones y el roadmap describen una arquitectura objetivo.
            No existe un ambiente desplegado ni un contrato firmado con transportadoras u operadores de HUB. Las cifras
            son estimaciones declaradas.
          </Callout>
        </Section>

        {/* 9.5 Integridad */}
        <Section
          numero="9.5"
          titulo="Verificación de integridad"
          descripcion="El modelo se valida automáticamente antes de publicar el sitio."
        >
          <div className="grid gap-3 sm:grid-cols-3">
            <Card className="p-4">
              <ShieldCheck className={`size-5 ${validacion.errores === 0 ? 'text-teal' : 'text-critical'}`} />
              <p className="mt-2 text-2xl font-semibold tabular-nums text-ink">{validacion.errores}</p>
              <p className="text-[11px] uppercase tracking-wider text-ink-400">errores de referencia</p>
            </Card>
            <Card className="p-4">
              <ScrollText className="size-5 text-gold" />
              <p className="mt-2 text-2xl font-semibold tabular-nums text-ink">{validacion.avisos}</p>
              <p className="text-[11px] uppercase tracking-wider text-ink-400">avisos</p>
            </Card>
            <Card className="p-4">
              <Layers className="size-5 text-informacion" />
              <p className="mt-2 text-2xl font-semibold tabular-nums text-ink">5</p>
              <p className="text-[11px] uppercase tracking-wider text-ink-400">vistas ArchiMate</p>
            </Card>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-line bg-white px-4 py-3">
            <span className="font-mono text-[11px] text-ink-600">npm run validate</span>
            <span className="text-[11px] text-ink-400">·</span>
            <span className="text-[11.5px] text-body">
              {validacion.errores === 0 ? 'Modelo íntegro: todas las referencias resuelven.' : 'Hay referencias que requieren corrección.'}
            </span>
            <Link to="/trazabilidad" className="ml-auto flex items-center gap-1 text-[11.5px] font-medium text-teal hover:underline">
              Ver el detalle <ArrowRight className="size-3" />
            </Link>
          </div>
        </Section>

        {/* 9.6 Transparencia */}
        <Section
          numero="9.6"
          titulo="Transparencia y créditos"
          descripcion="El producto declara su contexto académico, su autoría y el uso de herramientas de apoyo."
        >
          <div className="grid gap-4 md:grid-cols-[1.2fr_0.8fr]">
            <Card className="p-5">
              <p className="flex items-center gap-2 text-[13px] font-semibold text-ink">
                <BookOpen className="size-4 text-teal" /> Producto académico
              </p>
              <p className="mt-2 text-[12.5px] leading-relaxed text-body">
                Portal de Arquitectura Empresarial de <strong className="text-ink">LogiFlow Caribe</strong>, empresa
                ficticia creada con fines exclusivamente académicos para la asignatura{' '}
                <strong className="text-ink">{institucional.asignatura}</strong> de la{' '}
                {institucional.universidad} — {institucional.seccional}.
              </p>
              <div className="mt-4 grid gap-2 text-[12px] sm:grid-cols-2">
                <p className="text-body">
                  <span className="block text-[10px] uppercase tracking-wider text-ink-400">Docente</span>
                  {institucional.docente}
                </p>
                <p className="text-body">
                  <span className="block text-[10px] uppercase tracking-wider text-ink-400">Periodo</span>
                  {institucional.periodo}
                </p>
                <p className="text-body sm:col-span-2">
                  <span className="block text-[10px] uppercase tracking-wider text-ink-400">Integrantes</span>
                  {institucional.integrantes.join(' · ')}
                </p>
              </div>
            </Card>

            <Card className="border-gold/40 bg-gold-50 p-5">
              <p className="flex items-center gap-2 text-[13px] font-semibold text-[#6d4f10]">
                <Compass className="size-4" /> Declaración de uso de IA
              </p>
              <p className="mt-2 text-[12px] leading-relaxed text-[#7a5c1d]">
                El equipo declara el alcance del apoyo de herramientas de inteligencia artificial generativa y asume la
                responsabilidad plena sobre el contenido.
              </p>
              <p className="mt-3 text-[11.5px] leading-relaxed text-[#7a5c1d]">
                El documento completo se consulta desde el pie de página del portal, en el enlace de transparencia.
              </p>
            </Card>
          </div>
          <div className="mt-6">
            <NextLayer to="/" capa="Inicio" titulo="Volver a la portada del portal" />
          </div>
        </Section>
      </div>
    </>
  );
}
