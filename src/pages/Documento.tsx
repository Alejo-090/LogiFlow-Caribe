/**
 * Documento imprimible del portal. No aparece en la navegación: el generador
 * de PDF lo abre con `?parte=vertical` o `?parte=horizontal`.
 * Toda la información se deriva de `src/content`, sin texto duplicado.
 */
import type { ReactNode } from 'react';
import '../documento.css';
import { capas, fasesAdm } from '@/config/togaf';
import { declaracionIA, institucional } from '@/config/institucional';
import {
  capacidades,
  mision,
  objetivos,
  principios,
  propuestaValor,
  proposito,
  valores,
  vision,
} from '@/content/strategy';
import { actores, cadenaValor, procesos, raci } from '@/content/business';
import {
  entidades,
  flujosInformacion,
  matrizCrud,
  nombreEntidad,
} from '@/content/data-model';
import { aplicaciones, integraciones, nombreApp } from '@/content/applications';
import {
  capasTecnologia,
  continuidad,
  controlesSeguridad,
  cumplimiento,
  dimensionamiento,
  serviciosGestionados,
} from '@/content/technology';
import { brechas, comparacionCapas } from '@/content/transformation';
import { fases, horizonteMeses } from '@/content/roadmap';
import { cadenas } from '@/content/traceability';
import {
  alcanceYLimites,
  criteriosLectura,
  notaciones,
} from '@/content/notaciones';
import { glosario } from '@/content/glosario';
import {
  colorTipo,
  elementos as elementosArchimate,
  etiquetaTipo,
  vistas as vistasArchimate,
  type AmCapa,
} from '@/content/archimate';
import {
  CadenaTrazabilidad,
  ComparacionAsIsToBe,
  Gantt,
  MapaAplicaciones,
  MapaCadenaValor,
  MapaCapacidades,
  MapaCapas,
  MapaDespliegue,
  MapaNotaciones,
  MatrizBrechas,
} from '@/components/diagrams/overview';
import { LeyendaMer, Mer } from '@/components/diagrams/Mer';
import {
  ArchimateView,
  LeyendaArchimate,
} from '@/components/diagrams/ArchimateView';
import {
  BpmnNovedades,
  BpmnOperativo,
  BpmnSolicitud,
} from '@/components/diagrams/bpmn-flows';

declare global {
  interface Window {
    __DOC_PAGINAS__?: Record<string, number>;
  }
}

const paginas = window.__DOC_PAGINAS__ ?? {};
const pagina = (clave: string) =>
  paginas[clave] ? String(paginas[clave]).padStart(2, '0') : '—';

const etiquetaEstado: Record<string, string> = {
  actual: 'ACTUAL',
  propuesto: 'PROPUESTO',
  brecha: 'BRECHA',
  objetivo: 'OBJETIVO',
};

const tipoProceso: Record<string, string> = {
  estrategico: 'Estratégico',
  principal: 'Principal',
  apoyo: 'Apoyo',
};

const capaArchimate: Record<AmCapa, string> = {
  motivacion: 'Motivación',
  negocio: 'Negocio',
  aplicacion: 'Aplicación',
  tecnologia: 'Tecnología',
};

const indice = [
  { clave: 'ficha', titulo: 'Ficha técnica del documento' },
  { clave: 'contenido', titulo: 'Contenido' },
  { clave: 'resumen', titulo: 'Resumen ejecutivo' },
  { clave: 'cap1', titulo: '01 Estrategia' },
  { clave: 'cap2', titulo: '02 Negocio' },
  { clave: 'cap3', titulo: '03 Información' },
  { clave: 'cap4', titulo: '04 Aplicaciones' },
  { clave: 'cap5', titulo: '05 Tecnología' },
  { clave: 'cap6', titulo: '06 Transformación' },
  { clave: 'cap7', titulo: '07 Roadmap' },
  { clave: 'cap8', titulo: '08 Trazabilidad y método' },
  { clave: 'ia', titulo: 'Declaración de uso de IA' },
  { clave: 'anexoA', titulo: 'Anexo A · Glosario' },
  { clave: 'anexoB', titulo: 'Anexo B · Catálogo ArchiMate' },
  { clave: 'anexoC', titulo: 'Anexo C · Diagramas horizontales' },
];

/* ── Piezas reutilizables ────────────────────────────────────── */

function Estado({ tipo }: { tipo: 'actual' | 'propuesto' | 'brecha' | 'objetivo' }) {
  return (
    <span className={`doc-estado doc-estado-${tipo}`}>
      {etiquetaEstado[tipo]}
    </span>
  );
}

function Lista({ items }: { items: string[] }) {
  return (
    <ul className="doc-lista">
      {items.map((item, i) => (
        <li key={`${i}-${item}`}>{item}</li>
      ))}
    </ul>
  );
}

function Campos({ items }: { items: Array<[string, ReactNode]> }) {
  return (
    <dl className="doc-campos">
      {items.map(([nombre, valor], i) => (
        <div key={`${i}-${nombre}`}>
          <dt>{nombre}</dt>
          <dd>{valor}</dd>
        </div>
      ))}
    </dl>
  );
}

function Registro({
  codigo,
  titulo,
  estado,
  children,
}: {
  codigo: string;
  titulo: string;
  estado?: 'actual' | 'propuesto' | 'brecha' | 'objetivo';
  children: ReactNode;
}) {
  return (
    <article className="doc-registro">
      <header>
        <span className="doc-codigo">{codigo}</span>
        <h3>{titulo}</h3>
        {estado && <Estado tipo={estado} />}
      </header>
      {children}
    </article>
  );
}

function Tabla({
  cabeceras,
  filas,
  clase = '',
}: {
  cabeceras: string[];
  filas: ReactNode[][];
  clase?: string;
}) {
  return (
    <table className={`doc-tabla ${clase}`}>
      <thead>
        <tr>
          {cabeceras.map((c, i) => (
            <th key={`${i}-${c}`}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {filas.map((fila, i) => (
          <tr key={i}>
            {fila.map((celda, j) => (
              <td key={j}>{celda}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Bloque({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <section className="doc-bloque">
      <h3>{titulo}</h3>
      {children}
    </section>
  );
}

function Nota({ children }: { children: ReactNode }) {
  return <aside className="doc-nota">{children}</aside>;
}

function Capitulo({
  numero,
  titulo,
  children,
}: {
  numero: string;
  titulo: string;
  children: ReactNode;
}) {
  return (
    <section className="doc-seccion">
      <header className="doc-encabezado-capitulo">
        <span className="doc-numero-capitulo">CAPÍTULO {numero}</span>
        <h1 className="doc-marcador">CAPÍTULO {numero} · {titulo}</h1>
        <span className="doc-regla-dorada" />
      </header>
      {children}
    </section>
  );
}

function Figura({
  numero,
  titulo,
  descripcion,
  comoLeer,
  children,
}: {
  numero: string;
  titulo: string;
  descripcion: string;
  comoLeer: string;
  children: ReactNode;
}) {
  return (
    <figure className="doc-figura">
      <figcaption>
        <span>FIGURA {numero}</span>
        <h2>{titulo}</h2>
        <p>{descripcion}</p>
      </figcaption>
      <div className="doc-lienzo">{children}</div>
      <p className="doc-como-leer">
        <strong>Cómo leerlo.</strong> {comoLeer}
      </p>
    </figure>
  );
}

/* ── Parte vertical: portada, cuerpo y anexos de texto ──────── */

function Portada() {
  return (
    <section className="doc-portada">
      <div className="doc-membrete">
        <div>
          <span className="doc-membrete-universidad">{institucional.universidad}</span>
          <span className="doc-membrete-seccional">{institucional.seccional}</span>
        </div>
        <div className="doc-membrete-linea" />
        <span className="doc-membrete-facultad">{institucional.facultad}</span>
      </div>
      <div className="doc-portada-titulo">
        <span className="doc-portada-etiqueta">Producto académico · {institucional.asignatura}</span>
        <h1>Arquitectura<br />Empresarial</h1>
        <h2>{institucional.empresa}</h2>
        <div className="doc-regla-dorada doc-regla-grande" />
        <p className="doc-portada-bajada">
          Dossier completo del portal interactivo: estrategia, negocio, información,
          aplicaciones, tecnología, transformación, roadmap y trazabilidad.
        </p>
        <p className="doc-enlace-portal">
          Portal interactivo:{' '}
          <a href={institucional.urlPortal} target="_blank" rel="noreferrer">
            {institucional.urlPortal}
          </a>
        </p>
      </div>
      <div className="doc-portada-ficha">
        <Campos
          items={[
            ['Asignatura', institucional.asignatura],
            ['Docente', institucional.docente],
            ['Integrantes', institucional.integrantes.join(' · ')],
            ['Periodo', institucional.periodo],
            ['Versión', '1.0'],
            ['Lugar', declaracionIA.firma.lugar],
          ]}
        />
      </div>
      <p className="doc-portada-pie">
        Universidad Libre · Seccional Barranquilla · {institucional.anio}
      </p>
    </section>
  );
}

function Ficha() {
  return (
    <section className="doc-seccion doc-break">
      <h1 className="doc-marcador">FICHA TÉCNICA DEL DOCUMENTO</h1>
      <div className="doc-regla-dorada" />
      <p className="doc-intro">
        Este dossier recoge íntegramente el contenido del portal de Arquitectura
        Empresarial de {institucional.empresa}. Es un ejercicio académico sobre una
        empresa ficticia; por tanto, toda cifra es una estimación declarada y toda
        solución tecnológica se presenta como escenario objetivo.
      </p>
      <p className="doc-enlace-portal doc-enlace-portal-ficha">
        Acceso al portal interactivo:{' '}
        <a href={institucional.urlPortal} target="_blank" rel="noreferrer">
          {institucional.urlPortal}
        </a>
      </p>
      <div className="doc-dos-columnas">
        <Bloque titulo="Identificación académica">
          <Campos
            items={[
              ['Universidad', institucional.universidad],
              ['Seccional', institucional.seccional],
              ['Facultad', institucional.facultad],
              ['Asignatura', institucional.asignatura],
              ['Docente', institucional.docente],
              ['Integrantes', institucional.integrantes.join(' · ')],
              ['Periodo', institucional.periodo],
              ['Organización estudiada', institucional.empresa],
            ]}
          />
        </Bloque>
        <Bloque titulo="Alcance del modelo">
          <Lista
            items={[
              '5 objetivos estratégicos con indicador, línea base y meta.',
              '8 capacidades con madurez actual y objetivo.',
              '14 procesos con dueño, entradas, salidas e indicadores.',
              '8 actores con matriz RACI.',
              '15 entidades con diccionario de datos y modelo relacional.',
              '7 aplicaciones propuestas y 12 integraciones documentadas.',
              '8 brechas, 4 fases y 20 actividades en 18 meses.',
              '5 vistas ArchiMate 3.2 y 3 diagramas BPMN 2.0.',
            ]}
          />
        </Bloque>
      </div>
      <Bloque titulo="Método, notaciones y convenciones">
        <Tabla
          cabeceras={['Elemento', 'Versión', 'Función en este documento']}
          filas={notaciones.map((n) => [
            n.nombre,
            n.version,
            `${n.rol}. ${n.descripcion}`,
          ])}
        />
        <p className="doc-pie-nota">
          TOGAF ADM se usa como método de ordenación; ArchiMate describe las
          relaciones entre capas; BPMN modela el comportamiento de los procesos;
          el MER define la estructura de la información.
        </p>
      </Bloque>
      <Bloque titulo="Estado de los contenidos">
        <Campos
          items={[
            [
              'ACTUAL',
              'Mecanismo con el que la operación se ejecuta hoy: correo, hojas de cálculo, mensajería y registros físicos.',
            ],
            [
              'PROPUESTO',
              'Escenario de arquitectura objetivo. No implica que el sistema o la infraestructura exista hoy.',
            ],
            [
              'BRECHA',
              'Diferencia verificable entre la situación actual y la objetivo, vinculada a una fase del roadmap.',
            ],
            [
              'OBJETIVO',
              'Resultado esperado con indicador, meta y trazabilidad hacia procesos, datos y aplicaciones.',
            ],
          ]}
        />
        <Nota>
          Los identificadores OE, CA, PE/PM/PA, AC, EN, AP, IN, BR, FA y AM son
          estables en todo el dossier y permiten verificar cada relación.
        </Nota>
      </Bloque>
    </section>
  );
}

function Contenido() {
  return (
    <section className="doc-seccion doc-break">
      <h1 className="doc-marcador">ÍNDICE GENERAL</h1>
      <div className="doc-regla-dorada" />
      <p className="doc-intro">
        Los números de página corresponden al PDF final, incluida la portada.
        Las figuras de gran formato se agrupan en el Anexo C.
      </p>
      <ol className="doc-indice">
        {indice.map((entrada) => (
          <li key={entrada.clave}>
            <span>{entrada.titulo}</span>
            <span className="doc-indice-puntos" />
            <span className="doc-indice-pagina">{pagina(entrada.clave)}</span>
          </li>
        ))}
      </ol>
      <Bloque titulo="Cómo navegar este dossier">
        <Lista
          items={[
            'Los ocho capítulos siguen el orden del ciclo TOGAF ADM y del menú del portal.',
            'Cada capítulo expande todas las fichas que en el portal se muestran de forma progresiva.',
            'El Anexo A contiene el glosario integrado; el Anexo B, el catálogo ArchiMate completo.',
            'El Anexo C presenta en A4 horizontal los diagramas anchos, con leyenda y guía de lectura.',
          ]}
        />
      </Bloque>
    </section>
  );
}

function Resumen() {
  return (
    <section className="doc-seccion doc-break">
      <h1 className="doc-marcador">RESUMEN EJECUTIVO — SÍNTESIS</h1>
      <div className="doc-regla-dorada" />
      <p className="doc-intro doc-intro-grande">{proposito}</p>
      <div className="doc-kpis">
        {[
          ['08', 'módulos del portal'],
          ['05', 'objetivos estratégicos'],
          ['14', 'procesos modelados'],
          ['15', 'entidades de información'],
          ['07', 'aplicaciones propuestas'],
          ['18', 'meses de transformación'],
        ].map(([valor, etiqueta]) => (
          <div key={etiqueta}>
            <strong>{valor}</strong>
            <span>{etiqueta}</span>
          </div>
        ))}
      </div>
      <Bloque titulo="Situación actual">
        <p>
          La operación de {institucional.empresa} se sostiene hoy con correo,
          hojas de cálculo, mensajería y registros físicos. El pedido no tiene una
          versión oficial, el inventario se concilia por conteo, el estado del
          cliente depende de una llamada al analista y los indicadores se calculan
          de forma manual. Los procesos funcionan por costumbre y el conocimiento
          está concentrado en unas pocas personas.
        </p>
      </Bloque>
      <Bloque titulo="Arquitectura objetivo">
        <p>
          La propuesta organiza la empresa alrededor de un sistema dueño del
          pedido (OMS), un sistema de inventario (WMS), un sistema de transporte
          (TMS), una capacidad transversal de trazabilidad y un portal único.
          La plataforma se apoya en nube gestionada, red segmentada, servicios
          con segundo factor de autenticación, respaldos verificados y controles
          de seguridad alineados con la protección de datos personales.
        </p>
      </Bloque>
      <Bloque titulo="Decisiones estructurales">
        <Lista
          items={[
            'Un solo sistema de registro por dato: las demás aplicaciones lo consultan mediante interfaces.',
            'La trazabilidad se alimenta de eventos reales de OMS, WMS y TMS; no es un registro paralelo.',
            'El portal consume servicios y no replica lógica de negocio.',
            'Transportadoras y operadores de HUB se tratan como parte de la arquitectura, con esquemas mínimos de intercambio.',
            'La nube precede al centro de datos propio, en coherencia con el modelo sin activos logísticos.',
          ]}
        />
      </Bloque>
      <Bloque titulo="Secuencia de transformación">
        <Tabla
          cabeceras={['Fase', 'Periodo', 'Lema', 'Resultado central']}
          filas={fases.map((f) => [
            `${f.id} · ${f.nombre}`,
            `Meses ${f.inicio + 1}–${f.fin}`,
            f.lema,
            f.objetivo,
          ])}
        />
      </Bloque>
      <Bloque titulo="Riesgos que requieren atención directiva">
        <Lista
          items={[
            'Adopción del personal del HUB, que no depende jerárquicamente de LogiFlow.',
            'Publicar eventos de trazabilidad sin confirmación del sistema de origen.',
            'Heterogeneidad tecnológica de las transportadoras aliadas.',
            'Convertir el tablero de indicadores en un reporte sin decisiones asociadas.',
          ]}
        />
      </Bloque>
      <Nota>
        El horizonte es de {horizonteMeses} meses. Todas las metas son
        estimaciones académicas y ninguna fase se presenta como ejecutada.
      </Nota>
    </section>
  );
}

function CapituloEstrategia() {
  return (
    <Capitulo numero="01" titulo="ESTRATEGIA">
      <p className="doc-intro">
        La estrategia fija el rumbo y define las capacidades que la arquitectura
        debe habilitar. Corresponde a las fases preliminar y A de TOGAF ADM.
      </p>
      <Bloque titulo="Misión, visión y propósito">
        <Campos
          items={[
            ['Misión', mision],
            ['Visión', vision],
            ['Propuesta de valor', proposito],
          ]}
        />
      </Bloque>
      <Bloque titulo="Valores organizacionales">
        <Tabla
          cabeceras={['Valor', 'Significado operativo']}
          filas={valores.map((v) => [v.nombre, v.descripcion])}
        />
      </Bloque>
      <Bloque titulo="Objetivos estratégicos">
        {objetivos.map((o) => (
          <Registro key={o.id} codigo={o.id} titulo={o.titulo} estado="objetivo">
            <Campos
              items={[
                ['Descripción', o.descripcion],
                ['Indicador', o.indicador],
                ['Línea base', o.lineaBase],
                ['Meta', o.meta],
                ['Horizonte', o.horizonte],
                ['Capacidades', o.capacidades.join(' · ')],
                ['Procesos', o.procesos.join(' · ')],
              ]}
            />
          </Registro>
        ))}
      </Bloque>
      <Bloque titulo="Capacidades empresariales">
        <Tabla
          cabeceras={['ID', 'Capacidad', 'Descripción', 'Madurez', 'Procesos']}
          clase="doc-tabla-compacta"
          filas={capacidades.map((c) => [
            c.id,
            c.nombre,
            c.descripcion,
            `${c.madurezActual} → ${c.madurezObjetivo}`,
            c.procesos.join(' · '),
          ])}
        />
      </Bloque>
      <Bloque titulo="Modelo de negocio · nueve bloques">
        <div className="doc-tarjetas">
          {propuestaValor.map((b) => (
            <div key={b.id} className="doc-tarjeta">
              <span>{b.id}</span>
              <h4>{b.titulo}</h4>
              <Lista items={b.items} />
            </div>
          ))}
        </div>
      </Bloque>
      <Bloque titulo="Principios de arquitectura">
        {principios.map((p) => (
          <Registro key={p.id} codigo={p.id} titulo={p.nombre}>
            <p>{p.justificacion}</p>
          </Registro>
        ))}
      </Bloque>
      <Nota>
        La vista ArchiMate de motivación (AM-01) se presenta en el Anexo C,
        figura F-05, y su catálogo de elementos en el Anexo B.
      </Nota>
    </Capitulo>
  );
}

function CapituloNegocio() {
  return (
    <Capitulo numero="02" titulo="NEGOCIO">
      <p className="doc-intro">
        El capítulo responde cómo opera la organización para entregar su
        propuesta de valor. Corresponde a la fase B de TOGAF ADM.
      </p>
      <Bloque titulo="Cadena de valor">
        <Tabla
          cabeceras={['Actividad', 'Descripción', 'Procesos']}
          filas={cadenaValor.map((c) => [
            `${c.id} · ${c.nombre}`,
            c.descripcion,
            c.procesos.join(' · '),
          ])}
        />
      </Bloque>
      <Bloque titulo="Actores">
        {actores.map((a) => (
          <Registro key={a.id} codigo={a.id} titulo={a.nombre}>
            <Campos
              items={[
                ['Tipo', a.tipo === 'interno' ? 'Interno' : 'Externo'],
                ['Rol', a.rol],
                ['Procesos', a.procesos.join(' · ')],
                ['Aplicaciones', a.aplicaciones.join(' · ')],
              ]}
            />
            <span className="doc-subtitulo-campo">Responsabilidades</span>
            <Lista items={a.responsabilidades} />
          </Registro>
        ))}
      </Bloque>
      <Bloque titulo="Procesos">
        {procesos.map((p) => (
          <Registro
            key={p.id}
            codigo={p.id}
            titulo={p.nombre}
            estado={p.bpmn ? 'objetivo' : undefined}
          >
            <Campos
              items={[
                ['Tipo', tipoProceso[p.tipo]],
                ['Propósito', p.proposito],
                ['Dueño', p.dueno],
                ['Objetivos', p.objetivoIds.join(' · ')],
                ['Entradas', p.entradas.join(' · ')],
                ['Salidas', p.salidas.join(' · ')],
                [
                  'Datos',
                  p.datos.map((d) => `${d.entidad} ${nombreEntidad(d.entidad)} (${d.uso})`).join(' · '),
                ],
                ['Aplicaciones', p.aplicaciones.length ? p.aplicaciones.join(' · ') : 'Sin sistema dedicado'],
              ]}
            />
            <span className="doc-subtitulo-campo">Indicadores</span>
            <Tabla
              cabeceras={['Indicador', 'Meta']}
              filas={p.indicadores.map((i) => [i.nombre, i.meta])}
            />
            {p.bpmn && (
              <p className="doc-pie-nota">
                Comportamiento modelado en BPMN: {p.bpmn}. Figuras F-10 a F-12
                del Anexo C.
              </p>
            )}
            {p.nota && <p className="doc-pie-nota">{p.nota}</p>}
          </Registro>
        ))}
      </Bloque>
      <Bloque titulo="Matriz RACI">
        <p className="doc-pie-nota">
          R = ejecuta · A = responde · C = consulta · I = informa · · = sin participación.
        </p>
        <Tabla
          cabeceras={['Proceso', ...actores.map((a) => a.id)]}
          clase="doc-tabla-raci"
          filas={procesos.map((p) => [
            p.id,
            ...actores.map((a) => raci[p.id]?.[a.id] || '·'),
          ])}
        />
      </Bloque>
      <Nota>
        Los diagramas BPMN de solicitud, operación y novedades se presentan a
        tamaño completo en el Anexo C (figuras F-10, F-11 y F-12).
      </Nota>
    </Capitulo>
  );
}

function CapituloInformacion() {
  return (
    <Capitulo numero="03" titulo="INFORMACIÓN">
      <p className="doc-intro">
        La información se define una sola vez y se relaciona de forma explícita.
        Corresponde a la fase C de TOGAF ADM, en su componente de datos.
      </p>
      <Bloque titulo="Modelo entidad-relación y diccionario de datos">
        {entidades.map((e) => (
          <Registro key={e.id} codigo={e.id} titulo={e.nombre}>
            <Campos
              items={[
                ['Dominio', e.dominio],
                ['Propósito', e.proposito],
              ]}
            />
            <span className="doc-subtitulo-campo">Atributos</span>
            <Tabla
              cabeceras={['Atributo', 'Tipo', 'Regla', 'Descripción']}
              clase="doc-tabla-compacta"
              filas={e.atributos.map((a) => [
                `${a.nombre}${a.pk ? ' · PK' : ''}${a.fk ? ` · FK ${a.fk}` : ''}`,
                a.tipo,
                a.obligatorio ? 'Obligatorio' : 'Opcional',
                a.descripcion,
              ])}
            />
            <span className="doc-subtitulo-campo">Relaciones</span>
            <ul className="doc-lista doc-lista-corta">
              {e.relaciones.map((r, i) => (
                <li key={i}>
                  <strong>{r.cardinalidad}</strong> · {nombreEntidad(r.hacia)} — {r.descripcion}
                </li>
              ))}
            </ul>
          </Registro>
        ))}
      </Bloque>
      <Bloque titulo="Flujos de información">
        <Tabla
          cabeceras={['ID', 'Origen', 'Destino', 'Datos', 'Frecuencia', 'Medio', 'Proceso']}
          clase="doc-tabla-compacta"
          filas={flujosInformacion.map((f) => [
            f.id,
            f.origen,
            f.destino,
            f.datos,
            f.frecuencia,
            f.medio,
            f.proceso,
          ])}
        />
      </Bloque>
      <Bloque titulo="Matriz proceso–entidad">
        <p>
          La matriz se deriva de los datos declarados en cada proceso. Indica
          qué procesos crean (C), leen (R), actualizan (U) o combinan esas
          acciones sobre cada entidad. Su versión completa, con las 15 columnas,
          se presenta en el Anexo C, figura F-19.
        </p>
        <Tabla
          cabeceras={['Proceso', 'Entidades y uso']}
          filas={matrizCrud.map((m) => [
            `${m.proceso} · ${m.nombre}`,
            Object.entries(m.celdas)
              .map(([entidad, uso]) => `${nombreEntidad(entidad)} (${uso})`)
              .join(' · '),
          ])}
        />
      </Bloque>
      <Nota>
        El MER completo, con las 15 entidades y sus cardinalidades, está en el
        Anexo C, figura F-13. La entidad asociativa EN-15 DetallePedido resuelve
        la relación muchos a muchos entre pedido y producto.
      </Nota>
    </Capitulo>
  );
}

function CapituloAplicaciones() {
  return (
    <Capitulo numero="04" titulo="APLICACIONES">
      <p className="doc-intro">
        Los sistemas propuestos soportan los procesos y se integran mediante
        interfaces documentadas. Corresponde a la fase C de TOGAF ADM, en su
        componente de aplicaciones.
      </p>
      <Nota>
        Todos los sistemas de este capítulo son <strong>PROPUESTOS</strong>. La
        columna «situación actual» describe el mecanismo manual que se sustituye.
      </Nota>
      <Bloque titulo="Sistemas y responsabilidades">
        {aplicaciones.map((a) => (
          <Registro key={a.id} codigo={a.id} titulo={`${a.sigla} · ${a.nombre}`} estado="propuesto">
            <Campos
              items={[
                ['Propósito', a.proposito],
                ['Situación actual', a.estadoActual],
                ['Criticidad', a.criticidad],
                ['Fase de entrega', a.fase],
                ['Usuarios', a.usuarios.join(' · ')],
                ['Procesos', a.procesos.join(' · ')],
                ['Entidades', a.entidades.join(' · ')],
                ['Objetivos', a.objetivoIds.join(' · ')],
                ['Brechas', a.brechas.join(' · ')],
              ]}
            />
            <span className="doc-subtitulo-campo">Módulos</span>
            <Tabla
              cabeceras={['Módulo', 'Descripción', 'Procesos']}
              clase="doc-tabla-compacta"
              filas={a.modulos.map((m) => [m.nombre, m.descripcion, m.procesos.join(' · ')])}
            />
            <span className="doc-subtitulo-campo">Decisión de arquitectura</span>
            <p>{a.decision}</p>
          </Registro>
        ))}
      </Bloque>
      <Bloque titulo="Integraciones">
        <Tabla
          cabeceras={['ID', 'Origen', 'Destino', 'Datos', 'Protocolo', 'Frecuencia', 'Tipo']}
          clase="doc-tabla-compacta"
          filas={integraciones.map((i) => [
            i.id,
            nombreApp(i.origen),
            nombreApp(i.destino),
            i.datos,
            i.protocolo,
            i.frecuencia,
            i.tipo,
          ])}
        />
        <Lista
          items={integraciones
            .filter((i) => i.nota)
            .map((i) => `${i.id} (${nombreApp(i.origen)} → ${nombreApp(i.destino)}): ${i.nota}`)}
        />
      </Bloque>
      <Nota>
        El mapa de aplicaciones e integraciones se presenta en el Anexo C,
        figura F-14.
      </Nota>
    </Capitulo>
  );
}

function CapituloTecnologia() {
  return (
    <Capitulo numero="05" titulo="TECNOLOGÍA">
      <p className="doc-intro">
        La capa tecnológica describe la plataforma objetivo sobre la que se
        ejecutan los servicios de negocio. Corresponde a la fase D de TOGAF ADM.
      </p>
      <Nota>
        Todo elemento de este capítulo es <strong>PROPUESTO</strong>. No se
        describe infraestructura existente.
      </Nota>
      <Bloque titulo="Capas tecnológicas">
        {capasTecnologia.map((c) => (
          <Registro key={c.id} codigo={c.id} titulo={c.nombre} estado="propuesto">
            <p>{c.descripcion}</p>
            <Tabla
              cabeceras={['Elemento', 'Función', 'Especificación', 'Estado']}
              clase="doc-tabla-compacta"
              filas={c.elementos.map((e) => [
                e.nombre,
                e.funcion,
                e.especificacion,
                'Propuesto',
              ])}
            />
          </Registro>
        ))}
      </Bloque>
      <Bloque titulo="Servicios gestionados">
        <Tabla
          cabeceras={['Servicio', 'Uso', 'Modelo']}
          filas={serviciosGestionados.map((s) => [s.servicio, s.uso, s.modelo])}
        />
      </Bloque>
      <Bloque titulo="Controles de seguridad">
        {controlesSeguridad.map((c) => (
          <Bloque key={c.dominio} titulo={c.dominio}>
            <Lista items={c.controles} />
          </Bloque>
        ))}
      </Bloque>
      <Bloque titulo="Cumplimiento normativo">
        <Tabla
          cabeceras={['Norma o referencia', 'Alcance', 'Aplicación en la arquitectura']}
          filas={cumplimiento.map((c) => [c.norma, c.alcance, c.aplicacion])}
        />
      </Bloque>
      <Bloque titulo="Continuidad del negocio">
        <Campos
          items={[
            ['Disponibilidad objetivo', continuidad.disponibilidadObjetivo],
            ['RTO', continuidad.rto],
            ['RPO', continuidad.rpo],
            ['Respaldo', continuidad.respaldo],
            ['Pruebas', continuidad.pruebas],
            ['Escenario de desastre', continuidad.escenarioDesastre],
            ['Limitación', continuidad.limitacion],
          ]}
        />
      </Bloque>
      <Bloque titulo="Dimensionamiento estimado">
        <Tabla
          cabeceras={['Variable', 'Estimación', 'Nota']}
          filas={dimensionamiento.map((d) => [d.variable, d.estimacion, d.nota])}
        />
      </Bloque>
      <Nota>
        El diagrama de despliegue se presenta en el Anexo C, figura F-15, y la
        vista ArchiMate de tecnología en la figura F-09.
      </Nota>
    </Capitulo>
  );
}

function CapituloTransformacion() {
  return (
    <Capitulo numero="06" titulo="TRANSFORMACIÓN">
      <p className="doc-intro">
        Este capítulo compara la arquitectura actual con la objetivo y justifica
        cada cambio. Corresponde a las fases E y F de TOGAF ADM.
      </p>
      <Bloque titulo="Comparación por capas">
        <Tabla
          cabeceras={['Capa', 'Situación actual', 'Arquitectura objetivo', 'Cambio']}
          filas={comparacionCapas.map((c) => [c.capa, c.actual, c.objetivo, c.cambio])}
        />
      </Bloque>
      <Bloque titulo="Análisis de brechas">
        {brechas.map((b) => (
          <Registro key={b.id} codigo={b.id} titulo={b.titulo} estado="brecha">
            <Campos
              items={[
                ['Capa afectada', b.capa],
                ['Situación actual', b.situacionActual],
                ['Situación objetivo', b.situacionObjetivo],
                ['Impacto', `${b.impacto} / 5`],
                ['Esfuerzo', `${b.esfuerzo} / 5`],
                ['Fase', b.fase],
                ['Objetivos', b.objetivoIds.join(' · ')],
                ['Procesos', b.procesos.join(' · ')],
                ['Aplicaciones', b.aplicaciones.length ? b.aplicaciones.join(' · ') : 'Sin sistema dedicado'],
                ['Riesgo', b.riesgo],
                ['Mitigación', b.mitigacion],
              ]}
            />
          </Registro>
        ))}
      </Bloque>
      <Bloque titulo="Priorización">
        <p>
          La matriz de impacto y esfuerzo se presenta en el Anexo C, figura F-18.
          Las brechas con mayor impacto y menor esfuerzo se atienden en la fase 1;
          las que requieren cambio tecnológico se distribuyen entre las fases 2 y 4.
        </p>
      </Bloque>
      <Nota>
        La comparación visual entre arquitectura actual y objetivo está en el
        Anexo C, figura F-17.
      </Nota>
    </Capitulo>
  );
}

function CapituloRoadmap() {
  return (
    <Capitulo numero="07" titulo="ROADMAP">
      <p className="doc-intro">
        El plan de migración ordena el cambio en {horizonteMeses} meses y define
        responsables, entregables, hitos y criterios de éxito. Corresponde a las
        fases F y G de TOGAF ADM.
      </p>
      {fases.map((f) => (
        <Registro key={f.id} codigo={f.id} titulo={f.nombre} estado="objetivo">
          <Campos
            items={[
              ['Lema', f.lema],
              ['Periodo', `Meses ${f.inicio + 1} a ${f.fin}`],
              ['Objetivo', f.objetivo],
              ['Brechas atendidas', f.brechas.join(' · ')],
              ['Aplicaciones', f.aplicaciones.length ? f.aplicaciones.join(' · ') : 'Ninguna: fase de gobierno'],
            ]}
          />
          <span className="doc-subtitulo-campo">Actividades</span>
          <Tabla
            cabeceras={['Actividad', 'Responsable', 'Inicio y duración', 'Entregable']}
            clase="doc-tabla-compacta"
            filas={f.actividades.map((a) => [
              a.nombre,
              a.responsable,
              `Mes ${a.inicio + 1} · ${a.duracion} mes(es)`,
              a.entregable,
            ])}
          />
          <span className="doc-subtitulo-campo">Hitos</span>
          <Lista items={f.hitos.map((h) => `${h.nombre} — mes ${h.mes}`)} />
          <span className="doc-subtitulo-campo">Criterios de éxito</span>
          <Lista items={f.criteriosExito} />
          <span className="doc-subtitulo-campo">Riesgo principal</span>
          <p>{f.riesgoPrincipal}</p>
        </Registro>
      ))}
      <Nota>
        El cronograma Gantt se presenta en el Anexo C, figura F-16.
      </Nota>
    </Capitulo>
  );
}

function CapituloTrazabilidad() {
  return (
    <Capitulo numero="08" titulo="TRAZABILIDAD Y MÉTODO">
      <p className="doc-intro">
        Este capítulo cierra el ciclo: conecta cada objetivo estratégico con
        procesos, datos, aplicaciones, brechas y fases, y explica el método y
        las notaciones empleadas.
      </p>
      <Bloque titulo="Cadenas de trazabilidad">
        {cadenas.map((c) => (
          <Registro key={c.objetivo.id} codigo={c.objetivo.id} titulo={c.objetivo.titulo} estado="objetivo">
            <Campos
              items={[
                ['Indicador', c.objetivo.indicador],
                ['Meta', c.objetivo.meta],
                ['Procesos', c.procesos.map((p) => `${p.id} ${p.nombre}`).join(' · ')],
                ['Entidades', c.entidades.map((e) => `${e.id} ${e.nombre}`).join(' · ')],
                ['Aplicaciones', c.aplicaciones.map((a) => `${a.id} ${a.sigla}`).join(' · ')],
                ['Brechas', c.brechas.map((b) => `${b.id} ${b.titulo}`).join(' · ')],
                ['Fases', c.fases.map((f) => `${f.id} ${f.nombre}`).join(' · ')],
              ]}
            />
            <p className="doc-pie-nota">
              Vista gráfica de esta cadena en el Anexo C: {c.objetivo.id}.
            </p>
          </Registro>
        ))}
      </Bloque>
      <Bloque titulo="Correspondencia con el ciclo ADM">
        <Tabla
          cabeceras={['Módulo', 'Fase ADM', 'Nombre de la fase', 'Pregunta que responde']}
          filas={capas.map((c) => [c.nombre, c.fase, c.faseNombre, c.pregunta])}
        />
      </Bloque>
      <Bloque titulo="Fases del ciclo ADM utilizadas">
        <Tabla
          cabeceras={['Fase', 'Nombre', 'Descripción', 'Módulo del portal']}
          filas={fasesAdm.map((f) => [f.fase, f.nombre, f.descripcion, f.modulo])}
        />
      </Bloque>
      <Bloque titulo="Notaciones y criterios">
        <Tabla
          cabeceras={['Notación', 'Pregunta', 'Dónde vive', 'Qué no hace']}
          filas={notaciones.map((n) => [n.nombre, n.pregunta, n.dondeVive, n.noHace])}
        />
        <Lista items={criteriosLectura.map((c) => `${c.titulo}: ${c.texto}`)} />
      </Bloque>
      <Bloque titulo="Alcance y límites">
        {alcanceYLimites.map((a) => (
          <Bloque key={a.tipo} titulo={a.tipo}>
            <Lista items={a.items} />
          </Bloque>
        ))}
      </Bloque>
      <Nota>
        El mapa de capas, la cadena de valor y el mapa de notaciones están en
        el Anexo C, figuras F-01, F-03 y F-04. Las cinco vistas ArchiMate están
        en las figuras F-05 a F-09.
      </Nota>
    </Capitulo>
  );
}

function Declaracion() {
  return (
    <section className="doc-seccion doc-break">
      <h1 className="doc-marcador">DECLARACIÓN DE USO DE INTELIGENCIA ARTIFICIAL</h1>
      <div className="doc-regla-dorada" />
      <Campos
        items={[
          ['Versión', declaracionIA.version],
          ['Título', declaracionIA.titulo],
        ]}
      />
      <p className="doc-intro">{declaracionIA.resumen}</p>
      {declaracionIA.clausulas.map((c) => (
        <Registro key={c.numero} codigo={`CLÁUSULA ${c.numero}`} titulo={c.titulo}>
          <p>{c.texto}</p>
        </Registro>
      ))}
      <Bloque titulo="Registro de emisión">
        <Campos
          items={[
            ['Lugar', declaracionIA.firma.lugar],
            ['Fecha', `${institucional.anio}`],
            ['Nota', declaracionIA.firma.nota],
            ['Autores', institucional.integrantes.join(' · ')],
          ]}
        />
      </Bloque>
      <Nota>
        Esta declaración se muestra en el portal únicamente desde el pie de
        página, conserva la redacción genérica del producto y no nombra
        herramientas específicas.
      </Nota>
    </section>
  );
}

function AnexoGlosario() {
  const categorias = Array.from(new Set(glosario.map((t) => t.categoria)));
  return (
    <section className="doc-seccion doc-break">
      <h1 className="doc-marcador">ANEXO A · GLOSARIO</h1>
      <div className="doc-regla-dorada" />
      <p className="doc-intro">
        {glosario.length} términos utilizados en el portal, agrupados por
        categoría. Es el mismo glosario integrado que se consulta desde cualquier
        página del producto interactivo.
      </p>
      {categorias.map((categoria) => (
        <Bloque key={categoria} titulo={categoria}>
          <Tabla
            cabeceras={['Término', 'Definición']}
            filas={glosario
              .filter((t) => t.categoria === categoria)
              .map((t) => [t.termino, t.definicion])}
          />
        </Bloque>
      ))}
    </section>
  );
}

function AnexoArchiMate() {
  const capas = (['motivacion', 'negocio', 'aplicacion', 'tecnologia'] as AmCapa[]);
  const relaciones = [
    ['realización', 'realiza', 'Discontinua'],
    ['servicio', 'sirve a', 'Continua'],
    ['asignación', 'asignado a', 'Continua'],
    ['influencia', 'influye', 'Discontinua · dorada'],
    ['acceso', 'accede', 'Discontinua'],
    ['composición', 'compone', 'Continua'],
  ];
  return (
    <section className="doc-seccion doc-break">
      <h1 className="doc-marcador">ANEXO B · CATÁLOGO ARCHIMATE 3.2</h1>
      <div className="doc-regla-dorada" />
      <p className="doc-intro">
        Catálogo único de los {elementosArchimate.length} elementos y las
        {vistasArchimate.length} vistas utilizadas en el modelo. Los elementos
        reutilizan los identificadores del resto del portal cuando existe una
        correspondencia directa.
      </p>
      <Bloque titulo="Convenciones de formas y relaciones">
        <Tabla
          cabeceras={['Relación', 'Lectura', 'Trazo']}
          filas={relaciones}
        />
        <div className="doc-tarjetas">
          {capas.map((capa) => (
            <div
              key={capa}
              className="doc-tarjeta doc-tarjeta-capa"
              style={{ borderTopColor: colorTipo[capa].borde }}
            >
              <h4>{capaArchimate[capa]}</h4>
              <p style={{ color: colorTipo[capa].texto }}>
                {elementosArchimate.filter((e) => e.capa === capa).length} elementos
              </p>
            </div>
          ))}
        </div>
        <Lista
          items={Object.entries(etiquetaTipo).map(
            ([tipo, etiqueta]) => `${tipo} · ${etiqueta}`,
          )}
        />
      </Bloque>
      {capas.map((capa) => (
        <Bloque key={capa} titulo={`Elementos · capa ${capaArchimate[capa]}`}>
          <Tabla
            cabeceras={['ID', 'Elemento', 'Tipo', 'Referencia', 'Descripción']}
            clase="doc-tabla-compacta"
            filas={elementosArchimate
              .filter((e) => e.capa === capa)
              .map((e) => [e.id, e.nombre, etiquetaTipo[e.tipo], e.ref ?? '—', e.descripcion])}
          />
        </Bloque>
      ))}
      <Bloque titulo="Vistas definidas">
        <Tabla
          cabeceras={['ID', 'Vista', 'Pregunta', 'Descripción']}
          filas={vistasArchimate.map((v) => [v.id, v.nombre, v.preguntas, v.descripcion])}
        />
      </Bloque>
    </section>
  );
}

function MatrizCrudHorizontal() {
  return (
    <Tabla
      cabeceras={['Proceso', ...entidades.map((e) => e.id)]}
      clase="doc-tabla-crud"
      filas={matrizCrud.map((m) => [
        m.proceso,
        ...entidades.map((e) => m.celdas[e.id] || '·'),
      ])}
    />
  );
}

function DocumentoVertical() {
  return (
    <main className="doc doc-vertical">
      <Portada />
      <Ficha />
      <Contenido />
      <Resumen />
      <CapituloEstrategia />
      <CapituloNegocio />
      <CapituloInformacion />
      <CapituloAplicaciones />
      <CapituloTecnologia />
      <CapituloTransformacion />
      <CapituloRoadmap />
      <CapituloTrazabilidad />
      <Declaracion />
      <AnexoGlosario />
      <AnexoArchiMate />
    </main>
  );
}

/* ── Parte horizontal: Anexo C ───────────────────────────────── */

function DocumentoHorizontal() {
  return (
    <main className="doc doc-horizontal">
      <section className="doc-seccion doc-break">
        <h1 className="doc-marcador">ANEXO C · DIAGRAMAS EN FORMATO HORIZONTAL</h1>
        <div className="doc-regla-dorada" />
        <p className="doc-intro">
          Veinticuatro figuras agrupadas para preservar la legibilidad de los
          diagramas anchos del portal. Cada figura conserva su título, su
          descripción, su leyenda y una guía de lectura. Todas se derivan del
          mismo modelo de contenido que alimenta la interfaz web.
        </p>
        <Nota>
          Los colores siguen la identidad visual del portal: navy #102B46,
          turquoise #087E8B, gris claro #F0F4F8 y dorado #EAAE42. Los estados
          ACTUAL y PROPUESTO se distinguen en cada diagrama según corresponda.
        </Nota>
      </section>

      <Figura
        numero="F-01"
        titulo="Mapa de capas"
        descripcion="Las ocho capas del portal y la pregunta que responde cada una."
        comoLeer="Se recorre de arriba hacia abajo: cada capa hereda las decisiones de la anterior. Transformación, roadmap y trazabilidad cierran el ciclo."
      >
        <MapaCapas />
      </Figura>
      <Figura
        numero="F-02"
        titulo="Mapa de capacidades"
        descripcion="Las ocho capacidades, su madurez actual y su madurez objetivo."
        comoLeer="La barra clara muestra la madurez actual y la oscura la meta. Una capacidad con salto grande concentra esfuerzo de transformación."
      >
        <MapaCapacidades />
      </Figura>
      <Figura
        numero="F-03"
        titulo="Cadena de valor"
        descripcion="Actividades primarias de LogiFlow y su correspondencia con los procesos."
        comoLeer="Las actividades se leen en el orden en que la mercancía avanza desde el cliente hasta la entrega; debajo se indican los procesos que las ejecutan."
      >
        <MapaCadenaValor />
      </Figura>
      <Figura
        numero="F-04"
        titulo="Mapa de notaciones"
        descripcion="TOGAF ADM, ArchiMate, BPMN y MER: qué aporta cada una y qué no hace."
        comoLeer="El mapa separa método, lenguaje de arquitectura, notación de proceso y notación de datos. Ninguna sustituye a las demás."
      >
        <MapaNotaciones />
      </Figura>

      {vistasArchimate.map((vista, i) => (
        <Figura
          key={vista.id}
          numero={`F-${String(i + 5).padStart(2, '0')}`}
          titulo={vista.nombre}
          descripcion={vista.descripcion}
          comoLeer={vista.comoLeer}
        >
          <ArchimateView vista={vista} />
          {i === 0 && <LeyendaArchimate />}
        </Figura>
      ))}

      <Figura
        numero="F-10"
        titulo="BPMN · Solicitud y validación del servicio"
        descripcion="Comportamiento del proceso PM-01 desde la solicitud hasta la programación."
        comoLeer="Cada carril corresponde a un participante. Los eventos marcan inicio y fin; las compuertas indican decisiones y las líneas de dato muestran la información que se registra."
      >
        <BpmnSolicitud />
      </Figura>
      <Figura
        numero="F-11"
        titulo="BPMN · Recolección, almacenamiento, preparación y entrega"
        descripcion="Flujo operativo de los procesos PM-02 a PM-06."
        comoLeer="El recorrido sigue la mercancía: recolección, ingreso al HUB, alistamiento y entrega. Cada etapa deja un evento de trazabilidad."
      >
        <BpmnOperativo />
      </Figura>
      <Figura
        numero="F-12"
        titulo="BPMN · Gestión de novedades"
        descripcion="Registro, análisis, contención y cierre de incidentes del pedido."
        comoLeer="La novedad se abre, se clasifica por impacto, se atiende y se cierra con acción documentada; el cierre alimenta la mejora continua."
      >
        <BpmnNovedades />
      </Figura>

      <Figura
        numero="F-13"
        titulo="Modelo entidad-relación"
        descripcion="Las 15 entidades, sus atributos clave y sus cardinalidades."
        comoLeer="Cada caja es una entidad; los atributos PK y FK aparecen al inicio. Los extremos de las líneas indican uno o muchos. La relación Pedido–Producto pasa por la entidad asociativa DetallePedido."
      >
        <Mer />
        <LeyendaMer />
      </Figura>
      <Figura
        numero="F-14"
        titulo="Mapa de aplicaciones e integraciones"
        descripcion="Siete sistemas propuestos y doce interfaces documentadas."
        comoLeer="El OMS ocupa el centro: recibe la solicitud del portal, coordina WMS y TMS, alimenta trazabilidad y origina la facturación. Las flechas muestran dependencia de servicio, no posesión de datos."
      >
        <MapaAplicaciones />
      </Figura>
      <Figura
        numero="F-15"
        titulo="Despliegue tecnológico y arquitectura"
        descripcion="Arquitectura de despliegue propuesta y Gantt de las cuatro fases."
        comoLeer="El borde filtra el tráfico y la red privada agrupa cómputo, integración y datos. Cada dispositivo de campo se conecta mediante enlace cifrado y ninguno accede directamente a la base de datos."
      >
        <MapaDespliegue />
      </Figura>
      <Figura
        numero="F-16"
        titulo="Cronograma de transformación"
        descripcion="Actividades, hitos y solapamiento entre fases."
        comoLeer="Las barras se leen por mes. Los hitos marcan puntos de verificación; el solapamiento entre fases muestra dependencias, no ejecución simultánea de todo el.portafolio."
      >
        <Gantt />
      </Figura>
      <Figura
        numero="F-17"
        titulo="Comparación arquitectura actual y objetivo"
        descripcion="Situación actual, escenario objetivo y cambio por capa."
        comoLeer="Cada fila contrasta un estado ACTUAL con su propuesta. La columna de cambio resume la decisión estructural que justifica la inversión."
      >
        <ComparacionAsIsToBe />
      </Figura>
      <Figura
        numero="F-18"
        titulo="Matriz de brechas"
        descripcion="Impacto y esfuerzo de las ocho brechas, con su fase de atención."
        comoLeer="Las brechas situadas arriba a la izquierda combinan alto impacto y menor esfuerzo; por eso se atienden primero. La fase indicada coincide con la ficha del capítulo 6."
      >
        <MatrizBrechas />
      </Figura>
      <Figura
        numero="F-19"
        titulo="Matriz proceso–entidad (CRUD)"
        descripcion="Uso de las 15 entidades por los 14 procesos."
        comoLeer="C=crea, R=lee, U=actualiza y las combinaciones CR, CU, RU o CRU indican varias acciones sobre la misma entidad. Un punto significa que el proceso no usa esa entidad."
      >
        <MatrizCrudHorizontal />
      </Figura>

      {cadenas.map((cadena, i) => (
        <Figura
          key={cadena.objetivo.id}
          numero={`F-${String(i + 20).padStart(2, '0')}`}
          titulo={`Trazabilidad · ${cadena.objetivo.id}`}
          descripcion={cadena.objetivo.titulo}
          comoLeer="La cadena se lee de arriba hacia abajo: objetivo, proceso, entidad, aplicación, brecha y fase. Si un eslabón falta, la decisión estratégica no se materializa en la operación."
        >
          <CadenaTrazabilidad cadena={cadena} />
        </Figura>
      ))}
    </main>
  );
}

export default function Documento() {
  const parte = new URLSearchParams(window.location.search).get('parte');
  return parte === 'horizontal' ? <DocumentoHorizontal /> : <DocumentoVertical />;
}
