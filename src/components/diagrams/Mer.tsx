import { COLOR } from './base';
import { entidades, type Entidad } from '@/content/data-model';

const W = 200;
const FILA = 15;
const CABECERA = 26;

const dominios: Record<string, string> = {
  comercial: '#2f6f9f',
  operativo: '#087e8b',
  almacenamiento: '#5560ad',
  transporte: '#a85b2b',
  seguimiento: '#b8831f',
  financiero: '#102b46',
  seguridad: '#5c7896',
};

/** Atributos visibles en el diagrama: PK, FKs y los primeros campos. */
function atributosVisibles(e: Entidad) {
  const pk = e.atributos.filter((a) => a.pk);
  const fk = e.atributos.filter((a) => a.fk && !a.pk);
  const resto = e.atributos.filter((a) => !a.pk && !a.fk);
  return [...pk, ...fk, ...resto].slice(0, 5);
}

function alto(e: Entidad) {
  return CABECERA + atributosVisibles(e).length * FILA + 6;
}

type Pos = { x: number; y: number };

const posiciones: Record<string, Pos> = {
  'EN-01': { x: 20, y: 30 },
  'EN-02': { x: 20, y: 205 },
  'EN-14': { x: 20, y: 380 },
  'EN-03': { x: 270, y: 30 },
  'EN-15': { x: 270, y: 220 },
  'EN-04': { x: 270, y: 390 },
  'EN-07': { x: 270, y: 560 },
  'EN-11': { x: 520, y: 30 },
  'EN-12': { x: 520, y: 220 },
  'EN-13': { x: 520, y: 400 },
  'EN-10': { x: 770, y: 30 },
  'EN-09': { x: 770, y: 190 },
  'EN-05': { x: 770, y: 360 },
  'EN-06': { x: 770, y: 530 },
  'EN-08': { x: 1030, y: 240 },
};

const rect = (id: string) => {
  const p = posiciones[id];
  const e = entidades.find((x) => x.id === id)!;
  return { x: p.x, y: p.y, w: W, h: alto(e) };
};

type Arista = { from: string; to: string; muchos: 'from' | 'to' };

function aristas(): Arista[] {
  const vistos = new Set<string>();
  const out: Arista[] = [];
  for (const e of entidades) {
    for (const r of e.relaciones) {
      const clave = [e.id, r.hacia].sort().join('|');
      if (vistos.has(clave)) continue;
      vistos.add(clave);
      const [c1] = r.cardinalidad.split(':').map((s) => s.trim());
      out.push({ from: e.id, to: r.hacia, muchos: c1 === 'N' ? 'from' : 'to' });
    }
  }
  return out;
}

function puntoConexion(a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }) {
  const ac = { x: a.x + a.w / 2, y: a.y + a.h / 2 };
  const bc = { x: b.x + b.w / 2, y: b.y + b.h / 2 };
  const dx = bc.x - ac.x;
  const dy = bc.y - ac.y;
  if (Math.abs(dx) > Math.abs(dy) * 1.4) {
    return {
      p1: { x: dx > 0 ? a.x + a.w : a.x, y: ac.y },
      p2: { x: dx > 0 ? b.x : b.x + b.w, y: bc.y },
      horizontal: true,
    };
  }
  return {
    p1: { x: ac.x, y: dy > 0 ? a.y + a.h : a.y },
    p2: { x: bc.x, y: dy > 0 ? b.y : b.y + b.h },
    horizontal: false,
  };
}

export function Mer() {
  const lista = aristas();
  return (
    <svg viewBox="0 0 1250 720" role="img" aria-label="Modelo entidad-relación de LogiFlow Caribe" className="h-auto w-full">
      <defs>
        <marker id="mer-muchos" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="11" markerHeight="11" orient="auto">
          <path d="M 11 6 L 1 1 M 11 6 L 1 6 M 11 6 L 1 11" fill="none" stroke={COLOR.inkSoft} strokeWidth="1.1" />
        </marker>
        <marker id="mer-uno" viewBox="0 0 12 12" refX="9" refY="6" markerWidth="9" markerHeight="9" orient="auto">
          <path d="M 8 1 L 8 11" fill="none" stroke={COLOR.inkSoft} strokeWidth="1.2" />
        </marker>
      </defs>

      {lista.map((ar, i) => {
        const A = rect(ar.from);
        const B = rect(ar.to);
        const { p1, p2, horizontal } = puntoConexion(A, B);
        let d = '';
        if (horizontal) {
          const xm = (p1.x + p2.x) / 2;
          d = `M ${p1.x} ${p1.y} L ${xm} ${p1.y} L ${xm} ${p2.y} L ${p2.x} ${p2.y}`;
        } else {
          const ym = (p1.y + p2.y) / 2;
          d = `M ${p1.x} ${p1.y} L ${p1.x} ${ym} L ${p2.x} ${ym} L ${p2.x} ${p2.y}`;
        }
        return (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={COLOR.inkSoft}
            strokeWidth={1.1}
            opacity={0.5}
            strokeDasharray="3 3"
            markerStart={ar.muchos === 'from' ? 'url(#mer-muchos)' : 'url(#mer-uno)'}
            markerEnd={ar.muchos === 'to' ? 'url(#mer-muchos)' : 'url(#mer-uno)'}
          />
        );
      })}

      {entidades.map((e) => {
        const p = posiciones[e.id] ?? { x: 0, y: 0 };
        const h = alto(e);
        const color = dominios[e.dominio];
        return (
          <g key={e.id}>
            <rect x={p.x} y={p.y} width={W} height={h} rx={5} fill="#ffffff" stroke={COLOR.line} strokeWidth={1.2} />
            <rect x={p.x} y={p.y} width={W} height={CABECERA} rx={5} fill={color} />
            <rect x={p.x} y={p.y + CABECERA - 5} width={W} height={5} fill={color} />
            <text x={p.x + 8} y={p.y + 11} fontSize={7.6} fontWeight={700} fill="#ffffffcc" letterSpacing={0.5}>
              {e.id}
            </text>
            <text x={p.x + 8} y={p.y + 21} fontSize={10} fontWeight={700} fill="#ffffff">
              {e.nombre}
            </text>
            {atributosVisibles(e).map((a, i) => (
              <g key={a.nombre}>
                <text x={p.x + 8} y={p.y + CABECERA + 11 + i * FILA} fontSize={8.2} fill={COLOR.ink}>
                  {a.nombre}
                </text>
                {a.pk && (
                  <text x={p.x + W - 8} y={p.y + CABECERA + 11 + i * FILA} fontSize={7.2} fontWeight={700} fill={COLOR.gold} textAnchor="end">
                    PK
                  </text>
                )}
                {a.fk && (
                  <text x={p.x + W - 8} y={p.y + CABECERA + 11 + i * FILA} fontSize={7.2} fontWeight={700} fill={COLOR.blue} textAnchor="end">
                    FK
                  </text>
                )}
                {i < atributosVisibles(e).length - 1 && (
                  <line x1={p.x + 6} y1={p.y + CABECERA + 15 + i * FILA} x2={p.x + W - 6} y2={p.y + CABECERA + 15 + i * FILA} stroke="#eef2f6" strokeWidth={0.7} />
                )}
              </g>
            ))}
          </g>
        );
      })}
    </svg>
  );
}

export function LeyendaMer() {
  return (
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
      {Object.entries(dominios).map(([d, c]) => (
        <span key={d} className="flex items-center gap-1.5 text-[11px] capitalize text-body">
          <span className="inline-block size-3 rounded-[2px]" style={{ background: c }} />
          {d}
        </span>
      ))}
      <span className="flex items-center gap-1.5 text-[11px] text-body">
        <svg width="22" height="10" viewBox="0 0 22 10">
          <path d="M22 5 L12 1 M22 5 L12 5 M22 5 L12 9" fill="none" stroke={COLOR.inkSoft} strokeWidth="1.1" />
        </svg>
        extremo «muchos»
      </span>
      <span className="flex items-center gap-1.5 text-[11px] text-body">
        <svg width="22" height="10" viewBox="0 0 22 10"><path d="M15 1 L15 9" stroke={COLOR.inkSoft} strokeWidth="1.2" /></svg>
        extremo «uno»
      </span>
    </div>
  );
}
