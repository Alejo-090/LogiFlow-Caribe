/**
 * Genera el dossier PDF del portal.
 *
 * Flujo:
 * 1. Abre `dist/index.html#/documento` con Chrome sin interfaz.
 * 2. Imprime por separado la parte vertical (A4) y el Anexo C (A4 horizontal).
 * 3. Combina ambos con pdf-lib.
 * 4. Localiza los encabezados reales con pdf.js para rellenar el índice.
 * 5. Repite la impresión hasta que la paginación se estabiliza.
 * 6. Añade encabezados, numeración, metadatos y marcadores PDF.
 */
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import puppeteer from 'puppeteer-core';
import * as pdfjs from 'pdfjs-dist/legacy/build/pdf.mjs';
import {
  PDFArray,
  PDFDict,
  PDFDocument,
  PDFName,
  PDFNumber,
  PDFString,
  StandardFonts,
  rgb,
} from 'pdf-lib';

const raiz = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

pdfjs.GlobalWorkerOptions.workerSrc = pathToFileURL(
  path.join(raiz, 'node_modules', 'pdfjs-dist', 'legacy', 'build', 'pdf.worker.mjs'),
).href;
const html = pathToFileURL(path.join(raiz, 'dist', 'index.html')).href;
const carpetaSalida = path.join(raiz, 'documentos');
const archivoSalida = path.join(
  carpetaSalida,
  'LogiFlow-Caribe-Arquitectura-Empresarial.pdf',
);

const chrome = [
  process.env.CHROME_PATH,
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((ruta) => ruta && existsSync(ruta));

if (!chrome) {
  throw new Error(
    'No se encontró Chrome. Define CHROME_PATH con la ruta al ejecutable.',
  );
}

const marcadores = [
  ['ficha', 'FICHA TÉCNICA DEL DOCUMENTO'],
  ['contenido', 'ÍNDICE GENERAL'],
  ['resumen', 'RESUMEN EJECUTIVO — SÍNTESIS'],
  ['cap1', 'CAPÍTULO 01 · ESTRATEGIA'],
  ['cap2', 'CAPÍTULO 02 · NEGOCIO'],
  ['cap3', 'CAPÍTULO 03 · INFORMACIÓN'],
  ['cap4', 'CAPÍTULO 04 · APLICACIONES'],
  ['cap5', 'CAPÍTULO 05 · TECNOLOGÍA'],
  ['cap6', 'CAPÍTULO 06 · TRANSFORMACIÓN'],
  ['cap7', 'CAPÍTULO 07 · ROADMAP'],
  ['cap8', 'CAPÍTULO 08 · TRAZABILIDAD Y MÉTODO'],
  ['ia', 'DECLARACIÓN DE USO DE INTELIGENCIA ARTIFICIAL'],
  ['anexoA', 'ANEXO A · GLOSARIO'],
  ['anexoB', 'ANEXO B · CATÁLOGO ARCHIMATE 3.2'],
  ['anexoC', 'ANEXO C · DIAGRAMAS EN FORMATO HORIZONTAL'],
];

const titulosMarcador = [
  ['Ficha técnica', 'ficha'],
  ['Índice general', 'contenido'],
  ['Resumen ejecutivo', 'resumen'],
  ['01 Estrategia', 'cap1'],
  ['02 Negocio', 'cap2'],
  ['03 Información', 'cap3'],
  ['04 Aplicaciones', 'cap4'],
  ['05 Tecnología', 'cap5'],
  ['06 Transformación', 'cap6'],
  ['07 Roadmap', 'cap7'],
  ['08 Trazabilidad y método', 'cap8'],
  ['Declaración de uso de IA', 'ia'],
  ['Anexo A · Glosario', 'anexoA'],
  ['Anexo B · Catálogo ArchiMate', 'anexoB'],
  ['Anexo C · Diagramas horizontales', 'anexoC'],
];

const normalizar = (texto) =>
  texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z0-9]+/g, ' ')
    .trim();

const navegador = await puppeteer.launch({
  headless: true,
  executablePath: chrome,
  args: [
    '--no-sandbox',
    '--disable-dev-shm-usage',
    '--allow-file-access-from-files',
    '--font-render-hinting=none',
  ],
});

async function imprimir(parte, paginas) {
  const pagina = await navegador.newPage();
  await pagina.setViewport({ width: 1500, height: 1100, deviceScaleFactor: 1 });
  await pagina.evaluateOnNewDocument((mapa) => {
    window.__DOC_PAGINAS__ = mapa;
  }, paginas);
  await pagina.goto(`${html}?parte=${parte}#/documento`, {
    waitUntil: 'load',
    timeout: 60_000,
  });
  await pagina.waitForSelector('.doc', { timeout: 30_000 });
  await pagina.evaluate(() => document.fonts.ready);
  await pagina.evaluate(() => new Promise((r) => requestAnimationFrame(() => r())));

  const horizontal = parte === 'horizontal';
  const bytes = await pagina.pdf({
    format: 'A4',
    landscape: horizontal,
    printBackground: true,
    preferCSSPageSize: false,
    displayHeaderFooter: false,
    margin: horizontal
      ? { top: '12mm', right: '12mm', bottom: '12mm', left: '12mm' }
      : { top: '15mm', right: '15mm', bottom: '15mm', left: '15mm' },
  });
  await pagina.close();
  return bytes;
}

async function combinar(vertical, horizontal) {
  const destino = await PDFDocument.create();
  for (const bytes of [vertical, horizontal]) {
    const origen = await PDFDocument.load(bytes);
    const copiadas = await destino.copyPages(origen, origen.getPageIndices());
    copiadas.forEach((pagina) => destino.addPage(pagina));
  }
  return destino;
}

async function localizarPaginas(pdfBytes) {
  const pdf = await pdfjs.getDocument({
    data: new Uint8Array(pdfBytes),
    useSystemFonts: true,
  }).promise;

  const textos = [];
  for (let n = 1; n <= pdf.numPages; n += 1) {
    const pagina = await pdf.getPage(n);
    const contenido = await pagina.getTextContent();
    textos.push(normalizar(contenido.items.map((item) => item.str).join(' ')));
  }

  const encontrar = (texto, desde = 0) => {
    const aguja = normalizar(texto);
    const indice = textos.findIndex(
      (pagina, i) => i >= desde && pagina.includes(aguja),
    );
    if (indice < 0) {
      throw new Error(`No se encontró el marcador «${texto}» en el PDF generado.`);
    }
    return indice + 1;
  };

  // El índice reproduce los títulos de los marcadores; por eso se busca la
  // ficha antes del índice y el resto de secciones después de él.
  const paginaIndice = encontrar('ÍNDICE GENERAL');
  const encontradas = {};
  for (const [clave, texto] of marcadores) {
    if (clave === 'contenido') {
      encontradas[clave] = paginaIndice;
    } else {
      const desde = clave === 'ficha' ? 0 : paginaIndice;
      encontradas[clave] = encontrar(texto, desde);
    }
  }
  return { encontradas, total: pdf.numPages };
}

function textoDerecha(pagina, texto, x, y, fuente, tamano, color) {
  const ancho = fuente.widthOfTextAtSize(texto, tamano);
  pagina.drawText(texto, { x: x - ancho, y, size: tamano, font: fuente, color });
}

async function decorar(documento, paginas) {
  const total = documento.getPageCount();
  const normal = await documento.embedFont(StandardFonts.Helvetica);
  const negrita = await documento.embedFont(StandardFonts.HelveticaBold);
  const navy = rgb(0.063, 0.169, 0.275);
  const teal = rgb(0.031, 0.494, 0.545);
  const gris = rgb(0.37, 0.44, 0.51);

  for (let i = 1; i < total; i += 1) {
    const pagina = documento.getPage(i);
    const { width, height } = pagina.getSize();
    const horizontal = width > height;
    const margen = horizontal ? 24 : 30;

    pagina.drawText('LogiFlow Caribe · Arquitectura Empresarial', {
      x: margen,
      y: height - 24,
      size: 7,
      font: negrita,
      color: navy,
    });
    textoDerecha(
      pagina,
      'Universidad Libre · Seccional Barranquilla',
      width - margen,
      height - 24,
      normal,
      6.6,
      gris,
    );
    pagina.drawLine({
      start: { x: margen, y: height - 29 },
      end: { x: width - margen, y: height - 29 },
      thickness: 0.5,
      color: rgb(0.84, 0.88, 0.92),
    });

    pagina.drawText('Documento académico · ACTUAL / PROPUESTO', {
      x: margen,
      y: 15,
      size: 6.6,
      font: normal,
      color: gris,
    });
    textoDerecha(
      pagina,
      `p. ${i + 1} / ${total}`,
      width - margen,
      15,
      negrita,
      7.4,
      teal,
    );
  }

  documento.setTitle(
    'LogiFlow Caribe · Arquitectura Empresarial — Dossier completo',
  );
  documento.setAuthor('Alejandro Cancino · Daniel Vega');
  documento.setSubject(
    'Portal de Arquitectura Empresarial: estrategia, negocio, información, aplicaciones, tecnología, transformación, roadmap y trazabilidad',
  );
  documento.setKeywords([
    'arquitectura empresarial',
    'Universidad Libre',
    'TOGAF ADM',
    'ArchiMate',
    'BPMN',
    'LogiFlow Caribe',
  ]);
  documento.setCreator('Portal de Arquitectura Empresarial de LogiFlow Caribe');
  documento.setLanguage('es-CO');
  documento.setCreationDate(new Date());
  documento.setModificationDate(new Date());
}

function agregarMarcadores(documento, paginas) {
  const contexto = documento.context;
  const items = [];

  for (const [titulo, clave] of titulosMarcador) {
    const numero = paginas[clave];
    if (!numero) continue;
    const pagina = documento.getPage(numero - 1);
    const destino = PDFArray.withContext(contexto);
    destino.push(pagina.ref);
    destino.push(PDFName.of('Fit'));

    const diccionario = PDFDict.withContext(contexto);
    diccionario.set(PDFName.of('Title'), PDFString.of(titulo));
    diccionario.set(PDFName.of('Dest'), destino);
    items.push({
      titulo,
      dict: diccionario,
      ref: contexto.register(diccionario),
    });
  }

  const raiz = PDFDict.withContext(contexto);
  raiz.set(PDFName.of('Type'), PDFName.of('Outlines'));
  raiz.set(PDFName.of('Count'), PDFNumber.of(items.length));
  if (items.length) {
    raiz.set(PDFName.of('First'), items[0].ref);
    raiz.set(PDFName.of('Last'), items[items.length - 1].ref);
  }
  const raizRef = contexto.register(raiz);

  items.forEach((item, i) => {
    item.dict.set(PDFName.of('Parent'), raizRef);
    if (i > 0) item.dict.set(PDFName.of('Prev'), items[i - 1].ref);
    if (i < items.length - 1) item.dict.set(PDFName.of('Next'), items[i + 1].ref);
  });

  documento.catalog.set(PDFName.of('Outlines'), raizRef);
  documento.catalog.set(PDFName.of('PageMode'), PDFName.of('UseOutlines'));
}

let paginas = {};
let documento = null;
let total = 0;

try {
  for (let intento = 1; intento <= 3; intento += 1) {
    const vertical = await imprimir('vertical', paginas);
    const horizontal = await imprimir('horizontal', paginas);
    documento = await combinar(vertical, horizontal);
    const resultado = await localizarPaginas(
      await documento.save({ useObjectStreams: false }),
    );
    total = resultado.total;
    console.log(
      `Pasada ${intento}: ${total} páginas · índice ${JSON.stringify(resultado.encontradas)}`,
    );

    const estable =
      JSON.stringify(resultado.encontradas) === JSON.stringify(paginas);
    paginas = resultado.encontradas;
    if (estable) break;
  }

  await decorar(documento, paginas);
  agregarMarcadores(documento, paginas);

  const bytes = await documento.save({ useObjectStreams: false });
  await mkdir(carpetaSalida, { recursive: true });
  await writeFile(archivoSalida, bytes);

  const verificacion = await pdfjs.getDocument({
    data: new Uint8Array(bytes),
    useSystemFonts: true,
  }).promise;
  const esquema = await verificacion.getOutline();
  const pagina = await verificacion.getPage(paginas.anexoC);
  const { width, height } = pagina.getViewport({ scale: 1 });

  console.log(`PDF: ${path.relative(raiz, archivoSalida)}`);
  console.log(`Páginas: ${verificacion.numPages} · marcadores: ${esquema.length}`);
  console.log(
    `Anexo C en p. ${paginas.anexoC} · ${Math.round(width)}×${Math.round(height)} pt (A4 horizontal)`,
  );
} finally {
  await navegador.close();
}
