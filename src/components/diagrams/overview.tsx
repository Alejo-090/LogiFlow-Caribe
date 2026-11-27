import { COLOR, Svg, Box, Edge, Nota, splitLines, TituloDiagrama } from './base';
import { capas } from '@/config/togaf';
import { objetivos, capacidades } from '@/content/strategy';
import { aplicaciones, integraciones } from '@/content/applications';
import { brechas } from '@/content/transformation';
import { fases, horizonteMeses } from '@/content/roadmap';
import { cadenaValor } from '@/content/business';
import type { Cadena } from '@/content/traceability';

const capaColor: Record<string, string> = {
  estrategia: '#b8831f',
  negocio: '#087e8b',
  informacion: '#2f6f9f',
  aplicaciones: '#5560ad',
  tecnologia: '#102b46',
  transformacion: '#a85b2b',
  roadmap: '#087e8b',
  trazabilidad: '#b8831f',
};

/* ─────────────────────────────────────────────────────────────
   Mapa de capas · ocho módulos, una cadena
   ───────────────────────────────────────────────────────────── */

export function MapaCapas() {
  const ancho = 1160;
  const alto = 690;
  return (
    <Svg ancho={ancho} alto={alto} etiqueta="Mapa de las ocho capas del portal y la pregunta que responde cada una">
      <TituloDiagrama
        texto="Ocho capas, una sola cadena de decisiones"
        sub="Cada capa hereda lo definido por la anterior. Transformación, roadmap y trazabilidad cierran el ciclo."
      />
      {capas.map((c, i) => {
        const y = 55 + i * 77;
        const color = capaColor[c.id];
        return (
          <g key={c.id}>
            <rect x={30} y={y} width={1100} height={64} rx={8} fill="#ffffff" stroke={COLOR.line} strokeWidth={1.2} />
            <rect x={30} y={y} width={7} height={64} rx={3} fill={color} />
            <text x={52} y={y + 21} fontSize={8} fontWeight={700} fill={COLOR.inkSoft} letterSpacing={0.8}>
              0{i + 1} · ADM {c.fase}
            </text>
            <text x={52} y={y + 43} fontSize={13} fontWeight={700} fill={COLOR.ink}>
              {c.nombre}
            </text>
            <line x1={190} y1={y + 12} x2={190} y2={y + 52} stroke={COLOR.line} strokeWidth={1} />
            <text x={206} y={y + 27} fontSize={9.6} fill={COLOR.body}>
              {splitLines(c.descripcion, 92)[0]}
            </text>
            <text x={206} y={y + 42} fontSize={9.6} fill={COLOR.body}>
              {splitLines(c.descripcion, 92)[1] ?? ''}
            </text>
            <text x={206} y={y + 56} fontSize={9} fontStyle="italic" fill={COLOR.inkSoft}>
              {c.pregunta}
            </text>
            <text x={1090} y={y + 36} fontSize={16} fontWeight={700} fill={`${color}55`} textAnchor="end">
              {c.nombre.slice(0, 2).toUpperCase()}
            </text>
          </g>
        );
      })}
      <Nota
        x={30}
        y={652}
        w={1100}
        color={COLOR.gold}
        texto="Las cinco primeras capas describen la arquitectura. Transformación y roadmap describen el cambio. Trazabilidad demuestra que las piezas están conectadas: es la capa que convierte el portal en un argumento verificable."
      />
    </Svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   Mapa de capacidades · objetivos ↔ capacidades
   ───────────────────────────────────────────────────────────── */

export function MapaCapacidades() {
  const ancho = 1160;
  const alto = 640;
  const yObj = (i: number) => 60 + i * 104;
  const yCap = (i: number) => 45 + i * 70;
  return (
    <Svg ancho={ancho} alto={alto} etiqueta="Correspondencia entre objetivos estratégicos y capacidades">
      <TituloDiagrama
        texto="Qué capacidad sostiene cada objetivo"
        sub="Una línea por relación declarada. Un objetivo sin capacidad es una intención; una capacidad sin objetivo es un gasto."
      />
      <text x={40} y={50} fontSize={8.5} fontWeight={700} fill={COLOR.inkSoft} letterSpacing={0.8}>
        OBJETIVOS ESTRATÉGICOS
      </text>
      <text x={760} y={50} fontSize={8.5} fontWeight={700} fill={COLOR.inkSoft} letterSpacing={0.8}>
        CAPACIDADES
      </text>

      {objetivos.map((o, i) => (
        <g key={o.id}>
          <rect x={40} y={yObj(i)} width={300} height={74} rx={7} fill="#fdf5e5" stroke="#b8831f" strokeWidth={1.3} />
          <text x={52} y={yObj(i) + 18} fontSize={8.5} fontWeight={700} fill="#8a6415">
            {o.id}
          </text>
          {splitLines(o.titulo, 41).slice(0, 3).map((l, k) => (
            <text key={k} x={52} y={yObj(i) + 32 + k * 11} fontSize={9.4} fontWeight={600} fill={COLOR.ink}>
              {l}
            </text>
          ))}
        </g>
      ))}

      {capacidades.map((c, i) => (
        <g key={c.id}>
          <rect x={760} y={yCap(i)} width={360} height={54} rx={7} fill="#e3f2f3" stroke="#087e8b" strokeWidth={1.3} />
          <text x={772} y={yCap(i) + 17} fontSize={8.5} fontWeight={700} fill="#06606a">
            {c.id}
          </text>
          <text x={772} y={yCap(i) + 32} fontSize={9.8} fontWeight={600} fill={COLOR.ink}>
            {c.nombre}
          </text>
          <text x={772} y={yCap(i) + 45} fontSize={8} fill={COLOR.inkSoft}>
            Madurez {c.madurezActual} → {c.madurezObjetivo}
          </text>
        </g>
      ))}

      {objetivos.flatMap((o, i) =>
        o.capacidades.map((cid) => {
          const j = capacidades.findIndex((c) => c.id === cid);
          if (j < 0) return null;
          const y1 = yObj(i) + 37;
          const y2 = yCap(j) + 27;
          return (
            <path
              key={`${o.id}-${cid}`}
              d={`M 340 ${y1} L 550 ${y1} L 550 ${y2} L 760 ${y2}`}
              fill="none"
              stroke="#a3b4c4"
              strokeWidth={1.05}
              markerEnd="url(#flecha-inkSoft)"
              opacity={0.75}
            />
          );
        }),
      )}
    </Svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   Mapa de aplicaciones e integraciones
   ───────────────────────────────────────────────────────────── */

export function MapaAplicaciones() {
  const ancho = 1160;
  const alto = 570;
  const caja = (id: string) => aplicaciones.find((a) => a.id === id)!;
  return (
    <Svg ancho={ancho} alto={alto} etiqueta="Mapa de aplicaciones propuestas e integraciones sobre la capa de integración">
      <TituloDiagrama
        texto="Siete sistemas y una capa de integración"
        sub="Ningún sistema habla con otro por archivos compartidos: todos publican o consumen servicios."
      />

      <rect x={280} y={262} width={600} height={66} rx={10} fill="#102b46" />
      <text x={580} y={288} fontSize={11.5} fontWeight={700} fill="#ffffff" textAnchor="middle">
        Capa de integración
      </text>
      <text x={580} y={305} fontSize={8.6} fill="#ffffffaa" textAnchor="middle">
        API Gateway · bus de eventos · 12 integraciones documentadas
      </text>

      {[
        { id: 'AP-07', x: 30, y: 50, w: 220, desde: [140, 114], pto: [300, 262] },
        { id: 'AP-01', x: 300, y: 50, w: 220, desde: [410, 114], pto: [410, 262] },
        { id: 'AP-02', x: 600, y: 50, w: 250, desde: [725, 114], pto: [725, 262] },
        { id: 'AP-03', x: 30, y: 154, w: 220, desde: [140, 218], pto: [300, 262] },
        { id: 'AP-04', x: 300, y: 154, w: 220, desde: [410, 218], pto: [410, 262] },
        { id: 'AP-05', x: 600, y: 154, w: 250, desde: [725, 218], pto: [725, 262] },
        { id: 'AP-06', x: 910, y: 154, w: 220, desde: [1020, 218], pto: [880, 262] },
      ].map((p) => {
        const app = caja(p.id);
        return (
          <g key={p.id}>
            <path
              d={`M ${p.desde[0]} ${p.desde[1]} L ${p.desde[0]} 238 L ${p.pto[0]} 238 L ${p.pto[0]} ${p.pto[1]}`}
              fill="none"
              stroke="#8fa3b6"
              strokeWidth={1.1}
              strokeDasharray="4 3"
            />
            <Box
              x={p.x}
              y={p.y}
              w={p.w}
              h={64}
              titulo={`${app.sigla} · ${app.nombre}`}
              sub={`${app.id} · ${app.modulos.length} módulos · fase ${app.fase}`}
              relleno="#ebecf8"
              borde="#5560ad"
              tamTitulo={10}
              chars={Math.floor((p.w - 18) / 5.6)}
            />
          </g>
        );
      })}

      <path
        d="M 410 328 L 410 420 L 310 420 L 310 458"
        fill="none"
        stroke={COLOR.copper}
        strokeWidth={1.2}
        strokeDasharray="5 4"
        markerEnd="url(#flecha-copper)"
      />
      <path
        d="M 760 328 L 760 420 L 850 420 L 850 458"
        fill="none"
        stroke={COLOR.copper}
        strokeWidth={1.2}
        strokeDasharray="5 4"
        markerEnd="url(#flecha-copper)"
      />
      <Box
        x={180}
        y={458}
        w={260}
        h={62}
        titulo="Operador de HUB"
        sub="actor externo · IN-12"
        relleno="#f7eadf"
        borde={COLOR.copper}
      />
      <Box
        x={700}
        y={458}
        w={300}
        h={62}
        titulo="Transportadora"
        sub="actor externo · IN-11"
        relleno="#f7eadf"
        borde={COLOR.copper}
      />
      <text x={30} y={492} fontSize={8.8} fill={COLOR.inkSoft}>
        Cliente PYME
      </text>
      <text x={30} y={504} fontSize={8.8} fill={COLOR.inkSoft}>
        ↔ portal (AP-07)
      </text>
      <path d="M 80 480 L 80 114 L 30 114" fill="none" stroke={COLOR.inkSoft} strokeWidth={1} strokeDasharray="4 3" />

      <Nota
        x={30}
        y={530}
        w={1100}
        color={COLOR.inkSoft}
        texto={`${integraciones.length} integraciones documentadas. Sólo dos cruzan la frontera de la organización: la orden de transporte (IN-11) y los movimientos del HUB (IN-12). Ambas se declaran como dependencias del proveedor, no como capacidades propias.`}
      />
    </Svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   Diagrama de despliegue
   ───────────────────────────────────────────────────────────── */

export function MapaDespliegue() {
  const ancho = 1160;
  const alto = 660;
  const servicio = ['OMS', 'WMS', 'TMS', 'Seguimiento', 'Portal'];
  return (
    <Svg ancho={ancho} alto={alto} etiqueta="Diagrama de despliegue: borde, red privada, cómputo, datos y dispositivos">
      <TituloDiagrama
        texto="Despliegue lógico en nube gestionada"
        sub="Todo el contenido es PROPUESTO. No representa una infraestructura existente."
      />

      <text x={580} y={28} fontSize={8.6} fontWeight={700} fill={COLOR.inkSoft} textAnchor="middle" letterSpacing={0.8}>
        INTERNET · CLIENTES Y EQUIPO INTERNO
      </text>
      <Box
        x={390}
        y={40}
        w={380}
        h={56}
        titulo="WAF + CDN + balanceador"
        sub="TLS 1.2+ · reglas OWASP · límite de tasa"
        relleno="#e4e8ed"
        borde={COLOR.ink}
      />

      <rect x={40} y={124} width={1080} height={368} rx={12} fill="none" stroke={COLOR.blue} strokeWidth={1.4} strokeDasharray="7 5" />
      <text x={58} y={142} fontSize={8.4} fontWeight={700} fill={COLOR.blue} letterSpacing={0.7}>
        RED PRIVADA VIRTUAL · SUBNET PÚBLICA / APLICACIÓN / DATOS
      </text>

      <Box x={70} y={168} w={190} h={62} titulo="API Gateway" sub="autenticación · cuotas · trazas" relleno="#e5eef6" borde={COLOR.blue} />
      <Box x={300} y={162} w={310} h={132} titulo="Clúster de contenedores" sub="mínimo 2 réplicas por servicio crítico" relleno="#e9eef3" borde={COLOR.ink} tamTitulo={11} />
      {servicio.map((s, i) => (
        <g key={s}>
          <rect x={316 + (i % 3) * 94} y={200 + Math.floor(i / 3) * 32} width={86} height={24} rx={4} fill="#ffffff" stroke={COLOR.ink} strokeWidth={0.9} />
          <text x={359 + (i % 3) * 94} y={216 + Math.floor(i / 3) * 32} fontSize={8.4} fill={COLOR.ink} textAnchor="middle">
            {s}
          </text>
        </g>
      ))}

      <Box x={650} y={168} w={220} h={62} titulo="Bus de eventos" sub="colas duraderas · reintento · DLQ" relleno="#e5eef6" borde={COLOR.blue} />
      <Box x={900} y={168} w={190} h={62} titulo="Observabilidad" sub="logs 90 días · métricas · alertas" relleno="#e5eef6" borde={COLOR.blue} />

      <Box x={70} y={340} w={240} h={72} titulo="Base de datos relacional" sub="PostgreSQL gestionado · réplica de lectura" relleno="#e4e8ed" borde={COLOR.ink} />
      <Box x={340} y={340} w={220} h={72} titulo="Almacenamiento de objetos" sub="evidencias · cifrado · retención 5 años" relleno="#e4e8ed" borde={COLOR.ink} />
      <Box x={590} y={340} w={200} h={72} titulo="VPN sitio a sitio" sub="túnel IPsec con los HUB" relleno="#e4e8ed" borde={COLOR.ink} />
      <Box x={820} y={340} w={270} h={72} titulo="Segmentación de red" sub="grupos de seguridad por capa" relleno="#e4e8ed" borde={COLOR.ink} />

      <Edge puntos={[[580, 96], [580, 124]]} color="ink" flecha="fin" />
      <Edge puntos={[[580, 124], [580, 140], [165, 140], [165, 168]]} color="blue" flecha="fin" />
      <Edge puntos={[[260, 199], [300, 199]]} color="blue" flecha="fin" />
      <Edge puntos={[[610, 199], [650, 199]]} color="blue" flecha="fin" />
      <Edge puntos={[[870, 199], [900, 199]]} color="blue" flecha="fin" />
      <Edge puntos={[[455, 294], [455, 320], [190, 320], [190, 340]]} color="ink" flecha="fin" />
      <Edge puntos={[[500, 294], [500, 320], [450, 320], [450, 340]]} color="ink" flecha="fin" />
      <Edge puntos={[[760, 230], [790, 230], [790, 320], [690, 320], [690, 340]]} color="ink" flecha="fin" />
      <Edge puntos={[[165, 412], [165, 440], [1150, 440], [1150, 500], [200, 500], [200, 548]]} color="blue" flecha="ninguna" dashed />

      <text x={690} y={486} fontSize={8.2} fill={COLOR.inkSoft} textAnchor="middle">
        Los dispositivos de campo se conectan por VPN o por la interfaz del portal · nunca directo a la base de datos
      </text>

      <Box x={80} y={548} w={240} h={62} titulo="Dispositivo en HUB" sub="DEV-01 · rol restringido" relleno="#e4e8ed" borde={COLOR.ink} />
      <Box x={360} y={548} w={240} h={62} titulo="Móvil del conductor" sub="DEV-02 · evidencia de entrega" relleno="#e4e8ed" borde={COLOR.ink} />
      <Box x={640} y={548} w={240} h={62} titulo="Equipo administrativo" sub="DEV-03 · segundo factor" relleno="#e4e8ed" borde={COLOR.ink} />
      <Box x={920} y={548} w={170} h={62} titulo="Cliente" sub="navegador · portal" relleno="#e4e8ed" borde={COLOR.ink} />
    </Svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   Comparación As-Is / To-Be
   ───────────────────────────────────────────────────────────── */

const comparacion = [
  { capa: 'Estrategia', actual: 'Objetivos definidos por dirección, sin seguimiento formal ni relación explícita con la operación.', cambio: 'Trazabilidad de la estrategia', objetivo: 'Cinco objetivos con indicador, línea base y meta, enlazados a procesos, datos y sistemas.' },
  { capa: 'Negocio', actual: 'Procesos ejecutados por costumbre, responsabilidades implícitas y dependencia de personas clave.', cambio: 'Del hábito al proceso', objetivo: 'Catorce procesos con dueño, entradas, salidas e indicadores; BPMN en los casos críticos.' },
  { capa: 'Información', actual: 'Datos dispersos en hojas de cálculo, correo y registros físicos, con definiciones distintas por área.', cambio: 'Un solo sistema de registro', objetivo: 'Quince entidades con diccionario único, MER explícito y una sola definición de cada dato.' },
  { capa: 'Aplicaciones', actual: 'Herramientas ofimáticas y mensajería como sustituto de sistema; ninguna integración automatizada.', cambio: 'De la herramienta al sistema', objetivo: 'Siete sistemas delimitados, doce integraciones y trazabilidad alimentada por eventos.' },
  { capa: 'Tecnología', actual: 'Equipos locales, archivos compartidos y respaldos informales; sin control central de accesos.', cambio: 'De lo accidental a lo gobernado', objetivo: 'Nube gestionada, red segmentada, identidades con segundo factor y continuidad probada.' },
  { capa: 'Gobierno', actual: 'Decisiones tecnológicas reactivas, sin portafolio ni criterios de priorización acordados.', cambio: 'De la urgencia a la prioridad', objetivo: 'Principios aprobados, comité de arquitectura y roadmap por fases con criterios de éxito.' },
];

export function ComparacionAsIsToBe() {
  const ancho = 1160;
  const alto = 650;
  return (
    <Svg ancho={ancho} alto={alto} etiqueta="Comparación entre arquitectura actual y arquitectura objetivo por capa">
      <TituloDiagrama
        texto="Arquitectura actual (As-Is) y arquitectura objetivo (To-Be)"
        sub="La columna central no es un adorno: nombra el cambio de práctica que hace posible el resultado."
      />

      <rect x={20} y={52} width={132} height={30} fill="#e4e8ed" rx={4} />
      <text x={86} y={71} fontSize={9} fontWeight={700} fill={COLOR.inkSoft} textAnchor="middle" letterSpacing={0.6}>
        CAPA
      </text>
      <rect x={158} y={52} width={400} height={30} fill="#e4e8ed" rx={4} />
      <text x={170} y={71} fontSize={9} fontWeight={700} fill={COLOR.inkSoft} letterSpacing={0.6}>
        ACTUAL · LO QUE OCURRE HOY
      </text>
      <rect x={564} y={52} width={210} height={30} fill="#fdf5e5" rx={4} />
      <text x={576} y={71} fontSize={9} fontWeight={700} fill="#8a6415" letterSpacing={0.6}>
        CAMBIO
      </text>
      <rect x={780} y={52} width={360} height={30} fill="#e3f2f3" rx={4} />
      <text x={792} y={71} fontSize={9} fontWeight={700} fill="#06606a" letterSpacing={0.6}>
        OBJETIVO · LO QUE PROPONE LA ARQUITECTURA
      </text>

      {comparacion.map((c, i) => {
        const y = 92 + i * 88;
        const lineasActual = splitLines(c.actual, 62).slice(0, 4);
        const lineasObj = splitLines(c.objetivo, 55).slice(0, 4);
        return (
          <g key={c.capa}>
            <rect x={20} y={y} width={1120} height={78} rx={6} fill="#ffffff" stroke={COLOR.line} strokeWidth={1} />
            <text x={32} y={y + 22} fontSize={10.5} fontWeight={700} fill={COLOR.ink}>
              {c.capa}
            </text>
            <text x={32} y={y + 37} fontSize={7.8} fill={COLOR.inkSoft}>
              {i < 5 ? `fase ${String.fromCharCode(65 + i)}` : 'transversal'}
            </text>
            {lineasActual.map((l, k) => (
              <text key={k} x={158} y={y + 21 + k * 15} fontSize={8.8} fill={COLOR.body}>
                {l}
              </text>
            ))}
            <text x={575} y={y + 38} fontSize={8.6} fontWeight={600} fill="#8a6415">
              {splitLines(c.cambio, 24)[0]}
            </text>
            <text x={575} y={y + 51} fontSize={8.6} fontWeight={600} fill="#8a6415">
              {splitLines(c.cambio, 24)[1] ?? ''}
            </text>
            <path d="M 558 34 L 575 34" stroke="#b8831f" strokeWidth={1.2} />
            {lineasObj.map((l, k) => (
              <text key={k} x={792} y={y + 21 + k * 15} fontSize={8.8} fill={COLOR.body}>
                {l}
              </text>
            ))}
            <circle cx={1100} cy={y + 39} r={4} fill={i < 5 ? '#087e8b' : '#b8831f'} opacity={0.55} />
          </g>
        );
      })}
    </Svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   Matriz de brechas · impacto vs esfuerzo
   ───────────────────────────────────────────────────────────── */

const ajustes: Record<string, [number, number]> = {
  'BR-01': [-22, -22],
  'BR-02': [8, 24],
  'BR-03': [-32, 0],
  'BR-04': [0, 0],
  'BR-05': [-20, 22],
  'BR-06': [22, -10],
  'BR-07': [0, 6],
  'BR-08': [-8, 12],
};

export function MatrizBrechas() {
  const ancho = 1160;
  const alto = 600;
  const x0 = 190;
  const x1 = 1080;
  const y0 = 60;
  const y1 = 510;
  const px = (impacto: number) => x0 + ((impacto - 1) / 4) * (x1 - x0);
  const py = (esfuerzo: number) => y1 - ((esfuerzo - 1) / 4) * (y1 - y0);
  return (
    <Svg ancho={ancho} alto={alto} etiqueta="Matriz de brechas según impacto y esfuerzo">
      <TituloDiagrama
        texto="Ocho brechas: impacto esperado y esfuerzo de cierre"
        sub="Escala 1 a 5, valoración cualitativa del equipo. No es una medición financiera."
      />
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} fill="#fbfcfd" stroke={COLOR.line} />
      {[1, 2, 3, 4, 5].map((n) => (
        <g key={n}>
          <line x1={x0} y1={py(n)} x2={x1} y2={py(n)} stroke="#e6edf3" strokeWidth={1} />
          <line x1={px(n)} y1={y0} x2={px(n)} y2={y1} stroke="#e6edf3" strokeWidth={1} />
          <text x={x0 - 12} y={py(n) + 3} fontSize={8.6} fill={COLOR.inkSoft} textAnchor="end">
            {n}
          </text>
          <text x={px(n)} y={y1 + 15} fontSize={8.6} fill={COLOR.inkSoft} textAnchor="middle">
            {n}
          </text>
        </g>
      ))}
      <text x={(x0 + x1) / 2} y={y1 + 36} fontSize={9} fontWeight={700} fill={COLOR.inkSoft} textAnchor="middle" letterSpacing={0.6}>
        IMPACTO SOBRE LOS OBJETIVOS →
      </text>
      <text x={30} y={(y0 + y1) / 2} fontSize={9} fontWeight={700} fill={COLOR.inkSoft} textAnchor="middle" letterSpacing={0.6} transform={`rotate(-90 30 ${(y0 + y1) / 2})`}>
        ESFUERZO DE CIERRE →
      </text>

      <text x={x1 - 14} y={y0 + 22} fontSize={8.2} fill="#8a6415" textAnchor="end" fontWeight={700}>
        ALTO IMPACTO · ALTO ESFUERZO
      </text>
      <text x={x1 - 14} y={y1 - 12} fontSize={8.2} fill="#06606a" textAnchor="end" fontWeight={700}>
        ALTO IMPACTO · BAJO ESFUERZO
      </text>
      <text x={x0 + 14} y={y0 + 22} fontSize={8.2} fill={COLOR.inkSoft} fontWeight={700}>
        BAJO IMPACTO · ALTO ESFUERZO
      </text>
      <text x={x0 + 14} y={y1 - 12} fontSize={8.2} fill={COLOR.inkSoft} fontWeight={700}>
        BAJO IMPACTO · BAJO ESFUERZO
      </text>

      {brechas.map((b) => {
        const [dx, dy] = ajustes[b.id] ?? [0, 0];
        const cx = px(b.impacto) + dx;
        const cy = py(b.esfuerzo) + dy;
        const fase = fases.find((f) => f.id === b.fase);
        const color = fase?.id === 'FA-01' ? '#b8831f' : fase?.id === 'FA-02' ? '#087e8b' : fase?.id === 'FA-03' ? '#5560ad' : '#a85b2b';
        return (
          <g key={b.id}>
            <circle cx={cx} cy={cy} r={27} fill={`${color}1f`} stroke={color} strokeWidth={1.5} />
            <text x={cx} y={cy - 2} fontSize={9} fontWeight={700} fill={color} textAnchor="middle">
              {b.id}
            </text>
            <text x={cx} y={cy + 10} fontSize={7.4} fill={COLOR.inkSoft} textAnchor="middle">
              {b.fase}
            </text>
          </g>
        );
      })}

      <Nota
        x={x0}
        y={555}
        w={x1 - x0}
        color={COLOR.teal}
        texto="Las brechas del cuadrante inferior derecho son las de mejor relación impacto/esfuerzo: BR-07 y BR-08 se abordan en la fase 1 como habilitantes. Las de alto esfuerzo e impacto (BR-03, BR-04) se planifican en la fase 2, cuando ya existe gobierno y dato confiable."
      />
    </Svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   Gantt de las cuatro fases
   ───────────────────────────────────────────────────────────── */

const faseColor = ['#b8831f', '#087e8b', '#5560ad', '#a85b2b'];

export function Gantt() {
  const ancho = 1160;
  const alto = 660;
  const x0 = 330;
  const x1 = 1120;
  const anchoMes = (x1 - x0) / horizonteMeses;
  const filas: Array<{ tipo: 'fase' | 'actividad'; faseIdx: number; texto: string; inicio?: number; duracion?: number; hitos?: string }> = [];
  fases.forEach((f, i) => {
    filas.push({ tipo: 'fase', faseIdx: i, texto: `${f.id} · ${f.nombre}`, inicio: f.inicio, duracion: f.fin - f.inicio, hitos: f.lema });
    f.actividades.forEach((a) => {
      filas.push({ tipo: 'actividad', faseIdx: i, texto: a.nombre, inicio: a.inicio, duracion: a.duracion });
    });
  });
  const yBase = 76;
  const filaH = 21.5;
  return (
    <Svg ancho={ancho} alto={alto} etiqueta="Cronograma de cuatro fases y veinte actividades en dieciocho meses">
      <TituloDiagrama
        texto="Roadmap en cuatro fases · 18 meses"
        sub="Cada barra es una actividad con responsable y entregable. Los rombos marcan hitos verificables."
      />
      {Array.from({ length: horizonteMeses + 1 }).map((_, m) => (
        <g key={m}>
          <line x1={x0 + m * anchoMes} y1={54} x2={x0 + m * anchoMes} y2={yBase + filas.length * filaH + 2} stroke="#e6edf3" strokeWidth={1} />
          {m % 3 === 0 && (
            <text x={x0 + m * anchoMes} y={64} fontSize={8} fill={COLOR.inkSoft} textAnchor="middle">
              M{m}
            </text>
          )}
        </g>
      ))}
      <text x={20} y={64} fontSize={8.2} fontWeight={700} fill={COLOR.inkSoft} letterSpacing={0.6}>
        FASE / ACTIVIDAD
      </text>
      <text x={20} y={76} fontSize={7.4} fill={COLOR.inkSoft}>
        20 actividades
      </text>

      {filas.map((f, i) => {
        const y = yBase + i * filaH;
        const color = faseColor[f.faseIdx];
        const x = x0 + (f.inicio ?? 0) * anchoMes;
        const w = Math.max(6, (f.duracion ?? 0) * anchoMes);
        if (f.tipo === 'fase') {
          return (
            <g key={`${f.texto}-${i}`}>
              <rect x={16} y={y} width={1100} height={filaH} fill={`${color}12`} />
              <rect x={x} y={y + 4} width={w} height={filaH - 8} rx={3} fill={color} />
              <text x={24} y={y + 14} fontSize={9} fontWeight={700} fill={color}>
                {f.texto}
              </text>
            </g>
          );
        }
        return (
          <g key={`${f.texto}-${i}`}>
            <text x={30} y={y + 13} fontSize={8} fill={COLOR.body}>
              {f.texto.length > 52 ? `${f.texto.slice(0, 51)}…` : f.texto}
            </text>
            <rect x={x} y={y + 5} width={w} height={filaH - 11} rx={3} fill={color} opacity={0.72} />
            {w > 92 && (
              <text x={x + 5} y={y + 13} fontSize={7} fill="#ffffff">
                {f.duracion} m
              </text>
            )}
          </g>
        );
      })}

      {fases.map((f, i) =>
        f.hitos.map((h) => (
          <g key={`${f.id}-${h.nombre}`}>
            <path
              d={`M ${x0 + h.mes * anchoMes} ${yBase + (filas.findIndex((x) => x.tipo === 'fase' && x.faseIdx === i) + 0.5) * filaH + 3} l 6 5 l -6 5 l -6 -5 z`}
              fill="#ffffff"
              stroke={faseColor[i]}
              strokeWidth={1.2}
            />
          </g>
        )),
      )}

      <text x={x0} y={yBase + filas.length * filaH + 26} fontSize={8} fill={COLOR.inkSoft}>
        M0 = inicio del programa. La fase 1 no produce software: produce gobierno, procesos documentados y política de datos.
      </text>
    </Svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   Mapa de notaciones
   ───────────────────────────────────────────────────────────── */

export function MapaNotaciones() {
  return (
    <Svg ancho={1160} alto={560} etiqueta="Relación entre TOGAF, ArchiMate, BPMN y MER dentro del modelo">
      <TituloDiagrama
        texto="Cuatro instrumentos, un solo modelo"
        sub="Cada notación responde una pregunta distinta. Ninguna sustituye a las demás."
      />
      <rect x={380} y={212} width={400} height={122} rx={12} fill="#102b46" />
      <text x={580} y={246} fontSize={13} fontWeight={700} fill="#ffffff" textAnchor="middle">
        Arquitectura de LogiFlow Caribe
      </text>
      <text x={580} y={266} fontSize={8.8} fill="#ffffffaa" textAnchor="middle">
        un modelo, cinco capas, identificadores estables
      </text>
      <text x={580} y={296} fontSize={8.4} fill="#ffffff88" textAnchor="middle">
        OE · CA · PM · EN · AP · BR · FA · AM
      </text>

      {[
        { x: 60, y: 40, titulo: 'TOGAF ADM', sub: 'Método · versión 10', texto: 'Ordena el trabajo: qué decidir y en qué secuencia.', color: '#b8831f', fondo: '#fdf5e5', etiqueta: 'ordena' },
        { x: 820, y: 40, titulo: 'ArchiMate', sub: 'Lenguaje · versión 3.2', texto: 'Expresa relaciones tipadas entre capas y vistas.', color: '#5560ad', fondo: '#ebecf8', etiqueta: 'expresa' },
        { x: 60, y: 392, titulo: 'BPMN', sub: 'Notación de proceso · 2.0', texto: 'Detalla comportamiento, carriles y excepciones.', color: '#087e8b', fondo: '#e3f2f3', etiqueta: 'detalla' },
        { x: 820, y: 392, titulo: 'MER', sub: 'Notación de datos', texto: 'Estructura entidades, claves y cardinalidades.', color: '#2f6f9f', fondo: '#e5eef6', etiqueta: 'estructura' },
      ].map((n) => (
        <g key={n.titulo}>
          <rect x={n.x} y={n.y} width={280} height={118} rx={10} fill={n.fondo} stroke={n.color} strokeWidth={1.5} />
          <text x={n.x + 16} y={n.y + 26} fontSize={13} fontWeight={700} fill={n.color}>
            {n.titulo}
          </text>
          <text x={n.x + 16} y={n.y + 42} fontSize={8.2} fill={COLOR.inkSoft}>
            {n.sub}
          </text>
          {splitLines(n.texto, 40).map((l, i) => (
            <text key={i} x={n.x + 16} y={n.y + 64 + i * 12} fontSize={9} fill={COLOR.body}>
              {l}
            </text>
          ))}
        </g>
      ))}

      <Edge puntos={[[340, 99], [420, 99], [420, 212]]} color="inkSoft" flecha="fin" etiqueta="ordena" />
      <Edge puntos={[[820, 99], [740, 99], [740, 212]]} color="inkSoft" flecha="fin" etiqueta="expresa" />
      <Edge puntos={[[340, 451], [420, 451], [420, 334]]} color="inkSoft" flecha="fin" etiqueta="detalla" />
      <Edge puntos={[[820, 451], [740, 451], [740, 334]]} color="inkSoft" flecha="fin" etiqueta="estructura" />
    </Svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   Cadena de valor en SVG
   ───────────────────────────────────────────────────────────── */

export function MapaCadenaValor() {
  return (
    <Svg ancho={1160} alto={300} etiqueta="Cadena de valor con seis actividades primarias y procesos asociados">
      <TituloDiagrama texto="Cadena de valor: de la recolección a la entrega" sub="Cada actividad se ejecuta con procesos identificados." />
      {cadenaValor.map((c, i) => {
        const x = 30 + i * 185;
        return (
          <g key={c.id}>
            <path d={`M ${x} 62 h 170 v 150 h -170 z`} fill="#ffffff" stroke="#087e8b" strokeWidth={1.2} />
            <rect x={x} y={62} width={170} height={26} fill="#087e8b" />
            <text x={x + 10} y={79} fontSize={8} fontWeight={700} fill="#ffffff">
              {String(i + 1).padStart(2, '0')}
            </text>
            <text x={x + 88} y={79} fontSize={8} fill="#ffffffcc" textAnchor="middle">
              ACTIVIDAD
            </text>
            {splitLines(c.nombre, 23).map((l, k) => (
              <text key={k} x={x + 10} y={104 + k * 12} fontSize={9.4} fontWeight={600} fill={COLOR.ink}>
                {l}
              </text>
            ))}
            {splitLines(c.descripcion, 30).slice(0, 3).map((l, k) => (
              <text key={k} x={x + 10} y={140 + k * 10} fontSize={7.8} fill={COLOR.inkSoft}>
                {l}
              </text>
            ))}
            {c.procesos.map((p, k) => (
              <g key={p}>
                <rect x={x + 10} y={186 + k * 0} width={Math.min(150, 9 + p.length * 6)} height={16} rx={3} fill="#e3f2f3" />
                <text x={x + 15} y={197} fontSize={7.6} fill="#06606a">
                  {p}
                </text>
              </g>
            ))}
            {i < cadenaValor.length - 1 && <path d={`M ${x + 170} 137 h 15`} stroke={COLOR.inkSoft} strokeWidth={1.3} markerEnd="url(#flecha-inkSoft)" />}
          </g>
        );
      })}
      <text x={30} y={240} fontSize={8.6} fill={COLOR.inkSoft}>
        Actividades de apoyo y estrategia: PE-01, PE-02, PE-03, PA-01, PA-02, PA-03, PA-04 y PA-05.
      </text>
    </Svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   Cadena de trazabilidad de un objetivo
   ───────────────────────────────────────────────────────────── */

export function CadenaTrazabilidad({ cadena }: { cadena: Cadena }) {
  const ancho = 1160;
  const alto = 560;
  const colW = 174;
  const gap = 13;
  const x0 = 22;
  const columnas = [
    { titulo: 'OBJETIVO', color: '#b8831f', fondo: '#fdf5e5', items: [`${cadena.objetivo.id} · ${cadena.objetivo.titulo}`] },
    { titulo: 'PROCESOS', color: '#087e8b', fondo: '#e3f2f3', items: cadena.procesos.map((p) => `${p.id} · ${p.nombre}`) },
    { titulo: 'ENTIDADES', color: '#2f6f9f', fondo: '#e5eef6', items: cadena.entidades.map((e) => `${e.id} · ${e.nombre}`) },
    { titulo: 'APLICACIONES', color: '#5560ad', fondo: '#ebecf8', items: cadena.aplicaciones.map((a) => `${a.sigla} · ${a.nombre}`) },
    { titulo: 'BRECHAS', color: '#a85b2b', fondo: '#f7eadf', items: cadena.brechas.map((b) => `${b.id} · ${b.titulo}`) },
    { titulo: 'FASES', color: '#102b46', fondo: '#e4e8ed', items: cadena.fases.map((f) => `${f.id} · ${f.nombre}`) },
  ];
  return (
    <Svg ancho={ancho} alto={alto} etiqueta={`Cadena de trazabilidad del objetivo ${cadena.objetivo.id}`}>
      <TituloDiagrama
        texto={`${cadena.objetivo.id} · ${cadena.objetivo.titulo}`}
        sub={`${cadena.objetivo.indicador} · meta: ${cadena.objetivo.meta}`}
      />
      {columnas.map((c, i) => {
        const x = x0 + i * (colW + gap);
        const max = 7;
        return (
          <g key={c.titulo}>
            <rect x={x} y={58} width={colW} height={28} rx={5} fill={c.fondo} stroke={c.color} strokeWidth={1.1} />
            <text x={x + 9} y={75} fontSize={7.8} fontWeight={700} fill={c.color} letterSpacing={0.6}>
              {c.titulo}
            </text>
            <text x={x + colW - 9} y={75} fontSize={7.8} fontWeight={700} fill={c.color} textAnchor="end">
              {c.items.length}
            </text>
            {c.items.slice(0, max).map((t, k) => {
              const lineas = splitLines(t, 30).slice(0, 3);
              return (
                <g key={`${t}-${k}`}>
                  <rect x={x} y={94 + k * 58} width={colW} height={52} rx={4} fill="#ffffff" stroke={COLOR.line} strokeWidth={0.9} />
                  <rect x={x} y={94 + k * 58} width={3} height={52} fill={c.color} opacity={0.7} />
                  {lineas.map((l, j) => (
                    <text key={j} x={x + 9} y={108 + k * 58 + j * 10} fontSize={7.4} fill={COLOR.ink}>
                      {l}
                    </text>
                  ))}
                </g>
              );
            })}
            {c.items.length > max && (
              <text x={x + 9} y={100 + max * 58} fontSize={8} fontStyle="italic" fill={COLOR.inkSoft}>
                +{c.items.length - max} más
              </text>
            )}
            {c.items.length === 0 && (
              <text x={x + 9} y={108} fontSize={8} fontStyle="italic" fill={COLOR.inkSoft}>
                Sin elementos asociados
              </text>
            )}
            {i < columnas.length - 1 && (
              <path
                d={`M ${x + colW} 72 h ${gap}`}
                stroke={COLOR.inkSoft}
                strokeWidth={1.4}
                markerEnd="url(#flecha-inkSoft)"
              />
            )}
          </g>
        );
      })}
      <Nota
        x={22}
        y={510}
        w={1116}
        color={COLOR.inkSoft}
        texto="Cada columna se deriva del contenido del portal y fue verificada por el validador de integridad. Si un objetivo no tuviera procesos, o una brecha no tuviera fase, la cadena lo mostraría vacío."
      />
    </Svg>
  );
}
