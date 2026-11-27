import { useState, type ReactNode } from 'react';
import {
  ArrowRight,
  Check,
  CircleAlert,
  Clock3,
  PackageCheck,
  Plus,
  Search,
  Send,
  Truck,
  Warehouse,
} from 'lucide-react';
import { Trazabilidad, type DemoProps } from './PrototipoShell';
import { brechas } from '@/content/transformation';
import { objetivos } from '@/content/strategy';
import {
  clientes,
  determinarPrioridad,
  estadosOrden,
  hubs,
  inventarioInicial,
  pedidosIniciales,
  productos,
  servicios,
  siguienteRadicado,
  transiciones,
  transportistas,
  type EstadoPedido,
  type EventoPedido,
  type Prioridad,
  type SolicitudInput,
} from '@/content/prototipo';

/* ── Piezas compartidas ──────────────────────────────────────── */

const inputClase =
  'w-full rounded-lg border border-line bg-white px-3 py-2 text-[12.5px] text-ink outline-none transition placeholder:text-ink-400/60 focus:border-teal focus:ring-2 focus:ring-teal/10';

function Panel({
  titulo,
  descripcion,
  children,
}: {
  titulo: string;
  descripcion?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-xl border border-line bg-white p-4 lg:p-5">
      <h3 className="text-[15px] font-semibold tracking-tight text-ink">{titulo}</h3>
      {descripcion && <p className="mt-1 text-[12px] leading-relaxed text-body">{descripcion}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

function Campo({ etiqueta, children }: { etiqueta: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-wider text-ink-400">
        {etiqueta}
      </span>
      {children}
    </label>
  );
}

function Boton({
  children,
  onClick,
  disabled = false,
  tono = 'primario',
  className = '',
}: {
  children: ReactNode;
  onClick: () => void;
  disabled?: boolean;
  tono?: 'primario' | 'secundario' | 'alerta' | 'oro';
  className?: string;
}) {
  const estilos = {
    primario: 'bg-ink text-white hover:bg-ink-800 disabled:bg-ink-400/40',
    secundario: 'border border-line bg-white text-ink-600 hover:border-ink-400 disabled:opacity-40',
    alerta: 'border border-transformacion/40 bg-transformacion-soft text-transformacion hover:border-transformacion disabled:opacity-40',
    oro: 'bg-gold text-ink hover:bg-gold-100 disabled:opacity-40',
  }[tono];
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-[12px] font-semibold transition disabled:cursor-not-allowed ${estilos} ${className}`}
    >
      {children}
    </button>
  );
}

function EstadoPill({ estado }: { estado: EstadoPedido }) {
  const estilos: Record<EstadoPedido, string> = {
    Registrado: 'border-line bg-mist text-ink-600',
    Validado: 'border-informacion/30 bg-informacion-soft text-informacion',
    Recolectado: 'border-teal/30 bg-teal-50 text-teal-700',
    'En HUB': 'border-aplicaciones/30 bg-aplicaciones-soft text-aplicaciones',
    Alistado: 'border-teal/30 bg-teal-50 text-teal-700',
    'En ruta': 'border-gold/50 bg-gold-50 text-[#8a6415]',
    Entregado: 'border-teal/40 bg-teal-100 text-teal-700',
    Novedad: 'border-transformacion/50 bg-transformacion-soft text-transformacion',
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10.5px] font-semibold ${estilos[estado]}`}>
      <span className="size-1.5 rounded-full bg-current" />
      {estado}
    </span>
  );
}

function PrioridadPill({ prioridad }: { prioridad: Prioridad }) {
  const clase =
    prioridad === 'Crítica'
      ? 'text-critical'
      : prioridad === 'Alta'
        ? 'text-[#8a6415]'
        : 'text-ink-400';
  return <span className={`text-[11.5px] font-semibold ${clase}`}>{prioridad}</span>;
}

function BarraEstado({ estado }: { estado: EstadoPedido }) {
  const indice = estadosOrden.indexOf(estado);
  return (
    <div className="flex flex-wrap gap-1.5">
      {estadosOrden.map((e, i) => (
        <span
          key={e}
          className={`rounded-md border px-2 py-1 text-[10px] font-medium ${
            e === estado
              ? 'border-ink bg-ink text-white'
              : i < indice
                ? 'border-teal/30 bg-teal-50 text-teal-700'
                : 'border-line bg-mist/60 text-ink-400'
          }`}
        >
          {e}
        </span>
      ))}
    </div>
  );
}

function LineaTiempo({ eventos }: { eventos: EventoPedido[] }) {
  return (
    <ol className="relative space-y-4 border-l border-line pl-5">
      {eventos.map((e) => (
        <li key={e.id} className="relative">
          <span
            className={`absolute -left-[24px] top-1 size-3 rounded-full border-2 border-white ${
              e.tipo === 'alerta' ? 'bg-transformacion' : e.tipo === 'info' ? 'bg-ink-400' : 'bg-teal'
            }`}
          />
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
            <p className="text-[12.5px] font-semibold text-ink">{e.titulo}</p>
            <time className="font-mono text-[10px] text-ink-400">{e.fecha}</time>
          </div>
          <p className="mt-0.5 text-[11.5px] leading-relaxed text-body">{e.detalle}</p>
          <p className="mt-1 text-[10.5px] text-ink-400">Responsable: {e.responsable}</p>
        </li>
      ))}
    </ol>
  );
}

function TablaDemo({ cabeceras, children }: { cabeceras: string[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-line">
      <table className="w-full min-w-[560px] border-collapse text-left text-[12px]">
        <thead>
          <tr className="bg-mist/70">
            {cabeceras.map((c) => (
              <th key={c} className="border-b border-line px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-ink-400">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

function celda(): string {
  return 'border-b border-line/70 px-3 py-2 align-top text-body';
}

/* ── 1. Portal del cliente ───────────────────────────────────── */

function PortalCliente({ pedidos, acciones }: DemoProps) {
  const [clienteId, setClienteId] = useState(clientes[0].id);
  const [servicio, setServicio] = useState(servicios[0]);
  const [origen, setOrigen] = useState('');
  const [destino, setDestino] = useState('');
  const [prioridad, setPrioridad] = useState<Prioridad>('Normal');
  const [peso, setPeso] = useState('');
  const [fecha, setFecha] = useState('2026-11-30');
  const [lineas, setLineas] = useState([{ sku: productos[0].sku, cantidad: 1 }]);
  const [consulta, setConsulta] = useState('');
  const [consultado, setConsultado] = useState<string | null>(null);

  const radicadoNuevo = siguienteRadicado(pedidos.length);
  const encontrado = pedidos.find((p) => p.radicado === consultado?.trim().toUpperCase());
  const mios = pedidos.filter((p) => p.clienteId === clienteId);

  function enviar() {
    if (!origen.trim() || !destino.trim() || !(Number(peso) > 0) || lineas.length === 0) {
      acciones.notificar('Complete origen, destino, peso y al menos una línea antes de enviar.');
      return;
    }
    const input: SolicitudInput = {
      clienteId,
      servicio,
      origen: origen.trim(),
      destino: destino.trim(),
      prioridad,
      pesoKg: Number(peso),
      fechaCompromiso: fecha,
      lineas: lineas.filter((l) => l.cantidad > 0),
    };
    acciones.crearPedido(input);
    setConsultado(radicadoNuevo);
    setConsulta(radicadoNuevo);
    setOrigen('');
    setDestino('');
    setPeso('');
    setLineas([{ sku: productos[0].sku, cantidad: 1 }]);
    acciones.notificar(`Solicitud ${radicadoNuevo} radicada. El OMS ya es dueño del pedido.`);
  }

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <Panel
          titulo="Nueva solicitud de servicio"
          descripcion="El formulario crea un pedido en el OMS. El número de radicado es generado por la simulación; no se envía información a ningún servidor."
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <Campo etiqueta="Cliente">
              <select className={inputClase} value={clienteId} onChange={(e) => setClienteId(e.target.value)}>
                {clientes.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre}
                  </option>
                ))}
              </select>
            </Campo>
            <Campo etiqueta="Tipo de servicio">
              <select className={inputClase} value={servicio} onChange={(e) => setServicio(e.target.value)}>
                {servicios.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Campo>
            <Campo etiqueta="Origen de recolección">
              <input className={inputClase} value={origen} onChange={(e) => setOrigen(e.target.value)} placeholder="Dirección y ciudad" />
            </Campo>
            <Campo etiqueta="Destino de entrega">
              <input className={inputClase} value={destino} onChange={(e) => setDestino(e.target.value)} placeholder="Dirección y ciudad" />
            </Campo>
            <Campo etiqueta="Peso total (kg)">
              <input className={inputClase} type="number" min="0" value={peso} onChange={(e) => setPeso(e.target.value)} placeholder="Ej. 480" />
            </Campo>
            <Campo etiqueta="Fecha compromiso">
              <input className={inputClase} type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
            </Campo>
            <Campo etiqueta="Prioridad">
              <select className={inputClase} value={prioridad} onChange={(e) => setPrioridad(e.target.value as Prioridad)}>
                <option>Normal</option>
                <option>Alta</option>
                <option>Crítica</option>
              </select>
            </Campo>
            <div className="flex items-end">
              <div className="rounded-lg border border-line bg-mist/60 px-3 py-2 text-[11px] leading-relaxed text-body">
                Radicado que se asignará: <strong className="font-mono text-ink">{radicadoNuevo}</strong>
              </div>
            </div>
          </div>

          <div className="mt-4">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-[10.5px] font-semibold uppercase tracking-wider text-ink-400">Líneas de la solicitud</p>
              <button
                type="button"
                onClick={() => setLineas((l) => [...l, { sku: productos[0].sku, cantidad: 1 }])}
                className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-teal hover:underline"
              >
                <Plus className="size-3.5" /> Agregar línea
              </button>
            </div>
            <div className="space-y-2">
              {lineas.map((linea, i) => (
                <div key={i} className="flex gap-2">
                  <select
                    className={inputClase}
                    value={linea.sku}
                    onChange={(e) => setLineas((l) => l.map((x, j) => (j === i ? { ...x, sku: e.target.value } : x)))}
                  >
                    {productos.map((p) => (
                      <option key={p.sku} value={p.sku}>
                        {p.sku} · {p.descripcion}
                      </option>
                    ))}
                  </select>
                  <input
                    className={`${inputClase} w-24 shrink-0`}
                    type="number"
                    min="1"
                    value={linea.cantidad}
                    onChange={(e) => setLineas((l) => l.map((x, j) => (j === i ? { ...x, cantidad: Number(e.target.value) } : x)))}
                  />
                  <button
                    type="button"
                    onClick={() => setLineas((l) => l.filter((_, j) => j !== i))}
                    className="shrink-0 rounded-lg border border-line px-2.5 text-[11px] text-ink-400 hover:border-transformacion hover:text-transformacion"
                    aria-label="Quitar línea"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Boton onClick={enviar}>
              <Send className="size-3.5" /> Radicar solicitud
            </Boton>
            <span className="text-[11px] text-ink-400">La solicitud queda en estado Registrado.</span>
          </div>
        </Panel>

        <div className="space-y-5">
          <Panel
            titulo="Seguimiento por radicado"
            descripcion="Consulte un pedido con el número que aparece en la confirmación o en la lista de pedidos del cliente."
          >
            <div className="flex gap-2">
              <input
                className={inputClase}
                value={consulta}
                onChange={(e) => setConsulta(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && setConsultado(consulta.trim().toUpperCase())}
                placeholder="LF-2026-0142"
              />
              <Boton onClick={() => setConsultado(consulta.trim().toUpperCase())}>
                <Search className="size-3.5" /> Consultar
              </Boton>
            </div>
            {consultado && !encontrado && (
              <p className="mt-3 rounded-lg border border-transformacion/30 bg-transformacion-soft p-3 text-[12px] text-transformacion">
                No hay un pedido con el radicado «{consultado}» en esta sesión.
              </p>
            )}
            {encontrado && (
              <div className="mt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-[12px] font-semibold text-ink">{encontrado.radicado}</p>
                  <EstadoPill estado={encontrado.estado} />
                </div>
                <p className="mt-1 text-[11.5px] text-body">
                  {encontrado.servicio} · entrega comprometida el {encontrado.fechaCompromiso}
                </p>
                <div className="mt-4">
                  <LineaTiempo eventos={encontrado.eventos} />
                </div>
                <button
                  type="button"
                  onClick={() => acciones.ir('detalle', encontrado.radicado)}
                  className="mt-4 inline-flex items-center gap-1.5 text-[12px] font-semibold text-teal hover:underline"
                >
                  Abrir detalle del pedido <ArrowRight className="size-3.5" />
                </button>
              </div>
            )}
          </Panel>

          <Panel titulo={`Pedidos de ${clientes.find((c) => c.id === clienteId)?.nombre}`} descripcion="Solo pedidos del cliente seleccionado en el formulario.">
            {mios.length === 0 ? (
              <p className="text-[12px] text-body">Este cliente no tiene pedidos registrados en la sesión.</p>
            ) : (
              <ul className="space-y-2">
                {mios.map((p) => (
                  <li key={p.radicado}>
                    <button
                      type="button"
                      onClick={() => {
                        setConsulta(p.radicado);
                        setConsultado(p.radicado);
                      }}
                      className="flex w-full items-center justify-between gap-3 rounded-lg border border-line px-3 py-2 text-left transition hover:border-teal"
                    >
                      <span className="font-mono text-[11.5px] text-ink">{p.radicado}</span>
                      <EstadoPill estado={p.estado} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
      </div>
      <Trazabilidad pantalla="portal-cliente" />
    </>
  );
}

/* ── 2. Consola operativa ────────────────────────────────────── */

function Consola({ pedidos, acciones }: DemoProps) {
  const [q, setQ] = useState('');
  const [estado, setEstado] = useState<'Todos' | EstadoPedido>('Todos');
  const [prioridad, setPrioridad] = useState<'Todas' | Prioridad>('Todas');

  const filtrados = pedidos.filter((p) => {
    const texto = `${p.radicado} ${p.cliente} ${p.transportadora ?? ''} ${p.destino}`.toLowerCase();
    return (
      texto.includes(q.toLowerCase()) &&
      (estado === 'Todos' || p.estado === estado) &&
      (prioridad === 'Todas' || p.prioridad === prioridad)
    );
  });
  const entregados = pedidos.filter((p) => p.estado === 'Entregado').length;
  const novedades = pedidos.filter((p) => p.estado === 'Novedad').length;
  const sinTransporte = pedidos.filter((p) => !p.transportadora && p.estado !== 'Registrado').length;
  const eventos = pedidos.reduce((n, p) => n + p.eventos.length, 0);

  return (
    <>
      <div className="mb-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Pedidos en la sesión', String(pedidos.length), 'Una sola versión en el OMS'],
          ['Entregados', String(entregados), 'Estado final verificado'],
          ['Novedades abiertas', String(novedades), 'Requieren atención del analista'],
          ['Eventos registrados', String(eventos), 'Base de la trazabilidad'],
        ].map(([etiqueta, valor, nota]) => (
          <div key={etiqueta} className="rounded-xl border border-line bg-white p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-400">{etiqueta}</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums tracking-tight text-ink">{valor}</p>
            <p className="mt-1 text-[11px] text-body/80">{nota}</p>
          </div>
        ))}
      </div>

      {(novedades > 0 || sinTransporte > 0) && (
        <div className="mb-5 rounded-xl border border-transformacion/30 bg-transformacion-soft/60 p-4">
          <p className="flex items-center gap-2 text-[12px] font-semibold text-transformacion">
            <CircleAlert className="size-4" /> Alertas de la operación
          </p>
          <ul className="mt-2 grid gap-1.5 text-[11.5px] text-body sm:grid-cols-2">
            {pedidos
              .filter((p) => p.estado === 'Novedad')
              .map((p) => (
                <li key={p.radicado}>
                  <strong className="font-mono text-ink">{p.radicado}</strong> · {p.novedad}
                </li>
              ))}
            {pedidos
              .filter((p) => !p.transportadora && p.estado !== 'Registrado')
              .map((p) => (
                <li key={p.radicado}>
                  <strong className="font-mono text-ink">{p.radicado}</strong> · sin transportadora asignada
                </li>
              ))}
          </ul>
        </div>
      )}

      <Panel titulo="Bandeja de pedidos" descripcion="Filtre por radicado, cliente, transportadora o destino. Al abrir un pedido se carga su detalle en el OMS.">
        <div className="mb-4 grid gap-2 sm:grid-cols-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 size-3.5 text-ink-400" />
            <input className={`${inputClase} pl-8`} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar pedido o cliente" />
          </div>
          <select className={inputClase} value={estado} onChange={(e) => setEstado(e.target.value as 'Todos' | EstadoPedido)}>
            <option>Todos</option>
            {estadosOrden.map((e) => (
              <option key={e}>{e}</option>
            ))}
            <option>Novedad</option>
          </select>
          <select className={inputClase} value={prioridad} onChange={(e) => setPrioridad(e.target.value as 'Todas' | Prioridad)}>
            <option>Todas</option>
            <option>Normal</option>
            <option>Alta</option>
            <option>Crítica</option>
          </select>
        </div>
        <TablaDemo cabeceras={['Radicado', 'Cliente', 'Estado', 'Prioridad', 'Compromiso', 'Transportadora', 'Eventos']}>
          {filtrados.length === 0 ? (
            <tr>
              <td colSpan={7} className={`${celda()} py-6 text-center`}>
                No hay pedidos que coincidan con los filtros.
              </td>
            </tr>
          ) : (
            filtrados.map((p) => {
              const riesgo = determinarPrioridad(p.estado, p.fechaEntrega, p.fechaCompromiso);
              return (
                <tr
                  key={p.radicado}
                  onClick={() => acciones.ir('detalle', p.radicado)}
                  className="cursor-pointer transition hover:bg-teal-50/50"
                >
                  <td className={`${celda()} font-mono font-semibold text-ink`}>{p.radicado}</td>
                  <td className={celda()}>{p.cliente}</td>
                  <td className={celda()}>
                    <EstadoPill estado={p.estado} />
                    {riesgo === 'alerta' && <span className="ml-1.5 text-[10px] font-semibold text-critical">Revisar</span>}
                  </td>
                  <td className={celda()}>
                    <PrioridadPill prioridad={p.prioridad} />
                  </td>
                  <td className={`${celda()} tabular-nums`}>{p.fechaCompromiso}</td>
                  <td className={celda()}>{p.transportadora ?? <span className="text-ink-400">Por asignar</span>}</td>
                  <td className={`${celda()} tabular-nums`}>{p.eventos.length}</td>
                </tr>
              );
            })
          )}
        </TablaDemo>
        <p className="mt-3 text-[11px] text-ink-400">
          {filtrados.length} de {pedidos.length} pedidos · {sinTransporte} sin transportadora asignada
        </p>
      </Panel>
      <Trazabilidad pantalla="consola" />
    </>
  );
}

/* ── 3. Detalle del pedido · OMS ─────────────────────────────── */

function Detalle({ pedidos, seleccionado, acciones }: DemoProps) {
  const pedido = pedidos.find((p) => p.radicado === seleccionado) ?? pedidos[0];
  const [novedadTexto, setNovedadTexto] = useState('');
  const siguiente = transiciones[pedido.estado];

  function avanzar() {
    acciones.avanzar(pedido.radicado);
    acciones.notificar(`El pedido ${pedido.radicado} avanzó a «${siguiente}» y se registró el evento correspondiente.`);
  }

  return (
    <>
      <Panel
        titulo="Pedido en el OMS"
        descripcion="El OMS es dueño del pedido. Cada transición de estado genera un evento con fecha, responsable y evidencia."
      >
        <div className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <Campo etiqueta="Seleccionar pedido">
            <select className={inputClase} value={pedido.radicado} onChange={(e) => acciones.ir('detalle', e.target.value)}>
              {pedidos.map((p) => (
                <option key={p.radicado} value={p.radicado}>
                  {p.radicado} · {p.cliente}
                </option>
              ))}
            </select>
          </Campo>
          <div className="flex flex-col justify-end">
            <p className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-ink-400">Estado actual</p>
            <EstadoPill estado={pedido.estado} />
          </div>
          <div className="flex flex-col justify-end">
            <p className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-ink-400">Prioridad</p>
            <PrioridadPill prioridad={pedido.prioridad} />
          </div>
          <div className="flex flex-col justify-end">
            <p className="mb-1.5 text-[10.5px] font-semibold uppercase tracking-wider text-ink-400">Entrega comprometida</p>
            <p className="text-[12.5px] font-semibold tabular-nums text-ink">{pedido.fechaCompromiso}</p>
          </div>
        </div>

        <div className="grid gap-3 rounded-lg border border-line bg-mist/40 p-4 text-[12px] text-body sm:grid-cols-2">
          <p><strong className="text-ink">Cliente:</strong> {pedido.cliente}</p>
          <p><strong className="text-ink">Servicio:</strong> {pedido.servicio}</p>
          <p><strong className="text-ink">Origen:</strong> {pedido.origen}</p>
          <p><strong className="text-ink">Destino:</strong> {pedido.destino}</p>
          <p><strong className="text-ink">Peso:</strong> {pedido.pesoKg} kg</p>
          <p><strong className="text-ink">HUB:</strong> {pedido.hub}</p>
        </div>

        <div className="mt-4">
          <p className="mb-2 text-[10.5px] font-semibold uppercase tracking-wider text-ink-400">Ciclo de vida</p>
          <BarraEstado estado={pedido.estado} />
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <Boton onClick={avanzar} disabled={!siguiente}>
            <ArrowRight className="size-3.5" />
            {siguiente ? `Avanzar a ${siguiente}` : 'Ciclo finalizado'}
          </Boton>
          <Boton tono="secundario" onClick={() => acciones.ir('wms', pedido.radicado)}>
            <Warehouse className="size-3.5" /> Ver en WMS
          </Boton>
          <Boton tono="secundario" onClick={() => acciones.ir('tms', pedido.radicado)}>
            <Truck className="size-3.5" /> Ver en TMS
          </Boton>
        </div>
      </Panel>

      <div className="mt-5 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <Panel titulo="Líneas del pedido" descripcion="EN-15 DetallePedido resuelve la relación Pedido–Producto.">
          <TablaDemo cabeceras={['SKU', 'Producto', 'Solicitado', 'Alistado']}>
            {pedido.lineas.map((l) => (
              <tr key={l.sku}>
                <td className={`${celda()} font-mono text-ink`}>{l.sku}</td>
                <td className={celda()}>{l.descripcion}</td>
                <td className={`${celda()} tabular-nums`}>{l.cantidad}</td>
                <td className={`${celda()} tabular-nums`}>
                  {l.alistadas}
                  {l.alistadas < l.cantidad && <span className="ml-1 text-[10px] text-ink-400">/ {l.cantidad}</span>}
                </td>
              </tr>
            ))}
          </TablaDemo>
          <p className="mt-3 text-[11px] text-body">
            Transportadora: <strong className="text-ink">{pedido.transportadora ?? 'Por asignar'}</strong>
            {pedido.vehiculo && <> · Vehículo <strong className="text-ink">{pedido.vehiculo}</strong></>}
            {pedido.evidencia && <> · Evidencia: {pedido.evidencia}</>}
          </p>
        </Panel>

        <Panel titulo="Trazabilidad · EN-12 Seguimiento" descripcion="La línea de tiempo se alimenta de eventos, no de un estado editado manualmente.">
          <LineaTiempo eventos={pedido.eventos} />

          {pedido.novedad ? (
            <div className="mt-5 rounded-lg border border-transformacion/30 bg-transformacion-soft p-3">
              <p className="flex items-center gap-2 text-[12px] font-semibold text-transformacion">
                <CircleAlert className="size-4" /> Novedad abierta
              </p>
              <p className="mt-1 text-[11.5px] text-body">{pedido.novedad}</p>
              <div className="mt-3">
                <Boton tono="alerta" onClick={() => acciones.cerrarNovedad(pedido.radicado)}>
                  <Check className="size-3.5" /> Cerrar novedad
                </Boton>
              </div>
            </div>
          ) : (
            <div className="mt-5 border-t border-line pt-4">
              <Campo etiqueta="Registrar una novedad (PA-04)">
                <div className="flex gap-2">
                  <input
                    className={inputClase}
                    value={novedadTexto}
                    onChange={(e) => setNovedadTexto(e.target.value)}
                    placeholder="Describa el incidente y su impacto"
                  />
                  <Boton
                    tono="secundario"
                    onClick={() => {
                      if (!novedadTexto.trim()) return;
                      acciones.registrarNovedad(pedido.radicado, novedadTexto.trim());
                      setNovedadTexto('');
                      acciones.notificar(`Novedad registrada en ${pedido.radicado}.`);
                    }}
                  >
                    Registrar
                  </Boton>
                </div>
              </Campo>
            </div>
          )}
        </Panel>
      </div>
      <Trazabilidad pantalla="detalle" />
    </>
  );
}

/* ── 4. Inventario · WMS ─────────────────────────────────────── */

function Wms({ pedidos, inventario, movimientos, acciones }: DemoProps) {
  const [sku, setSku] = useState(productos[0].sku);
  const [hub, setHub] = useState(hubs[0].nombre);
  const [cantidad, setCantidad] = useState('');
  const porAlistar = pedidos.filter((p) => p.estado === 'En HUB' && p.lineas.some((l) => l.alistadas < l.cantidad));
  const alertas = inventario.filter((i) => i.disponible < i.minimo);

  function recibir() {
    const n = Number(cantidad);
    if (!(n > 0)) {
      acciones.notificar('La cantidad de la recepción debe ser mayor que cero.');
      return;
    }
    acciones.registrarRecepcion(sku, hub, n);
    setCantidad('');
    acciones.notificar(`Recepción de ${n} unidades registrada en ${hub}. El stock se actualizó en el WMS.`);
  }

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">
        <Panel titulo="Inventario por HUB" descripcion="Saldo disponible, reservado y mínimo por SKU y ubicación. El WMS es dueño de este dato.">
          <TablaDemo cabeceras={['SKU', 'Producto', 'HUB / ubicación', 'Disponible', 'Reservado', 'Mínimo']}>
            {inventario.map((i, idx) => (
              <tr key={`${i.sku}-${i.hub}-${idx}`} className={i.disponible < i.minimo ? 'bg-transformacion-soft/40' : undefined}>
                <td className={`${celda()} font-mono text-ink`}>{i.sku}</td>
                <td className={celda()}>{i.descripcion}</td>
                <td className={celda()}>{i.hub} · {i.ubicacion}</td>
                <td className={`${celda()} font-semibold tabular-nums ${i.disponible < i.minimo ? 'text-transformacion' : 'text-ink'}`}>
                  {i.disponible}
                </td>
                <td className={`${celda()} tabular-nums`}>{i.reservado}</td>
                <td className={`${celda()} tabular-nums`}>{i.minimo}</td>
              </tr>
            ))}
          </TablaDemo>
          {alertas.length > 0 && (
            <p className="mt-3 flex items-center gap-2 text-[11.5px] text-transformacion">
              <CircleAlert className="size-3.5" />
              {alertas.length} referencia(s) por debajo del stock mínimo.
            </p>
          )}
        </Panel>

        <div className="space-y-5">
          <Panel titulo="Registrar recepción" descripcion="Una recepción incrementa el saldo y deja un movimiento con responsable (EN-07).">
            <div className="space-y-3">
              <Campo etiqueta="Producto">
                <select className={inputClase} value={sku} onChange={(e) => setSku(e.target.value)}>
                  {productos.map((p) => (
                    <option key={p.sku} value={p.sku}>
                      {p.sku} · {p.descripcion}
                    </option>
                  ))}
                </select>
              </Campo>
              <Campo etiqueta="HUB de destino">
                <select className={inputClase} value={hub} onChange={(e) => setHub(e.target.value)}>
                  {hubs.map((h) => (
                    <option key={h.id}>{h.nombre}</option>
                  ))}
                </select>
              </Campo>
              <Campo etiqueta="Cantidad recibida">
                <input className={inputClase} type="number" min="1" value={cantidad} onChange={(e) => setCantidad(e.target.value)} placeholder="Ej. 40" />
              </Campo>
              <Boton onClick={recibir} className="w-full">
                <PackageCheck className="size-3.5" /> Registrar recepción
              </Boton>
            </div>
          </Panel>

          <Panel titulo="Alistamiento pendiente" descripcion="Los pedidos en HUB pasan a Alistado cuando el WMS confirma las cantidades.">
            {porAlistar.length === 0 ? (
              <p className="text-[12px] text-body">No hay pedidos pendientes de alistamiento en este momento.</p>
            ) : (
              <ul className="space-y-2">
                {porAlistar.map((p) => (
                  <li key={p.radicado} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line px-3 py-2">
                    <div>
                      <p className="font-mono text-[11.5px] font-semibold text-ink">{p.radicado}</p>
                      <p className="text-[11px] text-body">{p.cliente} · {p.lineas.length} línea(s)</p>
                    </div>
                    <Boton
                      tono="secundario"
                      onClick={() => {
                        acciones.alistar(p.radicado);
                        acciones.notificar(`Pedido ${p.radicado} alistado; el OMS pasó a «Alistado» y el stock se descontó.`);
                      }}
                    >
                      Alistar
                    </Boton>
                  </li>
                ))}
              </ul>
            )}
          </Panel>
        </div>
      </div>

      <div className="mt-5">
        <Panel titulo="Kardex de movimientos" descripcion="Cada entrada y salida queda registrada con fecha, tipo, SKU, HUB y responsable.">
          <TablaDemo cabeceras={['ID', 'Fecha', 'Tipo', 'SKU', 'HUB', 'Cantidad', 'Responsable']}>
            {movimientos
              .slice()
              .reverse()
              .map((m) => (
                <tr key={m.id}>
                  <td className={`${celda()} font-mono text-ink`}>{m.id}</td>
                  <td className={`${celda()} font-mono`}>{m.fecha}</td>
                  <td className={celda()}>{m.tipo}</td>
                  <td className={`${celda()} font-mono`}>{m.sku}</td>
                  <td className={celda()}>{m.hub}</td>
                  <td className={`${celda()} tabular-nums`}>{m.cantidad > 0 ? `+${m.cantidad}` : m.cantidad}</td>
                  <td className={celda()}>{m.responsable}</td>
                </tr>
              ))}
          </TablaDemo>
        </Panel>
      </div>
      <Trazabilidad pantalla="wms" />
    </>
  );
}

/* ── 5. Transporte · TMS ─────────────────────────────────────── */

function Tms({ pedidos, seleccionado, acciones }: DemoProps) {
  const pedido = pedidos.find((p) => p.radicado === seleccionado) ?? pedidos[0];
  const [transportistaId, setTransportistaId] = useState(transportistas[0].id);
  const [evidencia, setEvidencia] = useState('Acta firmada y registro fotográfico');
  const transportista = transportistas.find((t) => t.id === transportistaId)!;

  function asignar() {
    acciones.asignarTransporte(pedido.radicado, transportista.nombre);
    acciones.notificar(`${pedido.radicado} asignado a ${transportista.nombre} · vehículo ${transportista.vehiculos[0]}.`);
  }

  function despachar() {
    acciones.despachar(pedido.radicado);
    acciones.notificar(`Despacho de ${pedido.radicado} registrado en el TMS y en la línea de tiempo del pedido.`);
  }

  function entregar() {
    acciones.entregar(pedido.radicado, evidencia.trim() || 'Acta firmada');
    acciones.notificar(`Entrega de ${pedido.radicado} confirmada con evidencia.`);
  }

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <Panel titulo="Órdenes de transporte" descripcion="El TMS programa la asignación y controla el despacho. Transportadoras y conductores son actores externos (AC-06, AC-07).">
          <TablaDemo cabeceras={['Pedido', 'Destino', 'Transportadora', 'Vehículo', 'Ruta', 'Estado']}>
            {pedidos.map((p) => (
              <tr
                key={p.radicado}
                onClick={() => acciones.ir('tms', p.radicado)}
                className={`cursor-pointer transition hover:bg-teal-50/50 ${p.radicado === pedido.radicado ? 'bg-teal-50/60' : ''}`}
              >
                <td className={`${celda()} font-mono font-semibold text-ink`}>{p.radicado}</td>
                <td className={celda()}>{p.destino}</td>
                <td className={celda()}>{p.transportadora ?? <span className="text-ink-400">Por asignar</span>}</td>
                <td className={`${celda()} font-mono`}>{p.vehiculo ?? '—'}</td>
                <td className={celda()}>{p.ruta ?? '—'}</td>
                <td className={celda()}>
                  <EstadoPill estado={p.estado} />
                </td>
              </tr>
            ))}
          </TablaDemo>
        </Panel>

        <Panel titulo="Control de despacho" descripcion={`Pedido seleccionado: ${pedido.radicado} · ${pedido.cliente}`}>
          <div className="space-y-3">
            <Campo etiqueta="Pedido">
              <select className={inputClase} value={pedido.radicado} onChange={(e) => acciones.ir('tms', e.target.value)}>
                {pedidos.map((p) => (
                  <option key={p.radicado} value={p.radicado}>
                    {p.radicado} · {p.estado}
                  </option>
                ))}
              </select>
            </Campo>
            <Campo etiqueta="Transportadora aliada">
              <select className={inputClase} value={transportistaId} onChange={(e) => setTransportistaId(e.target.value)}>
                {transportistas.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.nombre} · {t.vehiculos.join(', ')}
                  </option>
                ))}
              </select>
            </Campo>
            <div className="flex flex-wrap gap-2">
              <Boton onClick={asignar} disabled={!!pedido.transportadora || pedido.estado === 'Entregado'}>
                <Truck className="size-3.5" /> Asignar transportadora
              </Boton>
              <Boton tono="oro" onClick={despachar} disabled={pedido.estado !== 'Alistado'}>
                <Send className="size-3.5" /> Marcar despacho
              </Boton>
            </div>
            <Campo etiqueta="Evidencia de entrega">
              <input className={inputClase} value={evidencia} onChange={(e) => setEvidencia(e.target.value)} />
            </Campo>
            <Boton tono="secundario" onClick={entregar} disabled={pedido.estado !== 'En ruta'} className="w-full">
              <Check className="size-3.5" /> Registrar entrega
            </Boton>
            <p className="flex items-start gap-2 rounded-lg border border-line bg-mist/50 p-3 text-[11px] leading-relaxed text-body">
              <Clock3 className="mt-0.5 size-3.5 shrink-0 text-ink-400" />
              La entrega registra fecha real y evidencia. No se construye un optimizador de rutas en el horizonte del modelo.
            </p>
          </div>
        </Panel>
      </div>
      <Trazabilidad pantalla="tms" />
    </>
  );
}

/* ── 6. Tablero directivo ────────────────────────────────────── */

function Tablero({ pedidos }: DemoProps) {
  const total = pedidos.length;
  const entregados = pedidos.filter((p) => p.estado === 'Entregado');
  const aTiempo = entregados.filter((p) => !p.fechaEntrega || !p.fechaCompromiso || p.fechaEntrega <= p.fechaCompromiso).length;
  const novedades = pedidos.filter((p) => p.estado === 'Novedad');
  const conTraza = pedidos.filter((p) => p.eventos.length >= 5).length;
  const eventos = pedidos.reduce((n, p) => n + p.eventos.length, 0);
  const porcentaje = total ? Math.round((conTraza / total) * 100) : 0;

  const valorSimulado: Record<string, string> = {
    'OE-01': `${entregados.length} entrega(s) verificada(s) en la demo`,
    'OE-02': `${total} pedido(s) gestionado(s) en la plataforma simulada`,
    'OE-03': `${porcentaje} % de pedidos con 5 o más eventos`,
    'OE-04': `${aTiempo} entrega(s) dentro de la ventana comprometida`,
    'OE-05': `${clientes.length} clientes simulados · sin altas nuevas`,
  };

  const conteos = estadosOrden.map((e) => ({ estado: e, n: pedidos.filter((p) => p.estado === e).length }));

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {[
          ['Pedidos', String(total), 'Sesión actual'],
          ['Entregas a tiempo', String(aTiempo), 'Fecha real vs. compromiso'],
          ['Eventos', String(eventos), 'EN-12 Seguimiento'],
          ['Trazabilidad completa', `${porcentaje} %`, 'Pedidos con ≥ 5 eventos'],
          ['Novedades abiertas', String(novedades.length), 'EN-13 Novedad'],
        ].map(([etiqueta, valor, nota]) => (
          <div key={etiqueta} className="rounded-xl border border-line bg-white p-4">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-ink-400">{etiqueta}</p>
            <p className="mt-1 text-2xl font-semibold tabular-nums tracking-tight text-ink">{valor}</p>
            <p className="mt-1 text-[10.5px] text-body/80">{nota}</p>
          </div>
        ))}
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <Panel titulo="Objetivos estratégicos" descripcion="Los valores se calculan con los pedidos de la simulación y se contrastan con la meta del modelo académico.">
          <TablaDemo cabeceras={['ID', 'Objetivo', 'Indicador del modelo', 'Meta', 'Valor en la demo']}>
            {objetivos.map((o) => (
              <tr key={o.id}>
                <td className={`${celda()} font-mono font-semibold text-ink`}>{o.id}</td>
                <td className={celda()}>{o.titulo}</td>
                <td className={celda()}>{o.indicador}</td>
                <td className={celda()}>{o.meta}</td>
                <td className={`${celda()} font-medium text-ink`}>{valorSimulado[o.id]}</td>
              </tr>
            ))}
          </TablaDemo>
        </Panel>

        <div className="space-y-5">
          <Panel titulo="Distribución de estados" descripcion="Cada barra cuenta los pedidos de la sesión en el estado indicado.">
            <ul className="space-y-2">
              {conteos.map((c) => (
                <li key={c.estado}>
                  <div className="mb-1 flex items-center justify-between text-[11.5px]">
                    <span className="text-body">{c.estado}</span>
                    <span className="font-semibold tabular-nums text-ink">{c.n}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-mist">
                    <div
                      className="h-full rounded-full bg-teal transition-all"
                      style={{ width: `${total ? (c.n / total) * 100 : 0}%` }}
                    />
                  </div>
                </li>
              ))}
              {novedades.length > 0 && (
                <li>
                  <div className="mb-1 flex items-center justify-between text-[11.5px]">
                    <span className="text-transformacion">Novedad</span>
                    <span className="font-semibold tabular-nums text-transformacion">{novedades.length}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-mist">
                    <div className="h-full rounded-full bg-transformacion" style={{ width: `${(novedades.length / total) * 100}%` }} />
                  </div>
                </li>
              )}
            </ul>
          </Panel>

          <Panel titulo="Brechas prioritarias" descripcion="Las brechas se atienden según impacto y esfuerzo; se muestran las tres de mayor impacto.">
            <ul className="space-y-2">
              {brechas
                .slice()
                .sort((a, b) => b.impacto - a.impacto)
                .slice(0, 3)
                .map((b) => (
                  <li key={b.id} className="rounded-lg border border-line p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10.5px] font-semibold text-ink-400">{b.id} · {b.fase}</span>
                      <span className="text-[10.5px] font-semibold text-transformacion">Impacto {b.impacto}/5</span>
                    </div>
                    <p className="mt-1 text-[12px] font-semibold text-ink">{b.titulo}</p>
                    <p className="mt-1 text-[11px] leading-relaxed text-body">{b.situacionObjetivo}</p>
                  </li>
                ))}
            </ul>
          </Panel>
        </div>
      </div>

      <p className="mt-5 rounded-lg border border-dashed border-line bg-mist/40 p-3 text-[11px] leading-relaxed text-body/80">
        Los valores de este tablero son derivados de los {total} pedidos simulados y se reinician al recargar. No deben
        interpretarse como indicadores reales ni como evidencia de implementación: el horizonte del modelo es de 18 meses.
        Estado inicial de referencia: {pedidosIniciales.length} pedidos y {inventarioInicial.length} posiciones de inventario.
      </p>
      <Trazabilidad pantalla="tablero" />
    </>
  );
}

/* ── Enrutador interno del prototipo ─────────────────────────── */

export function PantallaActiva(props: DemoProps) {
  switch (props.pantalla) {
    case 'portal-cliente':
      return <PortalCliente {...props} />;
    case 'consola':
      return <Consola {...props} />;
    case 'detalle':
      return <Detalle {...props} />;
    case 'wms':
      return <Wms {...props} />;
    case 'tms':
      return <Tms {...props} />;
    case 'tablero':
      return <Tablero {...props} />;
  }
}
