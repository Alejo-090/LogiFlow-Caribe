import type { ReactNode } from 'react';

/* ── Paleta de trazos ────────────────────────────────────────── */

export const COLOR = {
  ink: '#102b46',
  inkSoft: '#5c7896',
  teal: '#087e8b',
  gold: '#b8831f',
  blue: '#2f6f9f',
  purple: '#5560ad',
  copper: '#a85b2b',
  gray: '#a9b9c8',
  white: '#ffffff',
  paper: '#ffffff',
  body: '#3d556e',
  line: '#d7e1ea',
} as const;

export type ColorKey = keyof typeof COLOR;

/* ── Utilidades de texto ─────────────────────────────────────── */

export function splitLines(text: string, maxChars: number): string[] {
  const palabras = text.split(/\s+/).filter(Boolean);
  const lineas: string[] = [];
  let actual = '';
  for (const p of palabras) {
    if (!actual) actual = p;
    else if (`${actual} ${p}`.length <= maxChars) actual += ` ${p}`;
    else {
      lineas.push(actual);
      actual = p;
    }
  }
  if (actual) lineas.push(actual);
  return lineas;
}

/* ── Rutas ortogonales con esquinas redondeadas ──────────────── */

export function rutaOrtogonal(puntos: Array<[number, number]>, radio = 7): string {
  if (puntos.length < 2) return '';
  const [sx, sy] = puntos[0];
  let d = `M ${sx} ${sy}`;
  for (let i = 1; i < puntos.length - 1; i++) {
    const [x0, y0] = puntos[i - 1];
    const [x1, y1] = puntos[i];
    const [x2, y2] = puntos[i + 1];
    const l1 = Math.hypot(x0 - x1, y0 - y1) || 1;
    const l2 = Math.hypot(x2 - x1, y2 - y1) || 1;
    const r = Math.min(radio, l1 / 2, l2 / 2);
    const p1: [number, number] = [x1 + ((x0 - x1) / l1) * r, y1 + ((y0 - y1) / l1) * r];
    const p2: [number, number] = [x1 + ((x2 - x1) / l2) * r, y1 + ((y2 - y1) / l2) * r];
    d += ` L ${p1[0]} ${p1[1]} Q ${x1} ${y1} ${p2[0]} ${p2[1]}`;
  }
  const [ex, ey] = puntos[puntos.length - 1];
  d += ` L ${ex} ${ey}`;
  return d;
}

/** Ruta en codo simple entre dos puntos alineados en x o y. */
export function codo(
  desde: [number, number],
  hasta: [number, number],
  orientacion: 'h' | 'v' = 'v',
): Array<[number, number]> {
  const [x1, y1] = desde;
  const [x2, y2] = hasta;
  if (orientacion === 'v') {
    const ym = (y1 + y2) / 2;
    return [
      [x1, y1],
      [x1, ym],
      [x2, ym],
      [x2, y2],
    ];
  }
  const xm = (x1 + x2) / 2;
  return [
    [x1, y1],
    [xm, y1],
    [xm, y2],
    [x2, y2],
  ];
}

/* ── Lienzo ──────────────────────────────────────────────────── */

export function Svg({
  ancho,
  alto,
  children,
  etiqueta,
  className = '',
}: {
  ancho: number;
  alto: number;
  children: ReactNode;
  etiqueta: string;
  className?: string;
}) {
  return (
    <svg
      viewBox={`0 0 ${ancho} ${alto}`}
      role="img"
      aria-label={etiqueta}
      className={`h-auto w-full ${className}`}
      style={{ fontFamily: 'inherit' }}
    >
      <defs>
        {(Object.keys(COLOR) as ColorKey[]).map((k) => (
          <marker
            key={k}
            id={`flecha-${k}`}
            viewBox="0 0 10 10"
            refX="9"
            refY="5"
            markerWidth="7"
            markerHeight="7"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 9 5 L 0 9 z" fill={COLOR[k]} />
          </marker>
        ))}
        <marker
          id="flecha-abierta"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="8"
          markerHeight="8"
          orient="auto-start-reverse"
        >
          <path d="M 1 1 L 8 5 L 1 9" fill="none" stroke={COLOR.inkSoft} strokeWidth="1.4" />
        </marker>
        <pattern id="trama-gris" width="6" height="6" patternUnits="userSpaceOnUse">
          <path d="M 0 6 L 6 0" stroke="#d7e1ea" strokeWidth="1" />
        </pattern>
      </defs>
      {children}
    </svg>
  );
}

/* ── Arista ──────────────────────────────────────────────────── */

export function Edge({
  puntos,
  color = 'ink',
  dashed = false,
  flecha = 'fin',
  etiqueta,
  ancho = 1.5,
  etiquetaFondo = true,
  opacidad = 1,
}: {
  puntos: Array<[number, number]>;
  color?: ColorKey;
  dashed?: boolean;
  flecha?: 'fin' | 'inicio' | 'ambos' | 'ninguna';
  etiqueta?: string;
  ancho?: number;
  etiquetaFondo?: boolean;
  opacidad?: number;
}) {
  const d = rutaOrtogonal(puntos);
  const [mx, my] = puntos[Math.floor(puntos.length / 2)];
  const markerEnd =
    flecha === 'fin' || flecha === 'ambos' ? `url(#flecha-${color})` : undefined;
  const markerStart =
    flecha === 'inicio' || flecha === 'ambos' ? `url(#flecha-${color})` : undefined;
  const lineas = etiqueta ? splitLines(etiqueta, 26) : [];
  return (
    <g opacity={opacidad}>
      <path
        d={d}
        fill="none"
        stroke={COLOR[color]}
        strokeWidth={ancho}
        strokeDasharray={dashed ? '5 4' : undefined}
        markerEnd={markerEnd}
        markerStart={markerStart}
        strokeLinecap="round"
      />
      {etiqueta && (
        <g>
          <rect
            x={mx - Math.max(...lineas.map((l) => l.length)) * 2.9 - 4}
            y={my - lineas.length * 6 - 2}
            width={Math.max(...lineas.map((l) => l.length)) * 5.8 + 8}
            height={lineas.length * 12 + 4}
            fill={etiquetaFondo ? '#ffffff' : 'none'}
            rx={2}
          />
          {lineas.map((l, i) => (
            <text
              key={i}
              x={mx}
              y={my + i * 11 - (lineas.length - 1) * 5.5}
              textAnchor="middle"
              fontSize={9.5}
              fill={COLOR.inkSoft}
            >
              {l}
            </text>
          ))}
        </g>
      )}
    </g>
  );
}

/* ── Caja genérica ───────────────────────────────────────────── */

export function Box({
  x,
  y,
  w,
  h,
  titulo,
  sub,
  relleno = '#ffffff',
  borde = COLOR.ink,
  colorTexto = COLOR.ink,
  radio = 6,
  dashed = false,
  tamTitulo = 11,
  chars,
  etiqueta,
  centrado = true,
  negrita = true,
  icono,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  titulo: string;
  sub?: string;
  relleno?: string;
  borde?: string;
  colorTexto?: string;
  radio?: number;
  dashed?: boolean;
  tamTitulo?: number;
  chars?: number;
  etiqueta?: string;
  centrado?: boolean;
  negrita?: boolean;
  icono?: ReactNode;
}) {
  const maxChars = chars ?? Math.max(10, Math.floor((w - 16) / (tamTitulo * 0.54)));
  const lineas = splitLines(titulo, maxChars);
  const lineasSub = sub ? splitLines(sub, Math.max(12, Math.floor((w - 16) / 4.6))) : [];
  const altoTexto = lineas.length * (tamTitulo + 2);
  const altoSub = lineasSub.length * 9.5;
  const total = altoTexto + (altoSub ? altoSub + 4 : 0);
  const inicioY = y + (h - total) / 2 + tamTitulo * 0.78;
  const anchor = centrado ? 'middle' : 'start';
  const tx = centrado ? x + w / 2 : x + 9;
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={radio}
        fill={relleno}
        stroke={borde}
        strokeWidth={1.4}
        strokeDasharray={dashed ? '4 3' : undefined}
      />
      {etiqueta && (
        <text x={x + 6} y={y + 11} fontSize={7.6} fontWeight={700} fill={borde} letterSpacing={0.4}>
          {etiqueta.toUpperCase()}
        </text>
      )}
      {icono}
      {lineas.map((l, i) => (
        <text
          key={i}
          x={tx}
          y={inicioY + i * (tamTitulo + 2)}
          textAnchor={anchor}
          fontSize={tamTitulo}
          fontWeight={negrita ? 600 : 400}
          fill={colorTexto}
        >
          {l}
        </text>
      ))}
      {lineasSub.map((l, i) => (
        <text
          key={i}
          x={tx}
          y={inicioY + altoTexto + 2 + i * 9.5}
          textAnchor={anchor}
          fontSize={8.4}
          fill={COLOR.inkSoft}
        >
          {l}
        </text>
      ))}
    </g>
  );
}

/* ── Nota al margen ──────────────────────────────────────────── */

export function Nota({
  x,
  y,
  w,
  texto,
  color = COLOR.gold,
}: {
  x: number;
  y: number;
  w: number;
  texto: string;
  color?: string;
}) {
  const lineas = splitLines(texto, Math.floor(w / 4.4));
  return (
    <g>
      <rect x={x} y={y} width={w} height={lineas.length * 11 + 12} rx={4} fill={`${color}0f`} stroke={`${color}55`} />
      <rect x={x} y={y} width={2.5} height={lineas.length * 11 + 12} fill={color} />
      {lineas.map((l, i) => (
        <text key={i} x={x + 9} y={y + 14 + i * 11} fontSize={9} fill={COLOR.inkSoft}>
          {l}
        </text>
      ))}
    </g>
  );
}

/* ── Título interno de diagrama ──────────────────────────────── */

export function TituloDiagrama({
  x = 0,
  y = 20,
  texto,
  sub,
}: {
  x?: number;
  y?: number;
  texto: string;
  sub?: string;
}) {
  return (
    <g>
      <text x={x} y={y} fontSize={13} fontWeight={700} fill={COLOR.ink} letterSpacing={0.2}>
        {texto}
      </text>
      {sub && (
        <text x={x} y={y + 15} fontSize={9.5} fill={COLOR.inkSoft}>
          {sub}
        </text>
      )}
    </g>
  );
}
