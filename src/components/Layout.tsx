import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  CornerDownLeft,
  Menu,
  Printer,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { institucional } from '@/config/institucional';
import { capas } from '@/config/togaf';
import { glosario } from '@/content/glosario';
import { estaciones } from '@/content/recorrido';
import { buscar, type Hit } from '@/lib/search';
import { resumenValidacion } from '@/content/validate';

/* ── Marca ───────────────────────────────────────────────────── */

export function Marca({ compacto = false }: { compacto?: boolean }) {
  return (
    <Link to="/" className="group flex items-center gap-3">
      <span className="relative grid size-10 shrink-0 place-items-center rounded-[10px] bg-ink shadow-sm transition group-hover:bg-ink-800">
        <svg viewBox="0 0 32 32" className="size-7" aria-hidden="true">
          <path d="M9 7v14h11" fill="none" stroke="#087E8B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M14 12h9" fill="none" stroke="#EAAE42" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="23" cy="12" r="2.4" fill="#EAAE42" />
          <circle cx="9" cy="7" r="2" fill="#ffffff" />
        </svg>
      </span>
      <span className={compacto ? 'hidden sm:block' : 'block'}>
        <span className="block text-[15px] font-semibold leading-tight tracking-tight text-ink">
          LogiFlow Caribe
        </span>
        <span className="block text-[10.5px] font-medium uppercase tracking-[0.13em] text-ink-400">
          Portal de Arquitectura Empresarial
        </span>
      </span>
    </Link>
  );
}

/* ── Buscador ────────────────────────────────────────────────── */

function Buscador({ abierto, cerrar }: { abierto: boolean; cerrar: () => void }) {
  const [q, setQ] = useState('');
  const [idx, setIdx] = useState(0);
  const navigate = useNavigate();
  const hits: Hit[] = useMemo(() => buscar(q), [q]);

  useEffect(() => {
    if (!abierto) {
      setQ('');
      setIdx(0);
    }
  }, [abierto]);

  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === 'Escape') cerrar();
    };
    if (abierto) window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, [abierto, cerrar]);

  if (!abierto) return null;

  const ir = (h: Hit) => {
    navigate(h.ruta);
    cerrar();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-ink/40 px-4 pt-[12vh] backdrop-blur-sm no-print" onClick={cerrar}>
      <div
        className="w-full max-w-xl overflow-hidden rounded-xl border border-line bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <Search className="size-4 shrink-0 text-ink-400" />
          <input
            autoFocus
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setIdx(0);
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setIdx((i) => Math.min(i + 1, hits.length - 1));
              }
              if (e.key === 'ArrowUp') {
                e.preventDefault();
                setIdx((i) => Math.max(i - 1, 0));
              }
              if (e.key === 'Enter' && hits[idx]) ir(hits[idx]);
            }}
            placeholder="Buscar objetivo, proceso, entidad, aplicación, brecha…"
            className="h-14 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-ink-400"
          />
          <kbd className="rounded border border-line bg-mist px-1.5 py-0.5 font-mono text-[10px] text-ink-400">esc</kbd>
        </div>
        <div className="max-h-[52vh] overflow-y-auto">
          {q.length < 2 && (
            <div className="px-4 py-5 text-sm text-body">
              <p className="mb-2 font-medium text-ink">Búsqueda global</p>
              <p className="text-[13px] leading-relaxed">
                Escribe al menos dos caracteres. Prueba con <span className="font-mono text-ink">OE-03</span>,{' '}
                <span className="font-mono text-ink">PM-06</span>, <span className="font-mono text-ink">EN-12</span> o{' '}
                <span className="font-mono text-ink">TMS</span>.
              </p>
            </div>
          )}
          {q.length >= 2 && hits.length === 0 && (
            <p className="px-4 py-6 text-sm text-body">Sin resultados para «{q}».</p>
          )}
          {hits.map((h, i) => (
            <button
              key={`${h.id}-${h.ruta}`}
              onMouseEnter={() => setIdx(i)}
              onClick={() => ir(h)}
              className={`flex w-full items-start gap-3 border-b border-line/60 px-4 py-2.5 text-left transition ${
                i === idx ? 'bg-teal-50' : 'hover:bg-mist/60'
              }`}
            >
              <span className="mt-0.5 w-24 shrink-0 truncate font-mono text-[10px] uppercase tracking-wider text-ink-400">
                {h.tipo}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-medium text-ink">{h.titulo}</span>
                <span className="block truncate text-[11.5px] text-body">{h.detalle}</span>
              </span>
              {i === idx && <CornerDownLeft className="mt-1 size-3.5 shrink-0 text-teal" />}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-4 border-t border-line bg-mist/50 px-4 py-2 text-[10.5px] text-ink-400">
          <span>↑ ↓ navegar</span>
          <span>⏎ abrir</span>
          <span className="ml-auto">{hits.length} resultados</span>
        </div>
      </div>
    </div>
  );
}

/* ── Glosario ────────────────────────────────────────────────── */

function PanelGlosario({ abierto, cerrar }: { abierto: boolean; cerrar: () => void }) {
  const [q, setQ] = useState('');
  const lista = useMemo(() => {
    const t = q.trim().toLowerCase();
    return glosario.filter((g) => !t || g.termino.toLowerCase().includes(t) || g.definicion.toLowerCase().includes(t));
  }, [q]);

  return (
    <div className={`fixed inset-0 z-50 no-print ${abierto ? '' : 'pointer-events-none'}`}>
      <div
        className={`absolute inset-0 bg-ink/30 backdrop-blur-[2px] transition-opacity ${abierto ? 'opacity-100' : 'opacity-0'}`}
        onClick={cerrar}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-line bg-white shadow-2xl transition-transform duration-300 ${
          abierto ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <div>
            <p className="eyebrow text-ink-400">Referencia</p>
            <h2 className="text-lg font-semibold text-ink">Glosario</h2>
          </div>
          <button onClick={cerrar} className="rounded-md p-2 text-ink-400 hover:bg-mist hover:text-ink" aria-label="Cerrar glosario">
            <X className="size-4" />
          </button>
        </div>
        <div className="border-b border-line px-5 py-3">
          <div className="flex items-center gap-2 rounded-lg border border-line bg-mist/50 px-3">
            <Search className="size-3.5 text-ink-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Buscar término…"
              className="h-9 w-full bg-transparent text-[13px] outline-none placeholder:text-ink-400"
            />
          </div>
        </div>
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {lista.map((g) => (
            <div key={g.termino} className="border-b border-line/60 py-3 last:border-0">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-[13.5px] font-semibold text-ink">{g.termino}</h3>
                <span className="shrink-0 font-mono text-[9.5px] uppercase tracking-wider text-ink-400">{g.categoria}</span>
              </div>
              <p className="mt-1 text-[12.5px] leading-relaxed text-body">{g.definicion}</p>
            </div>
          ))}
          {lista.length === 0 && <p className="text-sm text-body">Sin coincidencias.</p>}
        </div>
      </aside>
    </div>
  );
}

/* ── Recorrido guiado ────────────────────────────────────────── */

function Recorrido({ abierto, cerrar }: { abierto: boolean; cerrar: () => void }) {
  const [i, setI] = useState(0);
  const navigate = useNavigate();
  const est = estaciones[i];

  const ir = (n: number) => {
    const s = Math.max(0, Math.min(n, estaciones.length - 1));
    setI(s);
    navigate(estaciones[s].ruta);
    window.setTimeout(() => {
      const a = estaciones[s].ancla;
      if (a) document.getElementById(a)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 150);
  };

  if (!abierto) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/20 bg-ink text-white shadow-[0_-8px_30px_rgba(16,43,70,0.18)] no-print">
      <div className="page-shell py-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/25 font-mono text-xs font-bold text-gold">
              {est.numero}/{estaciones.length}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-semibold">{est.titulo}</p>
              <p className="truncate text-[11px] text-white/55">
                {est.duracion} · {est.foco}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => ir(i - 1)}
              disabled={i === 0}
              className="flex items-center gap-1 rounded-md border border-white/20 px-2.5 py-1.5 text-[11.5px] font-medium transition hover:bg-white/10 disabled:opacity-30"
            >
              <ArrowLeft className="size-3.5" /> Anterior
            </button>
            <button
              onClick={() => ir(i + 1)}
              disabled={i === estaciones.length - 1}
              className="flex items-center gap-1 rounded-md bg-gold px-3 py-1.5 text-[11.5px] font-semibold text-ink transition hover:bg-gold-100 disabled:opacity-30"
            >
              Siguiente <ArrowRight className="size-3.5" />
            </button>
            <button onClick={cerrar} className="rounded-md p-1.5 text-white/60 hover:bg-white/10 hover:text-white" aria-label="Salir del recorrido">
              <X className="size-4" />
            </button>
          </div>
        </div>
        <details className="group mt-2">
          <summary className="cursor-pointer list-none text-[11px] font-medium uppercase tracking-wider text-gold/80 hover:text-gold">
            Qué decir en esta estación
          </summary>
          <p className="mt-2 max-w-4xl border-l-2 border-gold/40 pl-3 text-[12.5px] leading-relaxed text-white/80">
            {est.queDecir}
          </p>
        </details>
      </div>
    </div>
  );
}

/* ── Layout ──────────────────────────────────────────────────── */

export default function Layout() {
  const [buscador, setBuscador] = useState(false);
  const [glosario, setGlosario] = useState(false);
  const [recorrido, setRecorrido] = useState(false);
  const [menu, setMenu] = useState(false);
  const [progreso, setProgreso] = useState(0);
  const location = useLocation();
  const validacion = useMemo(() => resumenValidacion(), []);

  useEffect(() => {
    if (!location.hash) window.scrollTo(0, 0);
    setMenu(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setBuscador(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setProgreso(max > 0 ? (h.scrollTop / max) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  const nav = [
    { ruta: '/', nombre: 'Inicio' },
    ...capas.map((c) => ({ ruta: c.ruta, nombre: c.nombre })),
    { ruta: '/prototipo', nombre: 'Prototipo' },
    { ruta: '/metodo', nombre: 'Método' },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <div className="fixed inset-x-0 top-0 z-[60] h-0.5 bg-transparent no-print">
        <div className="h-full bg-gold transition-[width] duration-150" style={{ width: `${progreso}%` }} />
      </div>

      <header className="sticky top-0 z-30 border-b border-line bg-white/95 backdrop-blur no-print">
        <div className="border-b border-line/70 bg-mist/60">
          <div className="page-shell flex h-8 items-center justify-between text-[10.5px] font-medium uppercase tracking-wider text-ink-400">
            <span>
              {institucional.universidad} · {institucional.seccional}
            </span>
            <span className="hidden sm:inline">{institucional.asignatura} · {institucional.periodo}</span>
          </div>
        </div>
        <div className="page-shell flex h-16 items-center justify-between gap-4">
          <Marca compacto />
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setBuscador(true)}
              className="flex items-center gap-2 rounded-lg border border-line px-2.5 py-2 text-[12px] font-medium text-ink-600 transition hover:border-ink-400 hover:text-ink"
              aria-label="Buscar"
            >
              <Search className="size-4" />
              <span className="hidden lg:inline">Buscar</span>
              <kbd className="hidden rounded border border-line bg-mist px-1 py-0.5 font-mono text-[9px] text-ink-400 lg:inline">
                ⌘K
              </kbd>
            </button>
            <button
              onClick={() => setRecorrido(true)}
              className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-2 text-[12px] font-medium transition ${
                recorrido
                  ? 'border-gold bg-gold-50 text-[#8a6415]'
                  : 'border-line text-ink-600 hover:border-ink-400 hover:text-ink'
              }`}
            >
              <Sparkles className="size-4" />
              <span className="hidden md:inline">Recorrido</span>
            </button>
            <button
              onClick={() => setGlosario(true)}
              className="flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-2 text-[12px] font-medium text-ink-600 transition hover:border-ink-400 hover:text-ink"
            >
              <BookOpen className="size-4" />
              <span className="hidden md:inline">Glosario</span>
            </button>
            <button
              onClick={() => window.print()}
              className="hidden items-center gap-1.5 rounded-lg border border-line px-2.5 py-2 text-[12px] font-medium text-ink-600 transition hover:border-ink-400 hover:text-ink sm:flex"
              aria-label="Imprimir"
            >
              <Printer className="size-4" />
            </button>
            <button
              onClick={() => setMenu((m) => !m)}
              className="rounded-lg border border-line p-2 text-ink-600 lg:hidden"
              aria-label="Menú"
            >
              <Menu className="size-4" />
            </button>
          </div>
        </div>
        <nav className="hidden border-t border-line/70 lg:block">
          <div className="page-shell flex items-stretch gap-0.5 overflow-x-auto no-scrollbar">
            {nav.map((n) => (
              <NavLink
                key={n.ruta}
                to={n.ruta}
                end={n.ruta === '/'}
                className={({ isActive }) =>
                  `relative whitespace-nowrap px-3 py-2.5 text-[12.5px] font-medium transition ${
                    isActive ? 'text-ink' : 'text-ink-400 hover:text-ink-600'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {n.nombre}
                    <span
                      className={`absolute inset-x-2.5 bottom-0 h-[2px] rounded-full transition ${
                        isActive ? 'bg-gold' : 'bg-transparent'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </nav>
        {menu && (
          <nav className="border-t border-line bg-white lg:hidden">
            <div className="page-shell grid grid-cols-2 gap-1 py-3">
              {nav.map((n) => (
                <NavLink
                  key={n.ruta}
                  to={n.ruta}
                  end={n.ruta === '/'}
                  className={({ isActive }) =>
                    `rounded-md px-3 py-2 text-[13px] font-medium ${
                      isActive ? 'bg-mist text-ink' : 'text-ink-600'
                    }`
                  }
                >
                  {n.nombre}
                </NavLink>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="mt-16 border-t border-ink/10 bg-ink text-white no-print">
        <div className="page-shell grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-[9px] border border-white/15">
                <svg viewBox="0 0 32 32" className="size-6" aria-hidden="true">
                  <path d="M9 7v14h11" fill="none" stroke="#087E8B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M14 12h9" fill="none" stroke="#EAAE42" strokeWidth="2.4" strokeLinecap="round" />
                  <circle cx="23" cy="12" r="2.4" fill="#EAAE42" />
                </svg>
              </span>
              <div>
                <p className="text-sm font-semibold">LogiFlow Caribe</p>
                <p className="text-[11px] text-white/50">Portal de Arquitectura Empresarial</p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-[12.5px] leading-relaxed text-white/60">
              Representación digital integral de la arquitectura empresarial de una empresa ficticia de servicios
              logísticos para PYMES del Caribe colombiano. Producto académico.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-2 text-[10.5px] text-white/45">
              <CheckCircle2 className="size-3.5 text-teal" />
              Modelo validado: {validacion.errores} errores, {validacion.avisos} avisos
            </div>
          </div>

          <div>
            <p className="mb-3 text-[10.5px] font-semibold uppercase tracking-[0.15em] text-white/40">Capas</p>
            <ul className="space-y-1.5 text-[12.5px]">
              {capas.map((c) => (
                <li key={c.id}>
                  <Link to={c.ruta} className="text-white/70 transition hover:text-gold">
                    {c.nombre}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/prototipo" className="font-medium text-gold transition hover:text-white">
                  Prototipo interactivo
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="mb-3 text-[10.5px] font-semibold uppercase tracking-[0.15em] text-white/40">Transparencia</p>
            <ul className="space-y-1.5 text-[12.5px]">
              <li>
                <Link to="/declaracion-ia" className="flex items-center gap-1.5 text-white/70 transition hover:text-gold">
                  <span className="inline-block size-1.5 rounded-full bg-gold" />
                  Declaración de uso de IA
                </Link>
              </li>
              <li>
                <Link to="/metodo" className="text-white/70 transition hover:text-gold">
                  Marco y notaciones
                </Link>
              </li>
              <li>
                <button onClick={() => setGlosario(true)} className="text-white/70 transition hover:text-gold">
                  Glosario
                </button>
              </li>
              <li>
                <Link to="/trazabilidad" className="text-white/70 transition hover:text-gold">
                  Matriz de trazabilidad
                </Link>
              </li>
            </ul>
            <div className="mt-5 rounded-lg border border-white/10 p-3">
              <p className="text-[11px] font-medium text-white/70">{institucional.universidad}</p>
              <p className="text-[10.5px] text-white/45">{institucional.seccional} · {institucional.asignatura}</p>
              <p className="mt-1.5 text-[10.5px] text-white/45">Docente: {institucional.docente}</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="page-shell flex flex-col gap-2 py-4 text-[10.5px] text-white/40 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {institucional.anio} · {institucional.integrantes.join(' · ')}
            </p>
            <p>
              Arquitectura objetivo · Ninguna funcionalidad propuesta se presenta como implementada
            </p>
          </div>
        </div>
      </footer>

      <Buscador abierto={buscador} cerrar={() => setBuscador(false)} />
      <PanelGlosario abierto={glosario} cerrar={() => setGlosario(false)} />
      <Recorrido abierto={recorrido} cerrar={() => setRecorrido(false)} />
      {recorrido && <div className="h-24" aria-hidden="true" />}
    </div>
  );
}

export function EncabezadoImpresion() {
  return (
    <div className="hidden items-center justify-between border-b border-line pb-2 text-[9px] text-ink-400 print:flex">
      <span>
        {institucional.universidad} · {institucional.asignatura}
      </span>
      <span>LogiFlow Caribe · Portal de Arquitectura Empresarial</span>
      <span>{institucional.integrantes.join(' · ')}</span>
    </div>
  );
}

export function Tira({ children }: { children: ReactNode }) {
  return <div className="border-b border-line bg-white/60 py-3 text-[12px] text-body">{children}</div>;
}
