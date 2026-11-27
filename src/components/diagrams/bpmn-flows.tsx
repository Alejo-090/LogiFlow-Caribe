import { Svg, Nota, COLOR } from './base';
import { Carril, Tarea, Evento, Compuerta, Flujo } from './bpmn';

/* ─────────────────────────────────────────────────────────────
   BPMN-01 · Atención y validación de la solicitud
   ───────────────────────────────────────────────────────────── */

export function BpmnSolicitud() {
  return (
    <Svg ancho={1160} alto={540} etiqueta="BPMN 01: atención y validación de la solicitud de servicio">
      {/* Pool cliente */}
      <rect x={16} y={16} width={1128} height={120} rx={8} fill="#ffffff" stroke={COLOR.ink} strokeWidth={1.6} />
      <rect x={16} y={16} width={112} height={120} rx={8} fill="#eef2f6" stroke={COLOR.ink} strokeWidth={1.6} />
      <rect x={116} y={16} width={12} height={120} fill="#eef2f6" stroke={COLOR.ink} strokeWidth={1.6} />
      <text x={30} y={68} fontSize={10.5} fontWeight={700} fill={COLOR.ink}>
        CLIENTE
      </text>
      <text x={30} y={82} fontSize={8.2} fill={COLOR.inkSoft}>
        empresarial PYME
      </text>
      <text x={30} y={96} fontSize={7.4} fill={COLOR.inkSoft}>
        pool externo
      </text>

      <Evento cx={186} cy={76} tipo="inicio" r={12} etiqueta="Necesidad" />
      <Tarea x={220} y={46} w={150} h={60} titulo="Solicitar el servicio" sub="portal o teléfono" tipo="usuario" color={COLOR.blue} />
      <Tarea x={760} y={46} w={180} h={60} titulo="Recibir cotización y confirmar ventana" tipo="usuario" color={COLOR.blue} />
      <Evento cx={1000} cy={76} tipo="fin" r={13} etiqueta="Acuerdo" />

      {/* Pool LogiFlow */}
      <rect x={16} y={156} width={1128} height={340} rx={8} fill="#ffffff" stroke={COLOR.ink} strokeWidth={1.6} />
      <rect x={16} y={156} width={112} height={340} rx={8} fill={COLOR.ink} />
      <rect x={116} y={156} width={12} height={340} fill={COLOR.ink} />
      <text x={30} y={290} fontSize={10.5} fontWeight={700} fill="#ffffff">
        LOGIFLOW
      </text>
      <text x={30} y={304} fontSize={8.2} fill="#ffffffaa">
        CARIBE
      </text>
      <text x={30} y={318} fontSize={7.4} fill="#ffffff77">
        pool interno
      </text>

      <Carril x={128} y={156} w={1016} h={190} etiqueta="Analista de operaciones" indice="ROL" />
      <Carril x={128} y={346} w={1016} h={150} etiqueta="Sistema de información" indice="SISTEMA" color="#f6f8fa" />

      <Evento cx={180} cy={236} tipo="inicio" r={12} etiqueta="Solicitud recibida" etiquetaAbajo={false} />
      <Tarea x={205} y={206} w={130} h={60} titulo="Recibir y validar solicitud" tipo="usuario" color={COLOR.teal} />
      <Compuerta cx={380} cy={236} simbolo="x" etiqueta="¿Información completa?" />

      <Tarea x={425} y={176} w={160} h={58} titulo="Verificar capacidad y tarifa" tipo="usuario" color={COLOR.teal} />
      <Tarea x={425} y={272} w={172} h={58} titulo="Solicitar datos faltantes" tipo="usuario" color={COLOR.blue} />
      <Evento cx={640} cy={301} tipo="fin" r={12} etiqueta="Devuelta al cliente" />

      <Tarea x={620} y={380} w={160} h={60} titulo="Registrar pedido y radicado" tipo="servicio" color={COLOR.purple} />
      <Tarea x={860} y={176} w={180} h={60} titulo="Confirmar al cliente y programar" tipo="usuario" color={COLOR.teal} />
      <Evento cx={1085} cy={206} tipo="fin" r={13} etiqueta="Pedido confirmado" />

      <Flujo puntos={[[192, 236], [205, 236]]} />
      <Flujo puntos={[[335, 236], [367, 236]]} />
      <Flujo puntos={[[380, 223], [380, 205], [425, 205]]} etiqueta="Sí" />
      <Flujo puntos={[[380, 249], [380, 301], [425, 301]]} etiqueta="No" />
      <Flujo puntos={[[597, 301], [628, 301]]} />
      <Flujo puntos={[[585, 205], [602, 205], [602, 410], [620, 410]]} />
      <Flujo puntos={[[780, 410], [840, 410], [840, 206], [860, 206]]} />
      <Flujo puntos={[[1040, 206], [1072, 206]]} />

      {/* Flujos de mensaje entre pools */}
      <Flujo puntos={[[300, 106], [300, 150], [268, 150], [268, 206]]} mensaje color="blue" etiqueta="solicitud" />
      <Flujo puntos={[[950, 176], [950, 150], [950, 106]]} mensaje color="blue" etiqueta="confirmación" />

      <Nota
        x={150}
        y={430}
        w={430}
        color={COLOR.blue}
        texto="Las líneas discontinuas entre pools son flujos de mensaje: comunican participantes distintos. El cliente no ejecuta tareas internas de LogiFlow."
      />
      <Nota
        x={620}
        y={452}
        w={500}
        color={COLOR.teal}
        texto="La validación ocurre antes de crear el pedido. Si la información está incompleta, no se registra un pedido parcial: se devuelve la solicitud."
      />
    </Svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   BPMN-02 · Ciclo operativo de extremo a extremo
   ───────────────────────────────────────────────────────────── */

const COL = (i: number) => 170 + i * 110;
const W = 92;

export function BpmnOperativo() {
  const yA = 55;
  const yH = 200;
  const yT = 345;
  const yS = 475;
  return (
    <Svg ancho={1160} alto={600} etiqueta="BPMN 02: ciclo operativo de recolección, almacenamiento, preparación y entrega">
      <Carril x={16} y={16} w={1128} h={140} etiqueta="Analista de operaciones" indice="CARRIL 1" color="#f7f9fb" />
      <Carril x={16} y={156} w={1128} h={150} etiqueta="Personal de bodega · HUB" indice="CARRIL 2" />
      <Carril x={16} y={306} w={1128} h={140} etiqueta="Transportadora y conductor" indice="CARRIL 3" color="#f7f9fb" />
      <Carril x={16} y={446} w={1128} h={130} etiqueta="Sistema (OMS · WMS · TMS)" indice="CARRIL 4" />

      <Evento cx={145} cy={86} tipo="inicio" r={12} etiqueta="Pedido confirmado" etiquetaAbajo={false} />

      <Tarea x={COL(0)} y={yA} w={W} h={62} titulo="Programar recolección y ruta" tipo="usuario" color={COLOR.teal} />
      <Tarea x={COL(1)} y={yT} w={W} h={62} titulo="Recolectar mercancía" sub="acta en origen" tipo="usuario" color={COLOR.blue} />
      <Tarea x={COL(2)} y={yH} w={W} h={62} titulo="Recibir y ubicar en HUB" tipo="usuario" color={COLOR.teal} />
      <Tarea x={COL(3)} y={yH} w={W} h={62} titulo="Alistar, empacar y despachar" tipo="usuario" color={COLOR.teal} />
      <Tarea x={COL(4)} y={yT} w={W} h={62} titulo="Transportar y entregar" sub="evidencia en destino" tipo="usuario" color={COLOR.blue} />
      <Tarea x={COL(5)} y={yS} w={W} h={62} titulo="Registrar eventos de trazabilidad" tipo="servicio" color={COLOR.purple} />
      <Tarea x={COL(6)} y={yA} w={W} h={62} titulo="Cerrar pedido y facturar" tipo="servicio" color={COLOR.purple} />

      <Evento cx={COL(7) + 40} cy={86} tipo="fin" r={13} etiqueta="Pedido cerrado" />

      <Flujo puntos={[[157, 86], [COL(0), 86]]} />
      <Flujo puntos={[[COL(0) + W, 86], [COL(1) - 12, 86], [COL(1) - 12, 376], [COL(1), 376]]} etiqueta="orden de servicio" />
      <Flujo puntos={[[COL(1) + W, 376], [COL(1) + W + 10, 376], [COL(1) + W + 10, 231], [COL(2), 231]]} />
      <Flujo puntos={[[COL(2) + W, 231], [COL(3), 231]]} etiqueta="conforme" />
      <Flujo puntos={[[COL(3) + W, 231], [COL(4) - 10, 231], [COL(4) - 10, 376], [COL(4), 376]]} />
      <Flujo puntos={[[COL(4) + W, 376], [COL(5) - 10, 376], [COL(5) - 10, 506], [COL(5), 506]]} etiqueta="evento de entrega" />
      <Flujo puntos={[[COL(5) + W, 506], [COL(6) - 10, 506], [COL(6) - 10, 86], [COL(6), 86]]} />
      <Flujo puntos={[[COL(6) + W, 86], [COL(7) + 27, 86]]} etiqueta="entrega facturable" />

      <Nota
        x={170}
        y={300}
        w={330}
        color={COLOR.copper}
        texto="Excepción: si la mercancía llega incompleta o dañada, el flujo se deriva a BPMN-03. La conformidad se verifica antes de alistar."
      />
      <Nota
        x={COL(5) - 20}
        y={560}
        w={420}
        color={COLOR.purple}
        texto="Cada tarea de servicio genera un evento con fecha, responsable y evidencia. Sin ese evento, el estado del pedido no avanza."
      />
    </Svg>
  );
}

/* ─────────────────────────────────────────────────────────────
   BPMN-03 · Gestión de novedades y devoluciones
   ───────────────────────────────────────────────────────────── */

export function BpmnNovedades() {
  return (
    <Svg ancho={1160} alto={520} etiqueta="BPMN 03: gestión de novedades, reposición y devoluciones">
      <Carril x={16} y={16} w={1128} h={120} etiqueta="Cliente" indice="CARRIL 1" color="#f7f9fb" />
      <Carril x={16} y={136} w={1128} h={180} etiqueta="Analista de operaciones" indice="CARRIL 2" />
      <Carril x={16} y={316} w={1128} h={170} etiqueta="HUB y transportadora" indice="CARRIL 3" color="#f7f9fb" />

      <Evento cx={150} cy={226} tipo="inicio" r={12} etiqueta="Novedad reportada" etiquetaAbajo={false} />
      <Tarea x={175} y={196} w={120} h={60} titulo="Clasificar y registrar novedad" tipo="usuario" color={COLOR.teal} />
      <Compuerta cx={340} cy={226} simbolo="x" etiqueta="¿Afecta la mercancía?" />

      <Tarea x={385} y={168} w={135} h={56} titulo="Reprogramar entrega" tipo="usuario" color={COLOR.teal} />
      <Evento cx={575} cy={196} tipo="fin" r={12} etiqueta="Entrega reprogramada" etiquetaAbajo={false} />

      <Tarea x={385} y={360} w={150} h={58} titulo="Verificar y documentar en HUB" tipo="usuario" color={COLOR.teal} />
      <Tarea x={580} y={244} w={160} h={58} titulo="Acordar solución con el cliente" tipo="usuario" color={COLOR.blue} />
      <Compuerta cx={780} cy={273} simbolo="x" etiqueta="¿Se repone la mercancía?" />

      <Tarea x={825} y={350} w={150} h={58} titulo="Reponer y ajustar inventario" tipo="usuario" color={COLOR.teal} />
      <Evento cx={1010} cy={379} tipo="fin" r={12} etiqueta="Novedad resuelta" />

      <Tarea x={825} y={168} w={150} h={58} titulo="Registrar devolución y cierre" tipo="usuario" color={COLOR.blue} />
      <Evento cx={1010} cy={196} tipo="fin" r={12} etiqueta="Devolución cerrada" etiquetaAbajo={false} />

      <Flujo puntos={[[162, 226], [175, 226]]} />
      <Flujo puntos={[[295, 226], [327, 226]]} />
      <Flujo puntos={[[340, 213], [340, 196], [385, 196]]} etiqueta="No" />
      <Flujo puntos={[[520, 196], [563, 196]]} />
      <Flujo puntos={[[340, 239], [340, 389], [385, 389]]} etiqueta="Sí" />
      <Flujo puntos={[[535, 389], [560, 389], [560, 302], [580, 302]]} />
      <Flujo puntos={[[740, 273], [767, 273]]} />
      <Flujo puntos={[[780, 286], [780, 379], [825, 379]]} etiqueta="Sí" />
      <Flujo puntos={[[780, 260], [780, 196], [825, 196]]} etiqueta="No" />
      <Flujo puntos={[[975, 379], [998, 379]]} />
      <Flujo puntos={[[975, 196], [998, 196]]} />

      <Nota
        x={620}
        y={404}
        w={470}
        color={COLOR.copper}
        texto="Toda novedad queda registrada con tipo, impacto y responsable. Ese registro alimenta el indicador de causas recurrentes del proceso PA-04."
      />
    </Svg>
  );
}
