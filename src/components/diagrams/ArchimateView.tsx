import { COLOR, splitLines, rutaOrtogonal } from './base';
import {
  colorTipo,
  elementoPorId,
  etiquetaTipo,
  type AmElemento,
  type AmRelacion,
  type AmVista,
} from '@/content/archimate';

type Rect = { x: number; y: number; w: number; h: number };

function centro(r: Rect): [number, number] {
  return [r.x + r.w / 2, r.y + r.h / 2];
}

function conexion(a: Rect, b: Rect): Array<[number, number]> {
  const [ax, ay] = centro(a);
  const [bx, by] = centro(b);
  const dx = bx - ax;
  const dy = by - ay;
  if (Math.abs(dy) >= Math.abs(dx)) {
    const desde: [number, number] = [ax, dy > 0 ? a.y + a.h : a.y];
    const hasta: [number, number] = [bx, dy > 0 ? b.y : b.y + b.h];
    const ym = (desde[1] + hasta[1]) / 2;
    return [desde, [desde[0], ym], [hasta[0], ym], hasta];
  }
  const desde: [number, number] = [dx > 0 ? a.x + a.w : a.x, ay];
  const hasta: [number, number] = [dx > 0 ? b.x : b.x + b.w, by];
  const xm = (desde[0] + hasta[0]) / 2;
  return [desde, [xm, desde[1]], [xm, hasta[1]], hasta];
}

const estiloRelacion: Record<
  AmRelacion['tipo'],
  { dashed: boolean; marcador: string; color: string; etiqueta: string }
> = {
  realización: { dashed: true, marcador: 'am-realizacion', color: COLOR.inkSoft, etiqueta: 'realiza' },
  servicio: { dashed: false, marcador: 'am-servicio', color: COLOR.inkSoft, etiqueta: 'sirve a' },
  asignación: { dashed: false, marcador: 'am-asignacion', color: COLOR.inkSoft, etiqueta: 'asignado a' },
  influencia: { dashed: true, marcador: 'am-abierto', color: '#b8831f', etiqueta: 'influye' },
  acceso: { dashed: true, marcador: 'am-abierto', color: COLOR.inkSoft, etiqueta: 'accede' },
  composición: { dashed: false, marcador: 'am-composicion', color: COLOR.inkSoft, etiqueta: 'compone' },
};

/* ── Formas por tipo ArchiMate ───────────────────────────────── */

function forma(tipo: AmElemento['tipo']): 'caja' | 'proceso' | 'app' | 'nodo' | 'dato' | 'servicio' {
  if (tipo === 'BusinessProcess') return 'proceso';
  if (tipo === 'ApplicationComponent') return 'app';
  if (tipo === 'Node' || tipo === 'Device' || tipo === 'SystemSoftware' || tipo === 'CommunicationNetwork') return 'nodo';
  if (tipo === 'DataObject') return 'dato';
  if (tipo === 'BusinessService' || tipo === 'ApplicationService' || tipo === 'TechnologyService') return 'servicio';
  return 'caja';
}

function Glifo({ tipo, x, y, color }: { tipo: AmElemento['tipo']; x: number; y: number; color: string }) {
  const s = 1;
  switch (tipo) {
    case 'Stakeholder':
    case 'BusinessActor':
    case 'BusinessRole':
      return (
        <g stroke={color} strokeWidth={1.1} fill="none">
          <circle cx={x + 5} cy={y + 3.5} r={2.6 * s} />
          <path d={`M ${x} ${y + 11} q 5 -5 10 0`} />
        </g>
      );
    case 'Driver':
      return (
        <g stroke={color} strokeWidth={1.1} fill="none">
          <path d={`M ${x + 1} ${y + 6} h 8 M ${x + 6} ${y + 2.5} l 3.5 3.5 l -3.5 3.5`} />
        </g>
      );
    case 'Goal':
      return (
        <g stroke={color} strokeWidth={1.1} fill="none">
          <circle cx={x + 5.5} cy={y + 6} r={4.5} />
          <circle cx={x + 5.5} cy={y + 6} r={1.8} />
        </g>
      );
    case 'Requirement':
      return (
        <g stroke={color} strokeWidth={1.1} fill="none">
          <rect x={x + 1} y={y + 1.5} width={9} height={9} rx={1.5} />
          <path d={`M ${x + 3.2} ${y + 4.4} h 4.6 M ${x + 3.2} ${y + 7.4} h 4.6`} />
        </g>
      );
    case 'BusinessProcess':
      return (
        <g stroke={color} strokeWidth={1.1} fill="none">
          <path d={`M ${x + 1} ${y + 6} h 8 M ${x + 6} ${y + 2.8} l 3.2 3.2 l -3.2 3.2`} />
        </g>
      );
    case 'BusinessService':
    case 'ApplicationService':
    case 'TechnologyService':
      return (
        <g stroke={color} strokeWidth={1.1} fill="none">
          <circle cx={x + 5.5} cy={y + 6} r={4.2} />
          <path d={`M ${x + 3.5} ${y + 6.2} l 1.6 1.6 l 3 -3.2`} />
        </g>
      );
    case 'ApplicationComponent':
      return (
        <g stroke={color} strokeWidth={1.1} fill="none">
          <rect x={x + 1} y={y + 1.5} width={9} height={9} rx={1} />
          <rect x={x + 4} y={y - 0.5} width={4} height={3} fill="#fff" />
          <path d={`M ${x + 1} ${y + 5} h 9`} />
        </g>
      );
    case 'ApplicationInterface':
      return (
        <g stroke={color} strokeWidth={1.1} fill="none">
          <circle cx={x + 4} cy={y + 6} r={2.6} />
          <path d={`M ${x + 7} ${y + 6} h 4`} />
        </g>
      );
    case 'DataObject':
      return (
        <g stroke={color} strokeWidth={1.1} fill="none">
          <path d={`M ${x + 1} ${y + 1.5} h 6 l 2.5 2.5 v 7 h -8.5 z`} />
          <path d={`M ${x + 7} ${y + 1.5} v 2.5 h 2.5`} />
        </g>
      );
    case 'Node':
    case 'Device':
      return (
        <g stroke={color} strokeWidth={1.1} fill="none">
          <path d={`M ${x + 1} ${y + 3} l 4 -2 l 4 2 v 6 l -4 2 l -4 -2 z`} />
          <path d={`M ${x + 1} ${y + 3} l 4 2 l 4 -2 M ${x + 5} ${y + 5} v 6`} />
        </g>
      );
    case 'CommunicationNetwork':
      return (
        <g stroke={color} strokeWidth={1.1} fill="none">
          <circle cx={x + 2} cy={y + 10} r={1.8} />
          <circle cx={x + 9} cy={y + 10} r={1.8} />
          <circle cx={x + 5.5} cy={y + 2} r={1.8} />
          <path d={`M ${x + 3.4} ${y + 9} l 1.4 -4 l 1.6 4 M ${x + 7.4} ${y + 9} l -1.3 -4`} />
        </g>
      );
    default:
      return null;
  }
}

/* ── Nodo ────────────────────────────────────────────────────── */

function Nodo({ r, elemento }: { r: Rect; elemento: AmElemento }) {
  const c = colorTipo[elemento.capa];
  const f = forma(elemento.tipo);
  const etiqueta = etiquetaTipo[elemento.tipo];
  const lineas = splitLines(elemento.nombre, Math.max(12, Math.floor((r.w - 22) / 5.6)));
  const inicio = r.y + 30;

  if (f === 'nodo') {
    return (
      <g>
        <path
          d={`M ${r.x} ${r.y + 7} l 7 -7 h ${r.w - 7} v ${r.h - 7} l -7 7 h ${-(r.w - 7)} z`}
          fill={c.fondo}
          stroke={c.borde}
          strokeWidth={1.5}
        />
        <path d={`M ${r.x} ${r.y + 7} h ${r.w - 7} M ${r.x + r.w - 7} ${r.y + 7} v ${r.h - 7}`} fill="none" stroke={c.borde} strokeWidth={1.1} />
        <Glifo tipo={elemento.tipo} x={r.x + 8} y={r.y + 7} color={c.borde} />
        <text x={r.x + 24} y={r.y + 15} fontSize={7.2} fontWeight={700} fill={c.texto} letterSpacing={0.5}>
          {etiqueta.toUpperCase()}
        </text>
        {lineas.map((l, i) => (
          <text key={i} x={r.x + 9} y={r.y + 28 + i * 10.5} fontSize={9.6} fontWeight={600} fill={c.texto}>
            {l}
          </text>
        ))}
      </g>
    );
  }

  return (
    <g>
      <rect
        x={r.x}
        y={r.y}
        width={r.w}
        height={r.h}
        rx={f === 'proceso' || f === 'servicio' ? 12 : 4}
        fill={c.fondo}
        stroke={c.borde}
        strokeWidth={1.5}
      />
      <Glifo tipo={elemento.tipo} x={r.x + 8} y={r.y + 9} color={c.borde} />
      <text x={r.x + 24} y={r.y + 16} fontSize={7.2} fontWeight={700} fill={c.texto} letterSpacing={0.5}>
        {etiqueta.toUpperCase()}
      </text>
      {f === 'dato' && (
        <path d={`M ${r.x + r.w - 12} ${r.y} v 12 h 12`} fill="none" stroke={c.borde} strokeWidth={1.1} />
      )}
      {lineas.slice(0, 4).map((l, i) => (
        <text key={i} x={r.x + 9} y={inicio + 4 + i * 11} fontSize={9.6} fontWeight={600} fill={c.texto}>
          {l}
        </text>
      ))}
    </g>
  );
}

/* ── Vista completa ──────────────────────────────────────────── */

export function ArchimateView({ vista }: { vista: AmVista }) {
  const rects = new Map<string, Rect>();
  vista.nodos.forEach((n) => {
    rects.set(n.id, { x: n.x, y: n.y, w: n.w ?? 170, h: n.h ?? 62 });
  });
  const margen = 8;
  return (
    <svg
      viewBox={`0 0 ${vista.ancho} ${vista.alto}`}
      role="img"
      aria-label={`${vista.id} ${vista.nombre}`}
      className="h-auto w-full"
      style={{ fontFamily: 'inherit' }}
    >
      <defs>
        <marker id="am-realizacion" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="11" markerHeight="11" orient="auto-start-reverse">
          <path d="M 1 1 L 11 6 L 1 11 z" fill="#ffffff" stroke={COLOR.inkSoft} strokeWidth="1.2" />
        </marker>
        <marker id="am-servicio" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto-start-reverse">
          <path d="M 1 1 L 11 6 L 1 11 z" fill={COLOR.inkSoft} />
        </marker>
        <marker id="am-abierto" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto-start-reverse">
          <path d="M 2 2 L 10 6 L 2 10" fill="none" stroke={COLOR.inkSoft} strokeWidth="1.3" />
        </marker>
        <marker id="am-asignacion" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto-start-reverse">
          <path d="M 2 2 L 10 6 L 2 10" fill="none" stroke={COLOR.inkSoft} strokeWidth="1.3" />
        </marker>
        <marker id="am-composicion" viewBox="0 0 12 12" refX="1" refY="6" markerWidth="9" markerHeight="9" orient="auto-start-reverse">
          <path d="M 1 6 L 6 1 L 11 6 L 6 11 z" fill={COLOR.inkSoft} />
        </marker>
      </defs>

      {vista.grupos?.map((g) => (
        <g key={g.etiqueta}>
          <rect
            x={g.x}
            y={g.y}
            width={g.w}
            height={g.h}
            rx={10}
            fill="none"
            stroke={COLOR.line}
            strokeWidth={1.3}
            strokeDasharray="6 4"
          />
          <text x={g.x + 12} y={g.y + 16} fontSize={8.5} fontWeight={700} fill={COLOR.inkSoft} letterSpacing={0.4}>
            {g.etiqueta.toUpperCase()}
          </text>
        </g>
      ))}

      {vista.relaciones.map((rel, i) => {
        const a = rects.get(rel.from);
        const b = rects.get(rel.to);
        if (!a || !b) return null;
        const est = estiloRelacion[rel.tipo];
        const pts = conexion(a, b);
        // acortar extremos para no invadir las cajas
        const ptsAjustados: Array<[number, number]> = [
          [pts[0][0], pts[0][1] + (pts[0][1] < a.y + a.h / 2 ? -margen : margen)],
          ...pts.slice(1, -1),
          [pts[pts.length - 1][0], pts[pts.length - 1][1] + (pts[pts.length - 1][1] < b.y + b.h / 2 ? margen : -margen)],
        ];
        return (
          <g key={`${rel.from}-${rel.to}-${i}`} opacity={0.72}>
            <path
              d={rutaOrtogonal(ptsAjustados, 6)}
              fill="none"
              stroke={est.color}
              strokeWidth={1.25}
              strokeDasharray={est.dashed ? '4 3' : undefined}
              markerEnd={`url(#${est.marcador})`}
              markerStart={rel.tipo === 'composición' ? 'url(#am-composicion)' : undefined}
            />
          </g>
        );
      })}

      {vista.nodos.map((n) => {
        const el = elementoPorId(n.id);
        const r = rects.get(n.id)!;
        if (!el) return null;
        return <Nodo key={n.id} r={r} elemento={el} />;
      })}
    </svg>
  );
}

/* ── Leyenda ArchiMate ───────────────────────────────────────── */

export function LeyendaArchimate() {
  return (
    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5">
      {[
        { color: colorTipo.motivacion.borde, label: 'Motivación' },
        { color: colorTipo.negocio.borde, label: 'Negocio' },
        { color: colorTipo.aplicacion.borde, label: 'Aplicación' },
        { color: colorTipo.tecnologia.borde, label: 'Tecnología' },
      ].map((i) => (
        <span key={i.label} className="flex items-center gap-2 text-[11px] text-body">
          <span className="inline-block size-3 rounded-[3px] border" style={{ background: `${i.color}18`, borderColor: i.color }} />
          {i.label}
        </span>
      ))}
      <span className="flex items-center gap-2 text-[11px] text-body">
        <svg width="26" height="8" viewBox="0 0 26 8"><path d="M0 4 H26" stroke={COLOR.inkSoft} strokeWidth="1.3" strokeDasharray="4 3" /></svg>
        realización / influencia
      </span>
      <span className="flex items-center gap-2 text-[11px] text-body">
        <svg width="26" height="8" viewBox="0 0 26 8"><path d="M0 4 H26" stroke={COLOR.inkSoft} strokeWidth="1.3" /></svg>
        servicio / asignación
      </span>
    </div>
  );
}
