# LogiFlow Caribe · Portal de Arquitectura Empresarial

Producto académico final de la asignatura **Arquitectura Empresarial** — Universidad Libre, Seccional Barranquilla.
Docente: **Ing. Emiro Berrio**. Integrantes: **Alejandro Cancino** y **Daniel Vega**.

**Portal publicado:** https://alejo-090.github.io/LogiFlow-Caribe/  
**Repositorio:** https://github.com/Alejo-090/LogiFlow-Caribe

LogiFlow Caribe es una **empresa ficticia** creada exclusivamente para este ejercicio. Todo lo que aparece como
sistema, infraestructura o integración es una **arquitectura objetivo (PROPUESTA)**: nada se presenta como
implementado. La capa **ACTUAL** describe mecanismos hipotéticos de operación, no una instalación real.

---

## 1. Cómo abrir el portal

### Opción A · sin instalación (recomendada para sustentación)

Versión publicada en GitHub Pages: https://alejo-090.github.io/LogiFlow-Caribe/  
El repositorio publica automáticamente `docs/index.html` mediante `.github/workflows/pages.yml`.

Para abrir el archivo directamente desde disco, dar doble clic a:

```
dist/index.html
```

El build se genera como **un único archivo HTML autocontenido**: CSS, JavaScript, iconos y diagramas están
incrustados. Funciona sin conexión, sin Node, sin servidor y se puede copiar a una memoria USB.

### Opción B · desde el código fuente

Requiere **Node.js 20+**.

```bash
npm install
npm run dev        # desarrollo local
npm run validate   # validación de integridad del modelo
npm run build      # genera dist/index.html
```

---

## 2. Qué contiene el portal

| # | Ruta | Módulo | Pregunta que responde |
|---|------|--------|------------------------|
| 01 | `/` | Inicio | Panorama general y acceso a las ocho capas |
| 02 | `/estrategia` | Estrategia | ¿Hacia dónde va la organización y con qué capacidades? |
| 03 | `/negocio` | Negocio | ¿Cómo opera para entregar su propuesta de valor? |
| 04 | `/informacion` | Información | ¿Qué información sostiene la operación y cómo se relaciona? |
| 05 | `/aplicaciones` | Aplicaciones | ¿Qué sistemas soportan los procesos y cómo se integran? |
| 06 | `/tecnologia` | Tecnología | ¿Sobre qué infraestructura se sostiene todo lo anterior? |
| 07 | `/transformacion` | Transformación | ¿Qué debe cambiar y por qué? |
| 08 | `/roadmap` | Roadmap | ¿En qué orden, con qué responsables y en cuánto tiempo? |
| 09 | `/trazabilidad` | Trazabilidad | ¿Cómo se conecta una decisión estratégica con un servidor? |
| 10 | `/prototipo` | Prototipo | Demostración navegable de la plataforma propuesta |
| 11 | `/metodo` | Método | Marco, notaciones, criterios y límites del ejercicio |
| 12 | `/declaracion-ia` | Declaración de IA | Transparencia sobre el uso de herramientas de apoyo |

El portal usa rutas `hash` (`#/modulo`), por lo que funciona igual en un servidor estático que abriendo el archivo
directamente desde disco.

### Modelo

- **5** objetivos estratégicos con indicador, línea base y meta.
- **8** capacidades con madurez actual y objetivo.
- **14** procesos de negocio: 3 estratégicos, 6 principales y 5 de apoyo, con dueño, entradas, salidas y RACI.
- **15** entidades de información con diccionario de atributos, relaciones, flujos y matriz proceso–dato.
- **7** aplicaciones propuestas y **12** integraciones documentadas.
- **8** brechas con impacto, esfuerzo, riesgo, mitigación y fase asignada.
- **4** fases de transformación en **18 meses**, con actividades, hitos y criterios de éxito.
- **5** vistas ArchiMate 3.2: motivación, negocio, aplicación, tecnología y realización extremo a extremo.
- **19** piezas gráficas declaradas en SVG, con leyenda y párrafo «cómo leerlo».

### Notaciones

| Notación | Rol | Dónde se ve |
|----------|-----|-------------|
| **TOGAF ADM 10** | Método: ordena las decisiones | Insignias por capa y tabla en `/metodo` |
| **ArchiMate 3.2** | Lenguaje: expresa relaciones tipadas | Cinco vistas en Estrategia, Negocio, Aplicaciones, Tecnología y Trazabilidad |
| **BPMN 2.0** | Comportamiento de proceso | Tres diagramas en `/negocio` |
| **MER** | Estructura de datos | Modelo entidad-relación en `/informacion` |

---

## 3. Estructura del código

```
src/
├── config/           Datos institucionales, capas y fases ADM
├── content/          Modelo de arquitectura (única fuente de verdad)
│   ├── strategy.ts       Objetivos y capacidades
│   ├── business.ts       Procesos, actores, RACI y cadena de valor
│   ├── data-model.ts     15 entidades, relaciones, flujos y matriz CRUD
│   ├── applications.ts   7 aplicaciones y 12 integraciones
│   ├── technology.ts     Capas, servicios, seguridad y continuidad
│   ├── transformation.ts 8 brechas y comparación As-Is / To-Be
│   ├── roadmap.ts        4 fases, hitos y criterios de éxito
│   ├── traceability.ts   Cadenas objetivo → proceso → dato → sistema → fase
│   ├── archimate.ts      Catálogo y 5 vistas ArchiMate
│   ├── prototipo.ts      Datos simulados y trazabilidad de las seis pantallas
│   └── validate.ts       Validador de integridad referencial
├── components/
│   ├── ui.tsx            Primitivas de interfaz reutilizables
│   ├── Layout.tsx        Cabecera, navegación, búsqueda, glosario y recorrido guiado
│   ├── diagrams/         SVG: base, BPMN, MER, ArchiMate y vistas generales
│   └── prototipo/        Shell y pantallas de la demostración navegable
├── pages/            12 páginas del portal
├── lib/              Búsqueda global y tonos por capa
└── index.css         Sistema de diseño (tokens, impresión, utilidades)
```

El contenido se define **una sola vez** en `src/content/` y se renderiza en tablas, tarjetas, diagramas y cadenas de
trazabilidad. Eso evita que una cifra dicha en el texto contradiga lo que muestra un diagrama.

---

## 4. Verificación

```bash
npm run validate
```

Salida esperada: **Errores: 0 · Avisos: 0 — Modelo íntegro**.

El validador comprueba que cada referencia (OE, CA, PM, AC, EN, AP, IN, BR, FA, AM, capacidades y fases ADM) apunte
a un elemento existente. El resultado también se muestra en `/trazabilidad` y en el pie de página del portal.

Verificación adicional de entrega:

```bash
npm run build
node scripts/revisar.mjs   # requiere Google Chrome en la ruta por defecto
```

El script recorre las 12 rutas, detecta errores de consola y desbordamiento horizontal en escritorio y móvil.

Para probar las interacciones del prototipo (radicar pedido, filtrar, avanzar estados, registrar novedad, recibir
inventario, asignar transporte y reiniciar):

```bash
npm run qa:prototipo
```

---

## 5. Funciones de apoyo a la sustentación

- **Recorrido guiado** de 10 estaciones, con notas de «qué decir» en cada una.
- **Buscador global** (`⌘K` / `Ctrl+K`) que indexa objetivos, capacidades, procesos, entidades, aplicaciones,
  integraciones, brechas y vistas ArchiMate.
- **Glosario integrado** accesible desde la cabecera y desde cualquier término resaltado.
- **Barra de progreso** de lectura y navegación entre capas al final de cada módulo.
- **Estilos de impresión**: `/declaracion-ia` y el resto del portal se imprimen sin navegación ni controles.
- **Distintivos ACTUAL / PROPUESTO** en cada capa.
- **Prototipo navegable** en `/prototipo`: seis pantallas conectadas al modelo, con estado local que se reinicia al
  recargar. Incluye una franja permanente de aviso y, al pie de cada pantalla, los identificadores de aplicaciones,
  procesos, entidades y objetivos que la sustentan. **No forma parte del PDF**.

---

## 6. Dossier PDF

El dossier completo se genera con:

```bash
npm run pdf
```

Requiere Google Chrome (ruta por defecto de Windows o macOS/Linux; se puede override con `CHROME_PATH`). El script
compila el portal, imprime la ruta oculta `/documento` en A4 vertical y el Anexo C en A4 horizontal, combina ambas
partes con `pdf-lib`, localiza los encabezados reales con `pdf.js` para rellenar el índice con páginas verdaderas y
añade encabezado, numeración, metadatos y marcadores PDF. El resultado queda en:

```
documentos/LogiFlow-Caribe-Arquitectura-Empresarial.pdf
```

Para verificar el archivo sin abrirlo (índice, marcadores, texto, orientación y ausencia del prototipo):

```bash
npm run pdf:check
```

Contenido: portada, ficha técnica, índice general, resumen ejecutivo, ocho capítulos, declaración de uso de IA y
anexos A (glosario), B (catálogo ArchiMate 3.2) y C (diagramas anchos en A4 horizontal). La portada y la ficha
incluyen la URL del portal como enlace clicable. El prototipo interactivo se entrega solo en el portal, no en este
documento.

---

## 7. Declaración de uso de inteligencia artificial

El portal incluye una declaración completa, accesible desde el pie de página con el enlace
**«Declaración de uso de IA»**, en la ruta `/declaracion-ia`, en `/metodo` y en este README.

> Para la elaboración de este producto académico se utilizó un asistente de inteligencia artificial generativa como
> herramienta de apoyo, bajo supervisión y validación permanente de los integrantes del equipo. Se empleó para
> estructurar contenido, asistir la redacción, especificar y generar código de la aplicación y verificar la coherencia
> de referencias cruzadas. La definición del modelo, las decisiones de arquitectura y la aprobación final son de autoría
> del equipo, que asume la responsabilidad plena sobre el contenido presentado. LogiFlow Caribe es ficticia y las cifras
> son estimaciones declaradas, no datos reales.

Versión de la declaración: **1.0**. Lugar: Barranquilla, Colombia.

---

## 8. Nota sobre el modelo de datos

El modelo cuenta con **15 entidades**. Se incorporó **EN-15 DetallePedido** como entidad asociativa para resolver la
relación muchos a muchos entre **Pedido** y **Producto**: un pedido contiene varios productos y un producto aparece en
varios pedidos. Sin esta entidad, atributos como cantidad, precio unitario y subtotal no tendrían un lugar definido y
el MER presentaría una cardinalidad incorrecta. La entidad participa en los flujos de información, en la matriz
proceso–dato y en la cadena de trazabilidad, y está incluida en la validación de integridad.
