import { ArrowLeft, FileCheck2, Printer, ShieldCheck, Signature } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader, Section, Card, Callout, Estado } from '@/components/ui';
import { declaracionIA, institucional } from '@/config/institucional';

export default function DeclaracionIA() {
  const d = declaracionIA;

  return (
    <>
      <PageHeader
        numero="10"
        capa="Transparencia"
        titulo="Declaración de uso de inteligencia artificial"
        capaId="trazabilidad"
        lead="Este documento declara de forma explícita el alcance del apoyo de herramientas de inteligencia artificial generativa en la elaboración del producto, y la responsabilidad plena del equipo sobre el contenido presentado."
        fase="Transversal"
        faseNombre="Transparencia académica"
        pregunta="¿Qué se elaboró con apoyo de IA y quién responde por el contenido?"
      />

      <div className="page-shell py-12">
        <div className="mx-auto max-w-3xl">
          {/* Encabezado del documento */}
          <Card className="overflow-hidden">
            <div className="border-b border-line bg-ink px-6 py-6 text-white print:bg-white print:text-ink">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="eyebrow text-gold/80">Documento de transparencia</p>
                  <h2 className="mt-1.5 text-2xl font-semibold">{d.titulo}</h2>
                  <p className="mt-1 text-[12px] text-white/55 print:text-ink-400">
                    Versión {d.version} · {institucional.producto} · {institucional.anio}
                  </p>
                </div>
                <div className="flex items-center gap-2 print:hidden">
                  <Estado tipo="propuesto" />
                  <button
                    onClick={() => window.print()}
                    className="flex items-center gap-1.5 rounded-md border border-white/25 px-2.5 py-1.5 text-[11.5px] font-medium text-white/85 transition hover:bg-white/10"
                  >
                    <Printer className="size-3.5" /> Imprimir
                  </button>
                </div>
              </div>
              <p className="mt-4 max-w-2xl border-l-2 border-gold/50 pl-3 text-[12.5px] leading-relaxed text-white/70 print:text-body">
                {d.resumen}
              </p>
            </div>

            <div className="px-6 py-6">
              <div className="space-y-6">
                {d.clausulas.map((c) => (
                  <div key={c.numero} className="border-b border-line/70 pb-5 last:border-0 last:pb-0">
                    <div className="flex items-baseline gap-2.5">
                      <span className="inline-grid size-6 shrink-0 place-items-center rounded-full bg-mist font-mono text-[10px] font-bold text-ink-600">
                        {c.numero}
                      </span>
                      <h3 className="text-[14px] font-semibold text-ink">{c.titulo}</h3>
                    </div>
                    <p className="mt-2 pl-8 text-[12.5px] leading-relaxed text-body">{c.texto}</p>
                  </div>
                ))}
              </div>

              {/* Firma */}
              <div className="mt-8 grid gap-4 rounded-xl border border-line bg-mist/40 p-5 sm:grid-cols-2">
                <div>
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-ink-400">
                    <Signature className="size-3.5" /> Emitida por
                  </p>
                  <p className="mt-2 text-[13px] font-semibold text-ink">{institucional.integrantes.join(' · ')}</p>
                  <p className="mt-0.5 text-[11.5px] text-body">
                    {institucional.universidad} · {institucional.seccional}
                  </p>
                  <p className="text-[11.5px] text-body">{institucional.asignatura}</p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-ink-400">Lugar y fecha</p>
                  <p className="mt-2 text-[12.5px] text-ink">{d.firma.lugar}</p>
                  <p className="mt-0.5 text-[11.5px] text-body">{institucional.periodo}</p>
                  <p className="mt-2 text-[10.5px] italic text-ink-400">{d.firma.nota}</p>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2 rounded-lg border border-teal/25 bg-teal-50 p-3.5">
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-teal" />
                <p className="text-[11.5px] leading-relaxed text-body">
                  Esta declaración permanece accesible desde el pie de página del portal durante toda la sustentación.
                  Cualquier cambio posterior en el contenido deberá reflejarse en una nueva versión del documento.
                </p>
              </div>
            </div>
          </Card>

          {/* Controles de calidad */}
          <Section
            numero="10.1"
            titulo="Controles aplicados al contenido"
            descripcion="El uso de herramientas de apoyo no sustituye la verificación. Estos son los controles que el equipo aplicó sobre el producto."
          >
            <div className="grid gap-3 sm:grid-cols-2">
              {[
                { t: 'Verificación de referencias', d: 'Cada identificador (OE, PM, EN, AP, BR, FA, AM) se comprobó contra su definición y contra las capas que lo referencian.' },
                { t: 'Revisión de coherencia', d: 'Las cifras del portal se contrastaron con el modelo: 5 objetivos, 8 capacidades, 14 procesos, 15 entidades, 7 aplicaciones, 8 brechas y 4 fases.' },
                { t: 'Declaración de estado', d: 'Todo elemento propuesto está marcado como tal. Ninguna funcionalidad se presenta como implementada.' },
                { t: 'Validación automática', d: 'El modelo se ejecuta con un validador de integridad antes de publicar el sitio; el resultado se muestra en el módulo de Trazabilidad.' },
              ].map((x) => (
                <Card key={x.t} className="p-4">
                  <p className="flex items-center gap-2 text-[12.5px] font-semibold text-ink">
                    <FileCheck2 className="size-4 text-teal" /> {x.t}
                  </p>
                  <p className="mt-1.5 text-[11.5px] leading-relaxed text-body">{x.d}</p>
                </Card>
              ))}
            </div>
            <Callout tone="info" titulo="Autoría y responsabilidad">
              La definición del modelo de negocio, los objetivos, los procesos, las entidades, la arquitectura propuesta y
              las decisiones de transformación son de autoría del equipo. Las herramientas de apoyo se usaron para
              estructurar, redactar, generar código y verificar coherencia, siempre bajo revisión humana.
            </Callout>
          </Section>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
            <Link to="/metodo" className="flex items-center gap-1.5 text-[12px] font-medium text-ink-600 hover:text-ink">
              <ArrowLeft className="size-3.5" /> Volver al método
            </Link>
            <Link to="/" className="flex items-center gap-1.5 text-[12px] font-medium text-teal hover:underline">
              Ir a la portada
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
