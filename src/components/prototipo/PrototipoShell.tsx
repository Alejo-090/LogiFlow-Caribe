import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Check,
  ClipboardList,
  FileText,
  RotateCcw,
  Truck,
  UserRound,
  Warehouse,
} from 'lucide-react';
import { Chip } from '@/components/ui';
import { aplicaciones } from '@/content/applications';
import { procesos } from '@/content/business';
import { entidades } from '@/content/data-model';
import { objetivos } from '@/content/strategy';
import {
  avisoPermanente,
  clientes,
  pantallas,
  roles,
  trazabilidad,
  type Movimiento,
  type PantallaId,
  type PedidoDemo,
  type RolId,
  type SolicitudInput,
  type StockItem,
} from '@/content/prototipo';

export type DemoEstado = {
  pedidos: PedidoDemo[];
  inventario: StockItem[];
  movimientos: Movimiento[];
  rol: RolId;
  pantalla: PantallaId;
  seleccionado: string;
  aviso: string | null;
};

export type DemoAcciones = {
  crearPedido: (input: SolicitudInput) => void;
  avanzar: (radicado: string) => void;
  registrarNovedad: (radicado: string, detalle: string) => void;
  cerrarNovedad: (radicado: string) => void;
  alistar: (radicado: string) => void;
  asignarTransporte: (radicado: string, transportista: string) => void;
  despachar: (radicado: string) => void;
  entregar: (radicado: string, evidencia: string) => void;
  registrarRecepcion: (sku: string, hub: string, cantidad: number) => void;
  ir: (pantalla: PantallaId, radicado?: string) => void;
  cambiarRol: (rol: RolId) => void;
  notificar: (texto: string | null) => void;
  reiniciar: () => void;
};

export type DemoProps = DemoEstado & { acciones: DemoAcciones };

const iconos: Record<PantallaId, typeof UserRound> = {
  'portal-cliente': UserRound,
  consola: ClipboardList,
  detalle: FileText,
  wms: Warehouse,
  tms: Truck,
  tablero: BarChart3,
};

/** Franja inferior que conecta la pantalla con el modelo de arquitectura. */
export function Trazabilidad({ pantalla }: { pantalla: PantallaId }) {
  const t = trazabilidad[pantalla];
  const nombreApp = (id: string) => aplicaciones.find((a) => a.id === id)?.sigla ?? id;
  const nombreProceso = (id: string) => procesos.find((p) => p.id === id)?.nombre ?? id;
  const nombreEntidad = (id: string) => entidades.find((e) => e.id === id)?.nombre ?? id;
  const tituloObjetivo = (id: string) => objetivos.find((o) => o.id === id)?.titulo ?? id;

  return (
    <aside className="mt-6 rounded-xl border border-dashed border-line bg-mist/50 p-4">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="eyebrow text-ink-400">Trazabilidad de esta pantalla</span>
        <span className="text-[11.5px] text-body">{t.nota}</span>
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-4">
        <div>
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-400">Aplicaciones</p>
          <div className="flex flex-wrap gap-1">
            {t.aplicaciones.map((id) => (
              <Chip key={id} to="/aplicaciones" tone="teal" title={nombreApp(id)}>
                {id}
              </Chip>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-400">Procesos</p>
          <div className="flex flex-wrap gap-1">
            {t.procesos.map((id) => (
              <Chip key={id} to="/negocio" title={nombreProceso(id)}>
                {id}
              </Chip>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-400">Entidades</p>
          <div className="flex flex-wrap gap-1">
            {t.entidades.map((id) => (
              <Chip key={id} to="/informacion" title={nombreEntidad(id)}>
                {id}
              </Chip>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-ink-400">Objetivos</p>
          <div className="flex flex-wrap gap-1">
            {t.objetivos.map((id) => (
              <Chip key={id} to="/estrategia" tone="gold" title={tituloObjetivo(id)}>
                {id}
              </Chip>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}

export default function PrototipoShell({
  acciones,
  pedidos,
  rol,
  pantalla,
  aviso,
  children,
}: DemoProps & { children: ReactNode }) {
  const rolActivo = roles.find((r) => r.id === rol)!;
  const pantallaActiva = pantallas.find((p) => p.id === pantalla)!;
  const nuevos = pedidos.length - 5;

  return (
    <>
      <header className="relative overflow-hidden border-b border-line bg-ink text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.13]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.4) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />
        <div className="page-shell relative py-10 lg:py-14">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/55">
              Demostración · arquitectura objetivo
            </span>
            <span className="rounded-full border border-gold/60 bg-gold/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-gold">
              Propuesto · no implementado
            </span>
          </div>
          <h1 className="mt-4 max-w-4xl text-3xl font-semibold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.65rem]">
            La arquitectura objetivo, en funcionamiento
          </h1>
          <p className="lead mt-5 max-w-3xl text-white/70">
            Seis pantallas que muestran cómo se comportaría la plataforma propuesta: una sola versión del pedido,
            inventario bajo control, transporte coordinado y trazabilidad visible. Los datos son ficticios y el estado
            se reinicia al recargar la página.
          </p>
          <div className="mt-7 flex flex-wrap gap-2 text-[11px] text-white/60">
            <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5">
              {clientes.length} clientes simulados
            </span>
            <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5">
              {pedidos.length} pedidos en la sesión
            </span>
            <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1.5">
              {nuevos > 0 ? `+${nuevos} solicitudes nuevas` : 'sin solicitudes nuevas'}
            </span>
          </div>
        </div>
      </header>

      <div className="page-shell py-8 lg:py-10">
        <div className="mb-5 flex flex-col gap-3 rounded-xl border border-gold/50 bg-gold-50 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.11em] text-[#8a6415]">
            <span className="inline-block size-2 shrink-0 rounded-full bg-gold" />
            {avisoPermanente}
          </p>
          <button
            type="button"
            onClick={acciones.reiniciar}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-gold/60 bg-white px-3 py-2 text-[12px] font-semibold text-[#8a6415] transition hover:bg-gold-50"
          >
            <RotateCcw className="size-3.5" />
            Reiniciar demostración
          </button>
        </div>

        {aviso && (
          <div
            role="status"
            className="mb-4 flex flex-wrap items-center gap-3 rounded-lg border border-teal/30 bg-teal-50 px-4 py-3 text-[12px] leading-relaxed text-teal-700"
          >
            <Check className="size-4 shrink-0" />
            <span className="flex-1">{aviso}</span>
            <button
              type="button"
              onClick={() => acciones.notificar(null)}
              className="text-[11px] font-semibold text-teal-700 underline underline-offset-2"
            >
              Cerrar
            </button>
          </div>
        )}

        <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_2px_24px_rgba(16,43,70,0.06)]">
          <div className="border-b border-line bg-mist/50 p-4 lg:p-5">
            <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
              <div>
                <p className="eyebrow text-ink-400">Espacio de trabajo</p>
                <p className="mt-1 text-[15px] font-semibold text-ink">
                  {pantallaActiva.nombre}
                  <span className="ml-2 text-[12px] font-normal text-ink-400">{pantallaActiva.descripcion}</span>
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Seleccionar rol">
                <span className="mr-1 text-[10px] font-semibold uppercase tracking-wider text-ink-400">Simular como</span>
                {roles.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => acciones.cambiarRol(r.id)}
                    title={`${r.actor} · ${r.descripcion}`}
                    className={`rounded-lg border px-3 py-1.5 text-[11.5px] font-medium transition ${
                      rol === r.id
                        ? 'border-ink bg-ink text-white'
                        : 'border-line bg-white text-ink-600 hover:border-ink-400'
                    }`}
                  >
                    {r.nombre}
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-2 text-[11.5px] text-body">
              Rol activo: <strong className="text-ink">{rolActivo.nombre}</strong> ({rolActivo.actor}) · {rolActivo.descripcion}
            </p>
          </div>

          <nav className="flex gap-1 overflow-x-auto border-b border-line bg-white px-3 py-2 no-scrollbar" aria-label="Pantallas del prototipo">
            {pantallas.map((p) => {
              const Icono = iconos[p.id];
              const activa = pantalla === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => acciones.ir(p.id)}
                  aria-current={activa ? 'page' : undefined}
                  className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-[12px] font-medium transition ${
                    activa ? 'bg-teal-50 text-teal-700' : 'text-ink-400 hover:bg-mist hover:text-ink'
                  }`}
                >
                  <Icono className="size-4" />
                  {p.nombre}
                </button>
              );
            })}
          </nav>

          <div className="p-4 lg:p-6">{children}</div>
        </div>

        <p className="mt-4 text-center text-[11px] leading-relaxed text-ink-400">
          Las acciones son simuladas y no persisten. Para volver al análisis:{' '}
          <Link to="/aplicaciones" className="font-medium text-teal hover:underline">
            capa Aplicaciones
          </Link>{' '}
          ·{' '}
          <Link to="/trazabilidad" className="font-medium text-teal hover:underline">
            matriz de trazabilidad
          </Link>
        </p>
      </div>
    </>
  );
}
