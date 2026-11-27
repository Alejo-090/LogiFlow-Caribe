import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Info, Lightbulb, TriangleAlert } from 'lucide-react';
import type { CapaId } from '@/config/togaf';
import { tonos } from '@/lib/tono';

/* ── Encabezado de capa ──────────────────────────────────────── */

export function PageHeader({
  numero,
  capa,
  capaId,
  titulo,
  lead,
  fase,
  faseNombre,
  pregunta,
  acciones,
}: {
  numero: string;
  capa: string;
  capaId: CapaId;
  titulo: string;
  lead: string;
  fase: string;
  faseNombre: string;
  pregunta: string;
  acciones?: ReactNode;
}) {
  const t = tonos[capaId];
  return (
    <header className="relative overflow-hidden border-b border-line bg-white">
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-1"
        style={{ background: t.hex }}
      />
      <div className="page-shell py-10 lg:py-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="eyebrow text-ink-400">
                Capa {numero} · {capa}
              </span>
              <span
                className="rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider"
                style={{ borderColor: t.hex, color: t.hex, background: t.hexFondo }}
              >
                TOGAF ADM · {fase}
              </span>
            </div>
            <h1 className="text-3xl font-semibold leading-[1.12] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              {titulo}
            </h1>
            <p className="lead mt-5 max-w-2xl">{lead}</p>
          </div>
          <div className="shrink-0 lg:max-w-xs">
            <div className="rounded-lg border border-line bg-mist/60 p-4">
              <p className="eyebrow mb-2 text-ink-400">Fase {faseNombre}</p>
              <p className="text-sm leading-relaxed text-body">
                <span className="font-semibold text-ink">Pregunta que responde: </span>
                {pregunta}
              </p>
            </div>
            {acciones && <div className="mt-3 flex flex-wrap gap-2">{acciones}</div>}
          </div>
        </div>
      </div>
    </header>
  );
}

/* ── Sección numerada ────────────────────────────────────────── */

export function Section({
  id,
  numero,
  titulo,
  descripcion,
  children,
  className = '',
}: {
  id?: string;
  numero: string;
  titulo: string;
  descripcion?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-28 ${className}`}>
      <div className="mb-6 flex items-baseline gap-3">
        <span className="font-mono text-xs font-semibold tabular-nums text-ink-400">{numero}</span>
        <div>
          <h2 className="text-xl font-semibold tracking-tight text-ink sm:text-2xl">{titulo}</h2>
          {descripcion && (
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-body">{descripcion}</p>
          )}
        </div>
      </div>
      {children}
    </section>
  );
}

/* ── Superficies ─────────────────────────────────────────────── */

export function Card({
  children,
  className = '',
  hover = false,
}: {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border border-line bg-white ${
        hover ? 'transition hover:border-ink-400/50 hover:shadow-[0_2px_14px_rgba(16,43,70,0.06)]' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function Estado({ tipo }: { tipo: 'actual' | 'propuesto' | 'brecha' | 'objetivo' | 'hito' }) {
  const mapa = {
    actual: { texto: 'Actual', clase: 'border-ink-400/40 bg-mist-200 text-ink-600' },
    propuesto: { texto: 'Propuesto', clase: 'border-teal/35 bg-teal-50 text-teal-700' },
    brecha: { texto: 'Brecha', clase: 'border-transformacion/35 bg-transformacion-soft text-transformacion' },
    objetivo: { texto: 'Objetivo', clase: 'border-estrategia/40 bg-estrategia-soft text-estrategia' },
    hito: { texto: 'Hito', clase: 'border-gold/60 bg-gold-50 text-[#8a6415]' },
  }[tipo];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${mapa.clase}`}
    >
      <span className="inline-block size-1.5 rounded-full bg-current opacity-70" />
      {mapa.texto}
    </span>
  );
}

export function Chip({
  to,
  children,
  tone = 'neutral',
  onClick,
  title,
}: {
  to?: string;
  children: ReactNode;
  tone?: 'neutral' | 'teal' | 'gold';
  onClick?: () => void;
  title?: string;
}) {
  const estilos = {
    neutral: 'border-line bg-white text-ink-600 hover:border-ink-400 hover:text-ink',
    teal: 'border-teal/30 bg-teal-50 text-teal-700 hover:border-teal',
    gold: 'border-gold/50 bg-gold-50 text-[#8a6415] hover:border-gold',
  }[tone];
  const clase = `inline-flex items-center gap-1 rounded-md border px-2 py-1 font-mono text-[11px] font-medium transition ${estilos}`;
  if (to) {
    return (
      <Link to={to} title={title} className={clase}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" title={title} onClick={onClick} className={clase}>
      {children}
    </button>
  );
}

export function Kpi({ valor, etiqueta, nota }: { valor: string; etiqueta: string; nota?: string }) {
  return (
    <div className="rounded-lg border border-line bg-white p-4">
      <p className="text-2xl font-semibold tabular-nums tracking-tight text-ink">{valor}</p>
      <p className="mt-1 text-xs font-medium uppercase tracking-wider text-ink-400">{etiqueta}</p>
      {nota && <p className="mt-2 text-xs leading-relaxed text-body/80">{nota}</p>}
    </div>
  );
}

export function Callout({
  tone = 'info',
  titulo,
  children,
}: {
  tone?: 'info' | 'idea' | 'alerta';
  titulo: string;
  children: ReactNode;
}) {
  const mapa = {
    info: { icono: Info, clase: 'border-informacion/30 bg-informacion-soft', color: 'text-informacion' },
    idea: { icono: Lightbulb, clase: 'border-teal/30 bg-teal-50', color: 'text-teal-700' },
    alerta: { icono: TriangleAlert, clase: 'border-transformacion/30 bg-transformacion-soft', color: 'text-transformacion' },
  }[tone];
  const Icono = mapa.icono;
  return (
    <div className={`rounded-lg border p-4 ${mapa.clase}`}>
      <p className={`mb-1.5 flex items-center gap-2 text-sm font-semibold ${mapa.color}`}>
        <Icono className="size-4" />
        {titulo}
      </p>
      <div className="text-sm leading-relaxed text-body">{children}</div>
    </div>
  );
}

export function ComoLeer({ children }: { children: ReactNode }) {
  return (
    <div className="mt-3 flex gap-3 rounded-lg border border-dashed border-line bg-mist/50 p-3">
      <span className="mt-0.5 shrink-0 font-mono text-[10px] font-bold uppercase tracking-widest text-ink-400">
        Cómo
        <br />
        leerlo
      </span>
      <p className="text-[13px] leading-relaxed text-body">{children}</p>
    </div>
  );
}

export function Leyenda({ items }: { items: Array<{ color: string; label: string; tipo?: 'linea' | 'caja' | 'punto' }> }) {
  return (
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
      {items.map((i) => (
        <span key={i.label} className="flex items-center gap-2 text-[11px] text-body">
          {i.tipo === 'linea' ? (
            <span className="inline-block h-px w-5" style={{ background: i.color }} />
          ) : i.tipo === 'punto' ? (
            <span className="inline-block size-2 rounded-full" style={{ background: i.color }} />
          ) : (
            <span
              className="inline-block size-3 rounded-[2px] border"
              style={{ background: `${i.color}18`, borderColor: i.color }}
            />
          )}
          {i.label}
        </span>
      ))}
    </div>
  );
}

/* ── Tabla base ──────────────────────────────────────────────── */

export function Tabla({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-x-auto rounded-xl border border-line bg-white ${className}`}>
      <table className="w-full border-collapse text-left text-sm">{children}</table>
    </div>
  );
}

export function Th({
  children,
  className = '',
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <th
      style={style}
      className={`border-b border-line bg-mist/70 px-3 py-2.5 text-[11px] font-semibold uppercase tracking-wider text-ink-400 ${className}`}
    >
      {children}
    </th>
  );
}

export function Td({
  children,
  className = '',
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <td style={style} className={`border-b border-line/70 px-3 py-2.5 align-top text-body ${className}`}>
      {children}
    </td>
  );
}

export function NextLayer({ to, titulo, capa }: { to: string; titulo: string; capa: string }) {
  return (
    <Link
      to={to}
      className="group flex items-center justify-between gap-4 rounded-xl border border-ink/15 bg-ink p-5 text-white transition hover:bg-ink-800"
    >
      <div>
        <p className="eyebrow text-white/50">Continuar recorrido</p>
        <p className="mt-1 text-lg font-medium">
          {capa} <span className="text-white/40">·</span> {titulo}
        </p>
      </div>
      <ArrowUpRight className="size-6 shrink-0 text-gold transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
