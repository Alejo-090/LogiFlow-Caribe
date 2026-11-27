/**
 * Capa Información — entidades, diccionario de datos, relaciones y flujos.
 * La matriz proceso–entidad se deriva de los datos declarados en cada proceso:
 * una sola fuente de verdad, sin posibilidad de contradicción.
 */

import { procesos } from './business';

export type Atributo = {
  nombre: string;
  tipo: string;
  obligatorio: boolean;
  pk?: boolean;
  fk?: string;
  descripcion: string;
};

export type Relacion = {
  hacia: string;
  cardinalidad: string;
  descripcion: string;
};

export type Entidad = {
  id: string;
  nombre: string;
  proposito: string;
  atributos: Atributo[];
  relaciones: Relacion[];
  dominio: 'comercial' | 'operativo' | 'almacenamiento' | 'transporte' | 'seguimiento' | 'financiero' | 'seguridad';
};

export const entidades: Entidad[] = [
  {
    id: 'EN-01',
    nombre: 'Cliente',
    dominio: 'comercial',
    proposito:
      'Empresa que contrata los servicios logísticos. Es el titular de la relación comercial y del acuerdo de servicio.',
    atributos: [
      { nombre: 'id_cliente', tipo: 'Entero', obligatorio: true, pk: true, descripcion: 'Identificador único del cliente.' },
      { nombre: 'razon_social', tipo: 'Texto (160)', obligatorio: true, descripcion: 'Nombre legal de la empresa.' },
      { nombre: 'nit', tipo: 'Texto (20)', obligatorio: true, descripcion: 'Número de identificación tributaria. Único por cliente.' },
      { nombre: 'sector', tipo: 'Texto (60)', obligatorio: false, descripcion: 'Sector económico de la empresa.' },
      { nombre: 'contacto_principal', tipo: 'Texto (120)', obligatorio: true, descripcion: 'Persona responsable de la relación operativa.' },
      { nombre: 'correo', tipo: 'Texto (120)', obligatorio: true, descripcion: 'Correo para notificaciones de servicio.' },
      { nombre: 'telefono', tipo: 'Texto (20)', obligatorio: true, descripcion: 'Teléfono de contacto.' },
      { nombre: 'ciudad', tipo: 'Texto (60)', obligatorio: true, descripcion: 'Ciudad principal de operación.' },
      { nombre: 'estado', tipo: 'Texto (20)', obligatorio: true, descripcion: 'Activo, suspendido o inactivo.' },
      { nombre: 'fecha_vinculacion', tipo: 'Fecha', obligatorio: true, descripcion: 'Fecha de inicio de la relación comercial.' },
    ],
    relaciones: [
      { hacia: 'EN-03', cardinalidad: '1 : N', descripcion: 'Un cliente genera uno o varios pedidos.' },
      { hacia: 'EN-02', cardinalidad: '1 : N', descripcion: 'Un cliente puede tener varios usuarios de contacto.' },
      { hacia: 'EN-14', cardinalidad: '1 : N', descripcion: 'Un cliente recibe una o varias facturas.' },
      { hacia: 'EN-04', cardinalidad: '1 : N', descripcion: 'Un cliente registra los productos que desea gestionar.' },
    ],
  },
  {
    id: 'EN-02',
    nombre: 'Usuario',
    dominio: 'seguridad',
    proposito:
      'Persona autorizada a operar la plataforma, sea personal interno de LogiFlow o contacto del cliente. Concentra la identidad y el rol de acceso.',
    atributos: [
      { nombre: 'id_usuario', tipo: 'Entero', obligatorio: true, pk: true, descripcion: 'Identificador único del usuario.' },
      { nombre: 'id_cliente', tipo: 'Entero', obligatorio: false, fk: 'EN-01', descripcion: 'Cliente al que pertenece el usuario, si es externo.' },
      { nombre: 'nombre_completo', tipo: 'Texto (120)', obligatorio: true, descripcion: 'Nombre y apellidos.' },
      { nombre: 'correo', tipo: 'Texto (120)', obligatorio: true, descripcion: 'Credencial de acceso. Único en el sistema.' },
      { nombre: 'rol', tipo: 'Texto (30)', obligatorio: true, descripcion: 'Administrador, analista, bodega, soporte o cliente.' },
      { nombre: 'estado', tipo: 'Texto (20)', obligatorio: true, descripcion: 'Activo, bloqueado o retirado.' },
      { nombre: 'mfa_habilitado', tipo: 'Booleano', obligatorio: true, descripcion: 'Indica si el segundo factor está activo.' },
      { nombre: 'ultimo_acceso', tipo: 'Fecha-hora', obligatorio: false, descripcion: 'Último inicio de sesión registrado.' },
    ],
    relaciones: [
      { hacia: 'EN-01', cardinalidad: 'N : 1', descripcion: 'Un usuario externo pertenece a un cliente.' },
      { hacia: 'EN-12', cardinalidad: '1 : N', descripcion: 'Un usuario registra varios eventos de seguimiento.' },
      { hacia: 'EN-07', cardinalidad: '1 : N', descripcion: 'Un usuario registra movimientos de inventario.' },
    ],
  },
  {
    id: 'EN-03',
    nombre: 'Pedido',
    dominio: 'operativo',
    proposito:
      'Unidad central de trabajo de la operación. Representa la solicitud de servicio aceptada, su estado y sus condiciones de ejecución.',
    atributos: [
      { nombre: 'id_pedido', tipo: 'Entero', obligatorio: true, pk: true, descripcion: 'Identificador único del pedido.' },
      { nombre: 'numero_pedido', tipo: 'Texto (20)', obligatorio: true, descripcion: 'Consecutivo legible por el cliente. Único.' },
      { nombre: 'id_cliente', tipo: 'Entero', obligatorio: true, fk: 'EN-01', descripcion: 'Cliente que solicita el servicio.' },
      { nombre: 'fecha_solicitud', tipo: 'Fecha-hora', obligatorio: true, descripcion: 'Momento en que se recibe la solicitud.' },
      { nombre: 'fecha_compromiso', tipo: 'Fecha-hora', obligatorio: true, descripcion: 'Ventana de entrega comprometida con el cliente.' },
      { nombre: 'tipo_servicio', tipo: 'Texto (30)', obligatorio: true, descripcion: 'Recolección, almacenamiento, distribución o integral.' },
      { nombre: 'origen', tipo: 'Texto (180)', obligatorio: true, descripcion: 'Dirección de recolección.' },
      { nombre: 'destino', tipo: 'Texto (180)', obligatorio: true, descripcion: 'Dirección de entrega.' },
      { nombre: 'estado', tipo: 'Texto (25)', obligatorio: true, descripcion: 'Estado del ciclo de vida del pedido.' },
      { nombre: 'peso_kg', tipo: 'Decimal (10,2)', obligatorio: false, descripcion: 'Peso total declarado.' },
      { nombre: 'volumen_m3', tipo: 'Decimal (10,2)', obligatorio: false, descripcion: 'Volumen total declarado.' },
      { nombre: 'prioridad', tipo: 'Texto (15)', obligatorio: true, descripcion: 'Normal, alta o crítica.' },
    ],
    relaciones: [
      { hacia: 'EN-01', cardinalidad: 'N : 1', descripcion: 'Cada pedido pertenece a un cliente.' },
      { hacia: 'EN-15', cardinalidad: '1 : N', descripcion: 'Un pedido contiene una o varias líneas de producto.' },
      { hacia: 'EN-11', cardinalidad: '1 : N', descripcion: 'Un pedido puede generar uno o varios intentos de entrega.' },
      { hacia: 'EN-12', cardinalidad: '1 : N', descripcion: 'Un pedido acumula los eventos de su trazabilidad.' },
      { hacia: 'EN-13', cardinalidad: '1 : N', descripcion: 'Un pedido puede presentar varias novedades.' },
      { hacia: 'EN-14', cardinalidad: '1 : N', descripcion: 'Un pedido puede facturarse en una o varias facturas.' },
      { hacia: 'EN-07', cardinalidad: '1 : N', descripcion: 'Un pedido origina movimientos de inventario.' },
    ],
  },
  {
    id: 'EN-04',
    nombre: 'Producto',
    dominio: 'comercial',
    proposito:
      'Artículo o referencia que el cliente almacena y distribuye a través de LogiFlow. Define las condiciones de manejo.',
    atributos: [
      { nombre: 'id_producto', tipo: 'Entero', obligatorio: true, pk: true, descripcion: 'Identificador único del producto.' },
      { nombre: 'id_cliente', tipo: 'Entero', obligatorio: true, fk: 'EN-01', descripcion: 'Cliente propietario del producto.' },
      { nombre: 'sku', tipo: 'Texto (40)', obligatorio: true, descripcion: 'Código de referencia del cliente. Único por cliente.' },
      { nombre: 'descripcion', tipo: 'Texto (160)', obligatorio: true, descripcion: 'Nombre comercial del producto.' },
      { nombre: 'categoria', tipo: 'Texto (60)', obligatorio: false, descripcion: 'Familia o categoría del producto.' },
      { nombre: 'unidad_medida', tipo: 'Texto (15)', obligatorio: true, descripcion: 'Unidad, caja, pallet o kilogramo.' },
      { nombre: 'peso_unitario', tipo: 'Decimal (10,3)', obligatorio: false, descripcion: 'Peso por unidad de medida.' },
      { nombre: 'requiere_refrigeracion', tipo: 'Booleano', obligatorio: true, descripcion: 'Define si exige cadena de frío.' },
      { nombre: 'activo', tipo: 'Booleano', obligatorio: true, descripcion: 'Indica si el producto sigue vigente.' },
    ],
    relaciones: [
      { hacia: 'EN-01', cardinalidad: 'N : 1', descripcion: 'Cada producto pertenece a un cliente.' },
      { hacia: 'EN-15', cardinalidad: '1 : N', descripcion: 'Un producto aparece en varias líneas de pedido.' },
      { hacia: 'EN-06', cardinalidad: '1 : N', descripcion: 'Un producto puede tener inventario en varios HUB.' },
    ],
  },
  {
    id: 'EN-05',
    nombre: 'HUB',
    dominio: 'almacenamiento',
    proposito:
      'Centro de almacenamiento alquilado a un operador externo. Representa la capacidad contratada y sus condiciones.',
    atributos: [
      { nombre: 'id_hub', tipo: 'Entero', obligatorio: true, pk: true, descripcion: 'Identificador único del HUB.' },
      { nombre: 'id_proveedor', tipo: 'Entero', obligatorio: true, fk: 'EN-08', descripcion: 'Operador del almacenamiento.' },
      { nombre: 'nombre', tipo: 'Texto (80)', obligatorio: true, descripcion: 'Nombre del centro de almacenamiento.' },
      { nombre: 'direccion', tipo: 'Texto (180)', obligatorio: true, descripcion: 'Ubicación física.' },
      { nombre: 'ciudad', tipo: 'Texto (60)', obligatorio: true, descripcion: 'Municipio donde opera.' },
      { nombre: 'capacidad_m2', tipo: 'Decimal (10,2)', obligatorio: false, descripcion: 'Área contratada en metros cuadrados.' },
      { nombre: 'ocupacion_actual', tipo: 'Decimal (5,2)', obligatorio: false, descripcion: 'Porcentaje de ocupación reportado.' },
      { nombre: 'condiciones', tipo: 'Texto (60)', obligatorio: true, descripcion: 'Seco, refrigerado o mixto.' },
      { nombre: 'estado', tipo: 'Texto (20)', obligatorio: true, descripcion: 'Operativo, en mantenimiento o inactivo.' },
    ],
    relaciones: [
      { hacia: 'EN-08', cardinalidad: 'N : 1', descripcion: 'Cada HUB es operado por un proveedor.' },
      { hacia: 'EN-06', cardinalidad: '1 : N', descripcion: 'Un HUB contiene varios registros de inventario.' },
      { hacia: 'EN-07', cardinalidad: '1 : N', descripcion: 'Un HUB registra varios movimientos de inventario.' },
    ],
  },
  {
    id: 'EN-06',
    nombre: 'Inventario',
    dominio: 'almacenamiento',
    proposito:
      'Saldo de un producto en una ubicación concreta de un HUB. Es la fotografía del stock disponible y reservado.',
    atributos: [
      { nombre: 'id_inventario', tipo: 'Entero', obligatorio: true, pk: true, descripcion: 'Identificador del registro de stock.' },
      { nombre: 'id_producto', tipo: 'Entero', obligatorio: true, fk: 'EN-04', descripcion: 'Producto al que corresponde el saldo.' },
      { nombre: 'id_hub', tipo: 'Entero', obligatorio: true, fk: 'EN-05', descripcion: 'HUB donde se encuentra la mercancía.' },
      { nombre: 'ubicacion', tipo: 'Texto (30)', obligatorio: true, descripcion: 'Pasillo, estante y nivel asignados.' },
      { nombre: 'cantidad_disponible', tipo: 'Entero', obligatorio: true, descripcion: 'Unidades disponibles para alistar.' },
      { nombre: 'cantidad_reservada', tipo: 'Entero', obligatorio: true, descripcion: 'Unidades comprometidas en pedidos.' },
      { nombre: 'lote', tipo: 'Texto (40)', obligatorio: false, descripcion: 'Lote de fabricación o recepción.' },
      { nombre: 'fecha_vencimiento', tipo: 'Fecha', obligatorio: false, descripcion: 'Fecha de vencimiento, si aplica.' },
      { nombre: 'actualizado_en', tipo: 'Fecha-hora', obligatorio: true, descripcion: 'Última actualización del saldo.' },
    ],
    relaciones: [
      { hacia: 'EN-04', cardinalidad: 'N : 1', descripcion: 'Cada saldo corresponde a un producto.' },
      { hacia: 'EN-05', cardinalidad: 'N : 1', descripcion: 'Cada saldo se ubica en un HUB.' },
      { hacia: 'EN-07', cardinalidad: '1 : N', descripcion: 'Un saldo recibe varios movimientos.' },
    ],
  },
  {
    id: 'EN-07',
    nombre: 'MovimientoInventario',
    dominio: 'almacenamiento',
    proposito:
      'Registro histórico de toda variación del inventario. Es el kardex que permite auditar y explicar cada diferencia.',
    atributos: [
      { nombre: 'id_movimiento', tipo: 'Entero', obligatorio: true, pk: true, descripcion: 'Identificador del movimiento.' },
      { nombre: 'id_inventario', tipo: 'Entero', obligatorio: true, fk: 'EN-06', descripcion: 'Saldo afectado.' },
      { nombre: 'id_pedido', tipo: 'Entero', obligatorio: false, fk: 'EN-03', descripcion: 'Pedido que origina el movimiento, si aplica.' },
      { nombre: 'tipo', tipo: 'Texto (20)', obligatorio: true, descripcion: 'Ingreso, salida, ajuste, traslado o devolución.' },
      { nombre: 'cantidad', tipo: 'Entero', obligatorio: true, descripcion: 'Unidades que entran o salen.' },
      { nombre: 'fecha_hora', tipo: 'Fecha-hora', obligatorio: true, descripcion: 'Momento exacto del movimiento.' },
      { nombre: 'id_usuario', tipo: 'Entero', obligatorio: true, fk: 'EN-02', descripcion: 'Responsable de registrar el movimiento.' },
      { nombre: 'observacion', tipo: 'Texto (200)', obligatorio: false, descripcion: 'Justificación, especialmente en ajustes.' },
    ],
    relaciones: [
      { hacia: 'EN-06', cardinalidad: 'N : 1', descripcion: 'Cada movimiento afecta un saldo.' },
      { hacia: 'EN-03', cardinalidad: 'N : 1', descripcion: 'Cada movimiento puede originarse en un pedido.' },
      { hacia: 'EN-02', cardinalidad: 'N : 1', descripcion: 'Cada movimiento tiene un responsable.' },
    ],
  },
  {
    id: 'EN-08',
    nombre: 'Proveedor',
    dominio: 'operativo',
    proposito:
      'Empresa que aporta capacidad operativa: transportadoras, operadores de HUB y proveedores de tecnología o insumos.',
    atributos: [
      { nombre: 'id_proveedor', tipo: 'Entero', obligatorio: true, pk: true, descripcion: 'Identificador único del proveedor.' },
      { nombre: 'razon_social', tipo: 'Texto (160)', obligatorio: true, descripcion: 'Nombre legal.' },
      { nombre: 'nit', tipo: 'Texto (20)', obligatorio: true, descripcion: 'Identificación tributaria.' },
      { nombre: 'tipo', tipo: 'Texto (25)', obligatorio: true, descripcion: 'Transportadora, HUB, tecnología o insumos.' },
      { nombre: 'contacto', tipo: 'Texto (120)', obligatorio: true, descripcion: 'Persona de contacto operativo.' },
      { nombre: 'telefono', tipo: 'Texto (20)', obligatorio: true, descripcion: 'Teléfono de coordinación.' },
      { nombre: 'correo', tipo: 'Texto (120)', obligatorio: false, descripcion: 'Correo para órdenes y notificaciones.' },
      { nombre: 'calificacion', tipo: 'Decimal (3,2)', obligatorio: false, descripcion: 'Evaluación de desempeño de 1 a 5.' },
      { nombre: 'estado', tipo: 'Texto (20)', obligatorio: true, descripcion: 'Activo, suspendido o retirado.' },
    ],
    relaciones: [
      { hacia: 'EN-05', cardinalidad: '1 : N', descripcion: 'Un proveedor puede operar uno o varios HUB.' },
      { hacia: 'EN-09', cardinalidad: '1 : N', descripcion: 'Una transportadora aporta varios vehículos.' },
      { hacia: 'EN-10', cardinalidad: '1 : N', descripcion: 'Una transportadora ejecuta varias rutas.' },
      { hacia: 'EN-14', cardinalidad: '1 : N', descripcion: 'Un proveedor genera cuentas por pagar.' },
    ],
  },
  {
    id: 'EN-09',
    nombre: 'Vehículo',
    dominio: 'transporte',
    proposito:
      'Vehículo aportado por una transportadora aliada, con su capacidad y condiciones de operación.',
    atributos: [
      { nombre: 'id_vehiculo', tipo: 'Entero', obligatorio: true, pk: true, descripcion: 'Identificador único del vehículo.' },
      { nombre: 'id_proveedor', tipo: 'Entero', obligatorio: true, fk: 'EN-08', descripcion: 'Transportadora propietaria.' },
      { nombre: 'placa', tipo: 'Texto (10)', obligatorio: true, descripcion: 'Placa del vehículo. Única.' },
      { nombre: 'tipo', tipo: 'Texto (25)', obligatorio: true, descripcion: 'Camión, furgón, camioneta o moto.' },
      { nombre: 'capacidad_kg', tipo: 'Decimal (10,2)', obligatorio: true, descripcion: 'Capacidad de carga en kilogramos.' },
      { nombre: 'capacidad_m3', tipo: 'Decimal (8,2)', obligatorio: false, descripcion: 'Capacidad volumétrica.' },
      { nombre: 'refrigerado', tipo: 'Booleano', obligatorio: true, descripcion: 'Indica si conserva cadena de frío.' },
      { nombre: 'estado', tipo: 'Texto (20)', obligatorio: true, descripcion: 'Disponible, en ruta o fuera de servicio.' },
    ],
    relaciones: [
      { hacia: 'EN-08', cardinalidad: 'N : 1', descripcion: 'Cada vehículo pertenece a una transportadora.' },
      { hacia: 'EN-10', cardinalidad: '1 : N', descripcion: 'Un vehículo puede ejecutar varias rutas.' },
    ],
  },
  {
    id: 'EN-10',
    nombre: 'Ruta',
    dominio: 'transporte',
    proposito:
      'Plan de desplazamiento que agrupa entregas en un vehículo y una ventana de tiempo determinados.',
    atributos: [
      { nombre: 'id_ruta', tipo: 'Entero', obligatorio: true, pk: true, descripcion: 'Identificador único de la ruta.' },
      { nombre: 'id_vehiculo', tipo: 'Entero', obligatorio: true, fk: 'EN-09', descripcion: 'Vehículo asignado.' },
      { nombre: 'id_proveedor', tipo: 'Entero', obligatorio: true, fk: 'EN-08', descripcion: 'Transportadora responsable.' },
      { nombre: 'fecha_planeada', tipo: 'Fecha', obligatorio: true, descripcion: 'Fecha de ejecución prevista.' },
      { nombre: 'origen', tipo: 'Texto (180)', obligatorio: true, descripcion: 'Punto de partida (HUB o cliente).' },
      { nombre: 'destino', tipo: 'Texto (60)', obligatorio: true, descripcion: 'Municipio o zona de destino.' },
      { nombre: 'distancia_km', tipo: 'Decimal (8,2)', obligatorio: false, descripcion: 'Distancia estimada del recorrido.' },
      { nombre: 'tiempo_estimado_min', tipo: 'Entero', obligatorio: false, descripcion: 'Duración estimada en minutos.' },
      { nombre: 'estado', tipo: 'Texto (20)', obligatorio: true, descripcion: 'Planeada, en curso, cumplida o cancelada.' },
    ],
    relaciones: [
      { hacia: 'EN-09', cardinalidad: 'N : 1', descripcion: 'Cada ruta usa un vehículo.' },
      { hacia: 'EN-08', cardinalidad: 'N : 1', descripcion: 'Cada ruta es ejecutada por una transportadora.' },
      { hacia: 'EN-11', cardinalidad: '1 : N', descripcion: 'Una ruta agrupa varias entregas.' },
    ],
  },
  {
    id: 'EN-11',
    nombre: 'Entrega',
    dominio: 'transporte',
    proposito:
      'Intento de entrega de un pedido en destino. Registra receptor, evidencia y resultado del despacho.',
    atributos: [
      { nombre: 'id_entrega', tipo: 'Entero', obligatorio: true, pk: true, descripcion: 'Identificador del intento de entrega.' },
      { nombre: 'id_pedido', tipo: 'Entero', obligatorio: true, fk: 'EN-03', descripcion: 'Pedido que se entrega.' },
      { nombre: 'id_ruta', tipo: 'Entero', obligatorio: true, fk: 'EN-10', descripcion: 'Ruta en la que se realiza la entrega.' },
      { nombre: 'fecha_hora_entrega', tipo: 'Fecha-hora', obligatorio: false, descripcion: 'Momento efectivo de la entrega.' },
      { nombre: 'receptor_nombre', tipo: 'Texto (120)', obligatorio: false, descripcion: 'Persona que recibe la mercancía.' },
      { nombre: 'receptor_documento', tipo: 'Texto (20)', obligatorio: false, descripcion: 'Documento de identidad del receptor.' },
      { nombre: 'evidencia_url', tipo: 'Texto (255)', obligatorio: false, descripcion: 'Ruta del archivo de foto o firma de entrega.' },
      { nombre: 'estado', tipo: 'Texto (20)', obligatorio: true, descripcion: 'Programada, en ruta, entregada, fallida o reprogramada.' },
      { nombre: 'observaciones', tipo: 'Texto (200)', obligatorio: false, descripcion: 'Notas del conductor o del receptor.' },
    ],
    relaciones: [
      { hacia: 'EN-03', cardinalidad: 'N : 1', descripcion: 'Cada entrega corresponde a un pedido.' },
      { hacia: 'EN-10', cardinalidad: 'N : 1', descripcion: 'Cada entrega se ejecuta dentro de una ruta.' },
      { hacia: 'EN-12', cardinalidad: '1 : N', descripcion: 'Una entrega genera eventos de seguimiento.' },
      { hacia: 'EN-13', cardinalidad: '1 : N', descripcion: 'Una entrega puede presentar novedades.' },
    ],
  },
  {
    id: 'EN-12',
    nombre: 'Seguimiento',
    dominio: 'seguimiento',
    proposito:
      'Bitácora de eventos del pedido. Es la fuente única de la trazabilidad y de lo que el cliente puede consultar.',
    atributos: [
      { nombre: 'id_evento', tipo: 'Entero', obligatorio: true, pk: true, descripcion: 'Identificador del evento.' },
      { nombre: 'id_pedido', tipo: 'Entero', obligatorio: true, fk: 'EN-03', descripcion: 'Pedido al que pertenece el evento.' },
      { nombre: 'id_entrega', tipo: 'Entero', obligatorio: false, fk: 'EN-11', descripcion: 'Entrega asociada, si el evento ocurre en destino.' },
      { nombre: 'tipo_evento', tipo: 'Texto (30)', obligatorio: true, descripcion: 'Solicitud, validación, recolección, ingreso, preparación, despacho, entrega, novedad o cierre.' },
      { nombre: 'fecha_hora', tipo: 'Fecha-hora', obligatorio: true, descripcion: 'Momento en que ocurre el evento.' },
      { nombre: 'id_usuario', tipo: 'Entero', obligatorio: true, fk: 'EN-02', descripcion: 'Responsable de registrar el evento.' },
      { nombre: 'ubicacion', tipo: 'Texto (120)', obligatorio: false, descripcion: 'Lugar o HUB donde ocurre.' },
      { nombre: 'descripcion', tipo: 'Texto (200)', obligatorio: true, descripcion: 'Detalle legible del evento.' },
      { nombre: 'visible_cliente', tipo: 'Booleano', obligatorio: true, descripcion: 'Define si el evento se muestra en el portal del cliente.' },
    ],
    relaciones: [
      { hacia: 'EN-03', cardinalidad: 'N : 1', descripcion: 'Cada evento pertenece a un pedido.' },
      { hacia: 'EN-11', cardinalidad: 'N : 1', descripcion: 'Cada evento puede asociarse a una entrega.' },
      { hacia: 'EN-02', cardinalidad: 'N : 1', descripcion: 'Cada evento tiene un responsable.' },
    ],
  },
  {
    id: 'EN-13',
    nombre: 'Novedad',
    dominio: 'seguimiento',
    proposito:
      'Incidente que altera el curso normal del pedido. Permite medir causas, asignar responsables y cerrar el ciclo de mejora.',
    atributos: [
      { nombre: 'id_novedad', tipo: 'Entero', obligatorio: true, pk: true, descripcion: 'Identificador de la novedad.' },
      { nombre: 'id_pedido', tipo: 'Entero', obligatorio: true, fk: 'EN-03', descripcion: 'Pedido afectado.' },
      { nombre: 'id_entrega', tipo: 'Entero', obligatorio: false, fk: 'EN-11', descripcion: 'Entrega afectada, si ocurre en destino.' },
      { nombre: 'tipo', tipo: 'Texto (30)', obligatorio: true, descripcion: 'Faltante, daño, retraso, dirección errada, rechazo o devolución.' },
      { nombre: 'descripcion', tipo: 'Texto (250)', obligatorio: true, descripcion: 'Relato del hecho reportado.' },
      { nombre: 'fecha_reporte', tipo: 'Fecha-hora', obligatorio: true, descripcion: 'Momento del reporte.' },
      { nombre: 'id_usuario_reporta', tipo: 'Entero', obligatorio: true, fk: 'EN-02', descripcion: 'Quien registra la novedad.' },
      { nombre: 'estado', tipo: 'Texto (20)', obligatorio: true, descripcion: 'Abierta, en análisis, resuelta o cerrada.' },
      { nombre: 'impacto', tipo: 'Texto (15)', obligatorio: true, descripcion: 'Leve, medio o alto.' },
      { nombre: 'accion_tomada', tipo: 'Texto (250)', obligatorio: false, descripcion: 'Acción de contención o corrección aplicada.' },
    ],
    relaciones: [
      { hacia: 'EN-03', cardinalidad: 'N : 1', descripcion: 'Cada novedad afecta un pedido.' },
      { hacia: 'EN-11', cardinalidad: 'N : 1', descripcion: 'Cada novedad puede originarse en una entrega.' },
      { hacia: 'EN-02', cardinalidad: 'N : 1', descripcion: 'Cada novedad tiene un responsable de reporte.' },
    ],
  },
  {
    id: 'EN-14',
    nombre: 'Factura',
    dominio: 'financiero',
    proposito:
      'Documento de cobro por los servicios prestados. Cierra el ciclo operativo y alimenta la medición del margen.',
    atributos: [
      { nombre: 'id_factura', tipo: 'Entero', obligatorio: true, pk: true, descripcion: 'Identificador interno de la factura.' },
      { nombre: 'numero_factura', tipo: 'Texto (20)', obligatorio: true, descripcion: 'Consecutivo fiscal. Único.' },
      { nombre: 'id_cliente', tipo: 'Entero', obligatorio: true, fk: 'EN-01', descripcion: 'Cliente facturado.' },
      { nombre: 'id_pedido', tipo: 'Entero', obligatorio: true, fk: 'EN-03', descripcion: 'Pedido que se factura.' },
      { nombre: 'fecha_emision', tipo: 'Fecha', obligatorio: true, descripcion: 'Fecha de expedición.' },
      { nombre: 'valor_servicio', tipo: 'Decimal (12,2)', obligatorio: true, descripcion: 'Valor base del servicio.' },
      { nombre: 'valor_adicionales', tipo: 'Decimal (12,2)', obligatorio: false, descripcion: 'Cargos adicionales (almacenamiento, preparación).' },
      { nombre: 'iva', tipo: 'Decimal (12,2)', obligatorio: false, descripcion: 'Impuesto aplicable.' },
      { nombre: 'total', tipo: 'Decimal (12,2)', obligatorio: true, descripcion: 'Valor total a pagar.' },
      { nombre: 'estado', tipo: 'Texto (20)', obligatorio: true, descripcion: 'Borrador, emitida, pagada, vencida o anulada.' },
      { nombre: 'fecha_vencimiento', tipo: 'Fecha', obligatorio: true, descripcion: 'Fecha límite de pago.' },
      { nombre: 'fecha_pago', tipo: 'Fecha', obligatorio: false, descripcion: 'Fecha efectiva de pago.' },
    ],
    relaciones: [
      { hacia: 'EN-01', cardinalidad: 'N : 1', descripcion: 'Cada factura se emite a un cliente.' },
      { hacia: 'EN-03', cardinalidad: 'N : 1', descripcion: 'Cada factura corresponde a un pedido.' },
    ],
  },
  {
    id: 'EN-15',
    nombre: 'DetallePedido',
    dominio: 'operativo',
    proposito:
      'Línea de producto dentro de un pedido. Resuelve la relación muchos a muchos entre pedido y producto y conserva las cantidades comprometidas.',
    atributos: [
      { nombre: 'id_detalle', tipo: 'Entero', obligatorio: true, pk: true, descripcion: 'Identificador de la línea.' },
      { nombre: 'id_pedido', tipo: 'Entero', obligatorio: true, fk: 'EN-03', descripcion: 'Pedido al que pertenece la línea.' },
      { nombre: 'id_producto', tipo: 'Entero', obligatorio: true, fk: 'EN-04', descripcion: 'Producto solicitado.' },
      { nombre: 'cantidad_solicitada', tipo: 'Entero', obligatorio: true, descripcion: 'Unidades pedidas por el cliente.' },
      { nombre: 'cantidad_alistada', tipo: 'Entero', obligatorio: false, descripcion: 'Unidades efectivamente preparadas.' },
      { nombre: 'valor_unitario', tipo: 'Decimal (12,2)', obligatorio: false, descripcion: 'Valor declarado por unidad.' },
      { nombre: 'observacion', tipo: 'Texto (160)', obligatorio: false, descripcion: 'Instrucción particular de la línea.' },
    ],
    relaciones: [
      { hacia: 'EN-03', cardinalidad: 'N : 1', descripcion: 'Cada línea pertenece a un pedido.' },
      { hacia: 'EN-04', cardinalidad: 'N : 1', descripcion: 'Cada línea referencia un producto.' },
    ],
  },
];

export const flujosInformacion = [
  {
    id: 'FI-01',
    origen: 'AC-01',
    destino: 'AC-03',
    datos: 'Solicitud de servicio, datos de mercancía y ventana deseada',
    frecuencia: 'Por evento',
    medio: 'Portal web o canal telefónico',
    proceso: 'PM-01',
  },
  {
    id: 'FI-02',
    origen: 'AC-03',
    destino: 'AC-06',
    datos: 'Orden de servicio de recolección o distribución',
    frecuencia: 'Por pedido',
    medio: 'TMS · interfaz con transportadora',
    proceso: 'PM-02 / PM-06',
  },
  {
    id: 'FI-03',
    origen: 'AC-07',
    destino: 'AC-03',
    datos: 'Confirmación de recolección, novedades en ruta y evidencia de entrega',
    frecuencia: 'Por evento',
    medio: 'Aplicación móvil del conductor',
    proceso: 'PM-02 / PM-06',
  },
  {
    id: 'FI-04',
    origen: 'AC-04',
    destino: 'AC-03',
    datos: 'Ingreso a HUB, ubicación asignada y diferencias detectadas',
    frecuencia: 'Por recepción',
    medio: 'WMS · evento de trazabilidad',
    proceso: 'PM-03',
  },
  {
    id: 'FI-05',
    origen: 'AC-05',
    destino: 'AC-02',
    datos: 'Capacidad disponible, ocupación y novedades del sitio',
    frecuencia: 'Semanal',
    medio: 'Reporte del operador del HUB',
    proceso: 'PE-03',
  },
  {
    id: 'FI-06',
    origen: 'AC-03',
    destino: 'AC-01',
    datos: 'Estado del pedido y eventos visibles de trazabilidad',
    frecuencia: 'Tiempo real',
    medio: 'Portal del cliente',
    proceso: 'PM-06',
  },
  {
    id: 'FI-07',
    origen: 'AC-03',
    destino: 'AC-02',
    datos: 'Indicadores operativos, novedades y avance de entregas',
    frecuencia: 'Diaria',
    medio: 'Tablero de indicadores',
    proceso: 'PA-04',
  },
  {
    id: 'FI-08',
    origen: 'AC-02',
    destino: 'AC-08',
    datos: 'Necesidades de capacidad tecnológica y prioridades de inversión',
    frecuencia: 'Mensual',
    medio: 'Comité de arquitectura',
    proceso: 'PE-01',
  },
  {
    id: 'FI-09',
    origen: 'AC-03',
    destino: 'AC-05',
    datos: 'Instrucción de alistamiento y despacho',
    frecuencia: 'Por pedido',
    medio: 'WMS · orden de preparación',
    proceso: 'PM-05',
  },
];

/* ── Derivaciones ─────────────────────────────────────────────── */

export const entidadPorId = (id: string) => entidades.find((e) => e.id === id);

export const procesosDeEntidad = (entidadId: string) =>
  procesos.filter((p) => p.datos.some((d) => d.entidad === entidadId));

export const entidadesDeProceso = (procesoId: string) =>
  procesos.find((p) => p.id === procesoId)?.datos ?? [];

export const matrizCrud = procesos.map((p) => ({
  proceso: p.id,
  nombre: p.nombre,
  celdas: Object.fromEntries(p.datos.map((d) => [d.entidad, d.uso])) as Record<string, string>,
}));

export const nombreEntidad = (id: string) => entidadPorId(id)?.nombre ?? id;
