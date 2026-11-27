/**
 * Verificación rápida del dossier generado.
 * Comprueba índice con páginas reales, marcadores, texto buscable,
 * orientación del Anexo C y ausencia del prototipo en el PDF.
 */
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
pdfjs.GlobalWorkerOptions.workerSrc = pathToFileURL(
  path.join(raiz, 'node_modules', 'pdfjs-dist', 'legacy', 'build', 'pdf.worker.mjs'),
).href;

const archivo = path.join(raiz, 'documentos', 'LogiFlow-Caribe-Arquitectura-Empresarial.pdf');
if (!existsSync(archivo)) throw new Error(`No existe ${archivo}. Ejecuta npm run pdf.`);

const pdf = await pdfjs.getDocument({
  data: new Uint8Array(await readFile(archivo)),
  useSystemFonts: true,
}).promise;

const textos = [];
for (let n = 1; n <= pdf.numPages; n += 1) {
  const pagina = await pdf.getPage(n);
  const contenido = await pagina.getTextContent();
  textos.push(
    contenido.items
      .map((item) => item.str)
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim(),
  );
}

const esquema = await pdf.getOutline();
const resultados = [];
const comprobar = (nombre, ok, detalle = '') => {
  resultados.push(`${ok ? 'OK  ' : 'FAIL'} ${nombre}${detalle ? ` · ${detalle}` : ''}`);
  if (!ok) process.exitCode = 1;
};

comprobar('Archivo generado', true, path.relative(raiz, archivo));
comprobar('Páginas', pdf.numPages >= 90, `${pdf.numPages} páginas`);
comprobar('Marcadores PDF', esquema.length === 15, `${esquema.length} marcadores`);

const indice = textos[3];
const entradas = [
  ['Ficha técnica del documento', 'FICHA TÉCNICA DEL DOCUMENTO', 2],
  ['Contenido', 'ÍNDICE GENERAL', 4],
  ['Resumen ejecutivo', 'RESUMEN EJECUTIVO — SÍNTESIS', 5],
  ['01 Estrategia', 'CAPÍTULO 01 · ESTRATEGIA', 7],
  ['02 Negocio', 'CAPÍTULO 02 · NEGOCIO', 11],
  ['03 Información', 'CAPÍTULO 03 · INFORMACIÓN', 22],
  ['04 Aplicaciones', 'CAPÍTULO 04 · APLICACIONES', 35],
  ['05 Tecnología', 'CAPÍTULO 05 · TECNOLOGÍA', 43],
  ['06 Transformación', 'CAPÍTULO 06 · TRANSFORMACIÓN', 47],
  ['07 Roadmap', 'CAPÍTULO 07 · ROADMAP', 52],
  ['08 Trazabilidad y método', 'CAPÍTULO 08 · TRAZABILIDAD Y MÉTODO', 56],
  ['Declaración de uso de IA', 'DECLARACIÓN DE USO DE INTELIGENCIA ARTIFICIAL', 61],
  ['Anexo A · Glosario', 'ANEXO A · GLOSARIO', 63],
  ['Anexo B · Catálogo ArchiMate', 'ANEXO B · CATÁLOGO ARCHIMATE 3.2', 67],
  ['Anexo C · Diagramas horizontales', 'ANEXO C · DIAGRAMAS EN FORMATO HORIZONTAL', 72],
];

for (const [titulo, marcador, esperada] of entradas) {
  const normalized = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim();
  const aguja = normalized(marcador);
  const paginaReal = textos.findIndex(
    (t, i) => i >= (titulo.startsWith('Ficha') || titulo === 'Contenido' ? 0 : 4) && normalized(t).includes(aguja),
  ) + 1;
  const enIndice = normalized(indice).includes(normalized(titulo));
  comprobar(
    `Índice: ${titulo}`,
    enIndice && paginaReal === esperada,
    `índice=${enIndice ? 'sí' : 'no'} · TOC=${esperada} · real=${paginaReal}`,
  );
}

const todo = textos.join('\n');
comprobar('Texto buscable', todo.includes('TOGAF') && todo.includes('ArchiMate') && todo.includes('BPMN'));
comprobar('Declaración de IA', todo.includes('inteligencia artificial') || todo.toUpperCase().includes('INTELIGENCIA ARTIFICIAL'));
comprobar(
  'URL visible del portal',
  todo.includes('https://alejo-090.github.io/LogiFlow-Caribe/'),
);
comprobar('Sin banner del prototipo', !todo.includes('NO ES UN SISTEMA EN PRODUCCIÓN'));

const anotaciones = [];
for (const numero of [1, 2]) {
  const pagina = await pdf.getPage(numero);
  anotaciones.push(...(await pagina.getAnnotations()));
}
const enlaces = anotaciones
  .filter((a) => a.subtype === 'Link' && a.url)
  .map((a) => a.url);
comprobar(
  'Enlace clicable al portal',
  enlaces.some((url) => url.includes('alejo-090.github.io/LogiFlow-Caribe')),
  `${enlaces.length} enlace(s) PDF`,
);

const anexoC = await pdf.getPage(72);
const { width, height } = anexoC.getViewport({ scale: 1 });
comprobar('Anexo C horizontal', width > height, `${Math.round(width)}×${Math.round(height)} pt`);

const Longitudes = entradas.map(([, , p]) => p);
comprobar('Páginas del índice ordenadas', Longitudes.every((p, i) => i === 0 || p >= Longitudes[i - 1]));

console.log(resultados.join('\n'));
