/**
 * Página del prototipo navegable. El estado vive solo en memoria: al recargar,
 * la demostración vuelve a su estado inicial. No hay backend ni persistencia.
 */
import { useCallback, useState } from 'react';
import PrototipoShell, { type DemoAcciones } from '@/components/prototipo/PrototipoShell';
import { PantallaActiva } from '@/components/prototipo/Pantallas';
import {
  crearEvento,
  crearPedidoDemo,
  fechaISO,
  horaActual,
  inventarioInicial,
  movimientosIniciales,
  pedidosIniciales,
  productos,
  responsableEstado,
  roles,
  siguienteRadicado,
  transiciones,
  transportistas,
  type Movimiento,
  type PantallaId,
  type PedidoDemo,
  type RolId,
  type SolicitudInput,
  type StockItem,
} from '@/content/prototipo';

function rutaCorta(pedido: PedidoDemo): string {
  const origen = pedido.hub.replace('HUB ', '');
  const destino = pedido.destino.split('·').pop()?.trim() || 'destino';
  return `${origen} → ${destino}`;
}

export default function Prototipo() {
  const [pedidos, setPedidos] = useState<PedidoDemo[]>(pedidosIniciales);
  const [inventario, setInventario] = useState<StockItem[]>(inventarioInicial);
  const [movimientos, setMovimientos] = useState<Movimiento[]>(movimientosIniciales);
  const [rol, setRol] = useState<RolId>('cliente');
  const [pantalla, setPantalla] = useState<PantallaId>('portal-cliente');
  const [seleccionado, setSeleccionado] = useState(pedidosIniciales[0].radicado);
  const [aviso, setAviso] = useState<string | null>(null);

  const notificar = useCallback((texto: string | null) => setAviso(texto), []);

  const ir = useCallback((destino: PantallaId, radicado?: string) => {
    setPantalla(destino);
    if (radicado) setSeleccionado(radicado);
    setAviso(null);
    window.scrollTo(0, 0);
  }, []);

  const cambiarRol = useCallback((nuevo: RolId) => {
    setRol(nuevo);
    const rolInfo = roles.find((r) => r.id === nuevo)!;
    setPantalla(rolInfo.inicio);
    setAviso(`Ahora simula el rol ${rolInfo.nombre} (${rolInfo.actor}).`);
    window.scrollTo(0, 0);
  }, []);

  const acciones: DemoAcciones = {
    notificar,
    ir,
    cambiarRol,

    crearPedido(input: SolicitudInput) {
      const radicado = siguienteRadicado(pedidos.length);
      setPedidos((prev) => [crearPedidoDemo(input, radicado), ...prev]);
      setSeleccionado(radicado);
    },

    avanzar(radicado) {
      setPedidos((prev) =>
        prev.map((p) => {
          if (p.radicado !== radicado) return p;
          const siguiente = transiciones[p.estado];
          if (!siguiente) return p;
          return {
            ...p,
            estado: siguiente,
            eventos: [
              ...p.eventos,
              crearEvento(
                `Estado actualizado a ${siguiente}`,
                `Transición registrada desde «${p.estado}». El OMS conserva la versión oficial del pedido.`,
                responsableEstado[siguiente],
              ),
            ],
          };
        }),
      );
    },

    registrarNovedad(radicado, detalle) {
      setPedidos((prev) =>
        prev.map((p) =>
          p.radicado === radicado
            ? {
                ...p,
                estado: 'Novedad',
                estadoPrevio: p.estado === 'Novedad' ? p.estadoPrevio ?? 'En HUB' : p.estado,
                novedad: detalle,
                eventos: [
                  ...p.eventos,
                  crearEvento('Novedad registrada', detalle, 'Analista · AC-03', 'alerta'),
                ],
              }
            : p,
        ),
      );
    },

    cerrarNovedad(radicado) {
      setPedidos((prev) =>
        prev.map((p) => {
          if (p.radicado !== radicado || p.estado !== 'Novedad') return p;
          const anterior = p.estadoPrevio ?? 'En HUB';
          return {
            ...p,
            estado: anterior,
            estadoPrevio: undefined,
            novedad: undefined,
            eventos: [
              ...p.eventos,
              crearEvento(
                `Novedad cerrada · vuelve a ${anterior}`,
                'La incidencia quedó documentada y el pedido retoma su ciclo de vida.',
                'Analista · AC-03',
              ),
            ],
          };
        }),
      );
      setAviso(`Novedad cerrada en ${radicado}; el pedido retoma su ciclo.`);
    },

    alistar(radicado) {
      const pedido = pedidos.find((p) => p.radicado === radicado);
      if (!pedido || pedido.estado !== 'En HUB') return;

      const pendientes = new Map<string, number>();
      pedido.lineas.forEach((linea) => {
        const falta = Math.max(0, linea.cantidad - linea.alistadas);
        if (falta > 0) pendientes.set(linea.sku, (pendientes.get(linea.sku) ?? 0) + falta);
      });

      const fecha = horaActual();
      const nuevos: Movimiento[] = inventario
        .filter((item) => item.hub === pedido.hub && pendientes.has(item.sku))
        .map((item, i) => ({
          id: `MV-${String(movimientos.length + i + 1).padStart(4, '0')}`,
          fecha,
          tipo: 'Alistamiento',
          sku: item.sku,
          hub: item.hub,
          cantidad: -Math.min(pendientes.get(item.sku) ?? 0, item.disponible),
          responsable: 'Bodega · AC-04',
        }));

      setInventario((prev) =>
        prev.map((item) => {
          if (item.hub !== pedido.hub || !pendientes.has(item.sku)) return item;
          return { ...item, disponible: Math.max(0, item.disponible - (pendientes.get(item.sku) ?? 0)) };
        }),
      );
      setMovimientos((prev) => [...prev, ...nuevos]);
      setPedidos((prev) =>
        prev.map((p) =>
          p.radicado === radicado
            ? {
                ...p,
                estado: 'Alistado',
                lineas: p.lineas.map((l) => ({ ...l, alistadas: l.cantidad })),
                eventos: [
                  ...p.eventos,
                  crearEvento(
                    'Pedido alistado',
                    'Cantidades verificadas por escaneo; el WMS descontó el inventario y el OMS actualizó el estado.',
                    'Bodega · AC-04',
                  ),
                ],
              }
            : p,
        ),
      );
    },

    asignarTransporte(radicado, transportistaNombre) {
      const aliado = transportistas.find((t) => t.nombre === transportistaNombre) ?? transportistas[0];
      setPedidos((prev) =>
        prev.map((p) => {
          if (p.radicado !== radicado) return p;
          const ruta = rutaCorta(p);
          return {
            ...p,
            transportadora: aliado.nombre,
            vehiculo: aliado.vehiculos[0],
            ruta,
            eventos: [
              ...p.eventos,
              crearEvento(
                'Orden de transporte asignada',
                `${aliado.nombre} · vehículo ${aliado.vehiculos[0]} · ruta ${ruta}.`,
                'Analista · AC-03',
              ),
            ],
          };
        }),
      );
    },

    despachar(radicado) {
      setPedidos((prev) =>
        prev.map((p) => {
          if (p.radicado !== radicado || p.estado !== 'Alistado') return p;
          return {
            ...p,
            estado: 'En ruta',
            eventos: [
              ...p.eventos,
              crearEvento(
                'Despacho en ruta',
                `Salida confirmada con ${p.transportadora ?? 'transportadora asignada'}${p.vehiculo ? ` · vehículo ${p.vehiculo}` : ''}.`,
                'Analista · AC-03',
              ),
            ],
          };
        }),
      );
    },

    entregar(radicado, evidencia) {
      setPedidos((prev) =>
        prev.map((p) => {
          if (p.radicado !== radicado || p.estado !== 'En ruta') return p;
          return {
            ...p,
            estado: 'Entregado',
            fechaEntrega: fechaISO(),
            evidencia,
            eventos: [
              ...p.eventos,
              crearEvento('Entrega confirmada', `Evidencia registrada: ${evidencia}.`, 'Conductor · AC-07'),
            ],
          };
        }),
      );
    },

    registrarRecepcion(sku, hub, cantidad) {
      const producto = productos.find((p) => p.sku === sku) ?? productos[0];
      const existe = inventario.some((i) => i.sku === sku && i.hub === hub);
      if (existe) {
        setInventario((prev) =>
          prev.map((i) => (i.sku === sku && i.hub === hub ? { ...i, disponible: i.disponible + cantidad } : i)),
        );
      } else {
        setInventario((prev) => [
          ...prev,
          {
            sku,
            descripcion: producto.descripcion,
            hub,
            ubicacion: 'Recepción',
            disponible: cantidad,
            reservado: 0,
            minimo: 20,
          },
        ]);
      }
      setMovimientos((prev) => [
        ...prev,
        {
          id: `MV-${String(prev.length + 1).padStart(4, '0')}`,
          fecha: horaActual(),
          tipo: 'Recepción',
          sku,
          hub,
          cantidad,
          responsable: 'Bodega · AC-04',
        },
      ]);
    },

    reiniciar() {
      setPedidos(pedidosIniciales);
      setInventario(inventarioInicial);
      setMovimientos(movimientosIniciales);
      setRol('cliente');
      setPantalla('portal-cliente');
      setSeleccionado(pedidosIniciales[0].radicado);
      setAviso('Demostración reiniciada. Los datos volvieron al estado inicial.');
      window.scrollTo(0, 0);
    },
  };

  const estado = {
    pedidos,
    inventario,
    movimientos,
    rol,
    pantalla,
    seleccionado,
    aviso,
    acciones,
  };

  return (
    <PrototipoShell {...estado}>
      <PantallaActiva {...estado} />
    </PrototipoShell>
  );
}
