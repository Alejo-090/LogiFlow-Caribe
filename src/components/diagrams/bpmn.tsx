import type { ReactNode } from 'react';
import { COLOR, splitLines, rutaOrtogonal, type ColorKey } from './base';

/* ── Pool / carril ───────────────────────────────────────────── */

export function Pool({
  x,
  y,
  w,
  h,
  titulo,
  subtitulo,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  titulo: string;
  subtitulo?: string;
  children?: ReactNode;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill="#ffffff" stroke={COLOR.ink} strokeWidth={1.6} />
      <rect x={x} y={y} width={112} height={h} rx={8} fill={COLOR.ink} />
      <rect x={x + 100} y={y} width={12} height={h} fill={COLOR.ink} />
      <text
        x={x + 18}
        y={y + h / 2 - (subtitulo ? 6 : 0)}
        fontSize={11}
        fontWeight={700}
        fill="#ffffff"
      >
        {titulo}
      </text>
      {subtitulo && (
        <text x={x + 18} y={y + h / 2 + 11} fontSize={8.4} fill="#ffffffaa">
          {subtitulo}
        </text>
      )}
      {children}
    </g>
  );
}

export function Carril({
  x,
  y,
  w,
  h,
  etiqueta,
  indice,
  color = '#eef2f6',
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  etiqueta: string;
  indice: string;
  color?: string;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={color} stroke={COLOR.line} strokeWidth={1} />
      <rect x={x} y={y} width={104} height={h} fill="#ffffff" stroke={COLOR.line} strokeWidth={1} />
      <text x={x + 10} y={y + 16} fontSize={7.6} fontWeight={700} fill={COLOR.inkSoft} letterSpacing={0.6}>
        {indice}
      </text>
      {splitLines(etiqueta, 17).map((l, i) => (
        <text key={i} x={x + 10} y={y + 30 + i * 11} fontSize={8.8} fontWeight={600} fill={COLOR.ink}>
          {l}
        </text>
      ))}
    </g>
  );
}

/* ── Tareas ──────────────────────────────────────────────────── */

export function Tarea({
  x,
  y,
  w = 132,
  h = 58,
  titulo,
  sub,
  tipo = 'usuario',
  color = COLOR.teal,
  relleno = '#ffffff',
  dashed = false,
}: {
  x: number;
  y: number;
  w?: number;
  h?: number;
  titulo: string;
  sub?: string;
  tipo?: 'usuario' | 'servicio' | 'manual' | 'regla';
  color?: string;
  relleno?: string;
  dashed?: boolean;
}) {
  const lineas = splitLines(titulo, Math.floor((w - 26) / 5.9));
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={9}
        fill={relleno}
        stroke={color}
        strokeWidth={1.5}
        strokeDasharray={dashed ? '4 3' : undefined}
      />
      <IconoTarea x={x + 7} y={y + 7} tipo={tipo} color={color} />
      {lineas.slice(0, 3).map((l, i) => (
        <text key={i} x={x + 22} y={y + 17 + i * 10.5} fontSize={9.2} fontWeight={600} fill={COLOR.ink}>
          {l}
        </text>
      ))}
      {sub && (
        <text x={x + 8} y={y + h - 8} fontSize={7.8} fill={COLOR.inkSoft}>
          {sub}
        </text>
      )}
    </g>
  );
}

function IconoTarea({ x, y, tipo, color }: { x: number; y: number; tipo: string; color: string }) {
  if (tipo === 'usuario') {
    return (
      <g stroke={color} strokeWidth={1.1} fill="none">
        <circle cx={x + 4} cy={y + 3} r={2.4} />
        <path d={`M ${x} ${y + 9.5} q 4 -4 8 0`} />
      </g>
    );
  }
  if (tipo === 'servicio') {
    return (
      <g stroke={color} strokeWidth={1.1} fill="none">
        <rect x={x} y={y + 1} width={8} height={8} rx={1.5} />
        <circle cx={x + 4} cy={y + 5} r={1.6} />
      </g>
    );
  }
  if (tipo === 'regla') {
    return (
      <g stroke={color} strokeWidth={1.1} fill="none">
        <rect x={x} y={y + 1} width={8} height={8} rx={1} />
        <path d={`M ${x + 2} ${y + 4} h 4 M ${x + 2} ${y + 6.5} h 4`} />
      </g>
    );
  }
  return (
    <g stroke={color} strokeWidth={1.1} fill="none">
      <path d={`M ${x + 1} ${y + 8} l 3 -3 l 2 2 l 3 -3`} />
    </g>
  );
}

/* ── Eventos ─────────────────────────────────────────────────── */

export function Evento({
  cx,
  cy,
  r = 13,
  tipo = 'intermedio',
  etiqueta,
  etiquetaAbajo = true,
  color = COLOR.ink,
}: {
  cx: number;
  cy: number;
  r?: number;
  tipo?: 'inicio' | 'fin' | 'intermedio' | 'temporizador' | 'error';
  etiqueta?: string;
  etiquetaAbajo?: boolean;
  color?: string;
}) {
  const grosor = tipo === 'fin' ? 2.6 : 1.3;
  const lineas = etiqueta ? splitLines(etiqueta, 18) : [];
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill="#ffffff" stroke={color} strokeWidth={grosor} />
      {tipo === 'intermedio' && <circle cx={cx} cy={cy} r={r - 3.4} fill="none" stroke={color} strokeWidth={1} />}
      {tipo === 'temporizador' && (
        <g stroke={color} strokeWidth={1.2} fill="none">
          <circle cx={cx} cy={cy} r={r - 3} />
          <path d={`M ${cx} ${cy - 5} V ${cy} H ${cx + 3.5}`} />
        </g>
      )}
      {tipo === 'error' && (
        <path
          d={`M ${cx - 4} ${cy + 4} L ${cx - 1} ${cy - 4} L ${cx + 2} ${cy + 3} L ${cx + 5} ${cy - 4}`}
          fill="none"
          stroke={color}
          strokeWidth={1.4}
        />
      )}
      {etiqueta &&
        lineas.map((l, i) =>
          etiquetaAbajo ? (
            <text key={i} x={cx} y={cy + r + 11 + i * 9.5} textAnchor="middle" fontSize={8} fill={COLOR.inkSoft}>
              {l}
            </text>
          ) : (
            <text key={i} x={cx} y={cy - r - 5 - i * 9.5} textAnchor="middle" fontSize={8} fill={COLOR.inkSoft}>
              {l}
            </text>
          ),
        )}
    </g>
  );
}

/* ── Compuertas ──────────────────────────────────────────────── */

export function Compuerta({
  cx,
  cy,
  size = 26,
  simbolo = 'x',
  etiqueta,
  color = COLOR.ink,
}: {
  cx: number;
  cy: number;
  size?: number;
  simbolo?: 'x' | '+' | 'o' | 'evento';
  etiqueta?: string;
  color?: string;
}) {
  const s = size / 2;
  return (
    <g>
      <path
        d={`M ${cx} ${cy - s} L ${cx + s} ${cy} L ${cx} ${cy + s} L ${cx - s} ${cy} Z`}
        fill="#ffffff"
        stroke={color}
        strokeWidth={1.5}
      />
      {simbolo === 'x' && (
        <path
          d={`M ${cx - 4.5} ${cy - 4.5} L ${cx + 4.5} ${cy + 4.5} M ${cx + 4.5} ${cy - 4.5} L ${cx - 4.5} ${cy + 4.5}`}
          stroke={color}
          strokeWidth={1.5}
        />
      )}
      {simbolo === '+' && (
        <path d={`M ${cx} ${cy - 5} V ${cy + 5} M ${cx - 5} ${cy} H ${cx + 5}`} stroke={color} strokeWidth={1.5} />
      )}
      {simbolo === 'o' && <circle cx={cx} cy={cy} r={5} fill="none" stroke={color} strokeWidth={1.5} />}
      {simbolo === 'evento' && (
        <g stroke={color} strokeWidth={1.1} fill="none">
          <circle cx={cx} cy={cy} r={5} />
          <path d={`M ${cx - 3} ${cy} l 2 2 l 4 -4`} />
        </g>
      )}
      {etiqueta && (
        <text x={cx} y={cy + s + 12} textAnchor="middle" fontSize={8} fill={COLOR.inkSoft}>
          {etiqueta}
        </text>
      )}
    </g>
  );
}

/* ── Flujo de secuencia / mensaje ────────────────────────────── */

export function Flujo({
  puntos,
  etiqueta,
  mensaje = false,
  color = 'ink',
  dashed = false,
  opacidad = 1,
}: {
  puntos: Array<[number, number]>;
  etiqueta?: string;
  mensaje?: boolean;
  color?: ColorKey;
  dashed?: boolean;
  opacidad?: number;
}) {
  const d = rutaOrtogonal(puntos);
  const [mx, my] = puntos[Math.floor(puntos.length / 2)];
  const lineas = etiqueta ? splitLines(etiqueta, 22) : [];
  return (
    <g opacity={opacidad}>
      <path
        d={d}
        fill="none"
        stroke={COLOR[color]}
        strokeWidth={1.4}
        strokeDasharray={mensaje || dashed ? '5 4' : undefined}
        markerEnd={`url(#flecha-${color})`}
        strokeLinecap="round"
      />
      {mensaje && <circle cx={puntos[0][0]} cy={puntos[0][1]} r={3} fill="#ffffff" stroke={COLOR[color]} strokeWidth={1.3} />}
      {etiqueta && (
        <>
          <rect
            x={mx - Math.max(...lineas.map((l) => l.length)) * 2.8 - 3}
            y={my - lineas.length * 5.4 - 3}
            width={Math.max(...lineas.map((l) => l.length)) * 5.6 + 6}
            height={lineas.length * 10.8 + 4}
            fill="#ffffff"
            rx={2}
          />
          {lineas.map((l, i) => (
            <text key={i} x={mx} y={my + i * 10 - (lineas.length - 1) * 5} textAnchor="middle" fontSize={8.4} fill={COLOR.inkSoft}>
              {l}
            </text>
          ))}
        </>
      )}
    </g>
  );
}

/* ── Objeto de datos (adjunto a tarea) ───────────────────────── */

export function ObjetoDato({ x, y, w = 96, h = 40, texto }: { x: number; y: number; w?: number; h?: number; texto: string }) {
  const l = splitLines(texto, Math.floor(w / 5));
  return (
    <g>
      <path
        d={`M ${x} ${y} h ${w - 9} l 9 9 v ${h - 9} h ${-w} z`}
        fill="#ffffff"
        stroke={COLOR.inkSoft}
        strokeWidth={1.1}
      />
      <path d={`M ${x + w - 9} ${y} v 9 h 9`} fill="none" stroke={COLOR.inkSoft} strokeWidth={1.1} />
      {l.map((t, i) => (
        <text key={i} x={x + 5} y={y + 14 + i * 9.5} fontSize={8} fill={COLOR.ink}>
          {t}
        </text>
      ))}
    </g>
  );
}
