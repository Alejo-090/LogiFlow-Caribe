import puppeteer from 'puppeteer-core';
import path from 'node:path';
import fs from 'node:fs';

const CHROME = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const base = 'file:///' + path.resolve('dist/index.html').replace(/\\/g, '/').replace(/ /g, '%20');
const rutas = [
  ['inicio', ''],
  ['estrategia', '#/estrategia'],
  ['negocio', '#/negocio'],
  ['informacion', '#/informacion'],
  ['aplicaciones', '#/aplicaciones'],
  ['tecnologia', '#/tecnologia'],
  ['transformacion', '#/transformacion'],
  ['roadmap', '#/roadmap'],
  ['trazabilidad', '#/trazabilidad'],
  ['prototipo', '#/prototipo'],
  ['metodo', '#/metodo'],
  ['declaracion-ia', '#/declaracion-ia'],
];
const salida = 'C:\\Users\\User\\AppData\\Local\\Temp\\opencode\\lf';
fs.mkdirSync(salida, { recursive: true });

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: true,
  args: ['--allow-file-access-from-files', '--disable-gpu', '--no-sandbox'],
});
const page = await browser.newPage();
const errores = [];
page.on('console', (m) => {
  if (m.type() === 'error') errores.push(m.text());
});
page.on('pageerror', (e) => errores.push('PAGEERROR: ' + e.message));

for (const [nombre, hash] of rutas) {
  await page.setViewport({ width: 1440, height: 1000, deviceScaleFactor: 1 });
  await page.goto(base + hash, { waitUntil: 'load' });
  await new Promise((r) => setTimeout(r, 350));
  const info = await page.evaluate(() => {
    const svgs = document.querySelectorAll('svg');
    const overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth;
    const titulo = document.querySelector('h1')?.textContent?.trim().slice(0, 70) ?? '(sin h1)';
    return { alto: document.documentElement.scrollHeight, svgs: svgs.length, overflow, titulo };
  });
  console.log(`${nombre.padEnd(16)} h1="${info.titulo}" alto=${info.alto} svg=${info.svgs} overflow=${info.overflow}`);
  await page.screenshot({ path: path.join(salida, `${nombre}.png`), fullPage: true });

  // mobile overflow check
  await page.setViewport({ width: 390, height: 900, deviceScaleFactor: 1 });
  await new Promise((r) => setTimeout(r, 150));
  const movil = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  if (movil > 0) console.log(`  ! overflow móvil 390: ${movil}px`);
}
console.log('\nErrores de consola:', errores.length ? errores : 'ninguno');
await browser.close();
