import puppeteer from 'puppeteer-core';
import path from 'node:path';

const local = 'file:///' + path.resolve('dist/index.html').replace(/\\/g, '/').replace(/ /g, '%20');
const base = process.env.BASE_URL ? process.env.BASE_URL.replace(/\/$/, '') : local;
const browser = await puppeteer.launch({
  executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  headless: true,
  args: ['--allow-file-access-from-files', '--disable-gpu', '--no-sandbox'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 1000 });
const errores = [];
page.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });
page.on('pageerror', (e) => errores.push('PAGEERROR: ' + e.message));

const texto = () => page.evaluate(() => document.body.innerText);
const pausa = (ms = 120) => new Promise((r) => setTimeout(r, ms));
async function clickText(txt, tag = 'button') {
  const ok = await page.evaluate((t, g) => {
    const el = Array.from(document.querySelectorAll(g)).find((e) => e.textContent?.trim().startsWith(t));
    if (!el) return false;
    el.click();
    return true;
  }, txt, tag);
  if (!ok) throw new Error(`No se encontró ${tag} con texto «${txt}»`);
  await pausa();
}
async function setValor(selector, value, indice = 0) {
  const ok = await page.evaluate((s, v, i) => {
    const el = Array.from(document.querySelectorAll(s))[i];
    if (!el) return false;
    const proto = el.tagName === 'INPUT' ? HTMLInputElement.prototype : HTMLSelectElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(el, v);
    el.dispatchEvent(new Event('input', { bubbles: true }));
    el.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  }, selector, value, indice);
  if (!ok) throw new Error(`No se encontró ${selector}[${indice}]`);
}
const resultados = [];
function assert(nombre, condicion) {
  resultados.push(`${condicion ? 'OK  ' : 'FAIL'} ${nombre}`);
  if (!condicion) process.exitCode = 1;
}

await page.goto(base + '#/prototipo', { waitUntil: 'load' });
await pausa(300);
assert('banner permanente', (await texto()).includes('NO ES UN SISTEMA EN PRODUCCIÓN'));
assert('seis pestañas', await page.evaluate(() => document.querySelectorAll('nav[aria-label="Pantallas del prototipo"] button').length) === 6);

const direcciones = 'input[placeholder="Dirección y ciudad"]';
await setValor(direcciones, 'Calle 8 # 2-90 · Barranquilla', 0);
await setValor(direcciones, 'Cra. 3 # 10-45 · Montería', 1);
await setValor('input[type="number"]', '250', 0);
await clickText('Radicar solicitud');
let t = await texto();
assert('radicado creado LF-2026-0147', t.includes('LF-2026-0147'));
assert('confirmación del OMS', t.includes('El OMS ya es dueño del pedido'));

await clickText('Analista');
t = await texto();
assert('rol analista → consola', t.includes('Bandeja de pedidos'));
await setValor('input[placeholder="Buscar pedido o cliente"]', 'LF-2026-0147');
t = await texto();
assert('filtro por radicado', t.includes('LF-2026-0147'));

await page.evaluate(() => {
  const row = Array.from(document.querySelectorAll('tbody tr')).find((r) => r.textContent?.includes('LF-2026-0147'));
  row?.click();
});
await pausa();
t = await texto();
assert('detalle del pedido', t.includes('Pedido en el OMS'));
assert('estado inicial Registrado', t.includes('Radicado LF-2026-0147'));

await clickText('Avanzar a Validado');
t = await texto();
assert('avance a Validado', t.includes('Estado actualizado a Validado'));

await setValor('input[placeholder="Describa el incidente y su impacto"]', 'Retraso por lluvia en la recolección.');
await clickText('Registrar', 'button');
t = await texto();
assert('novedad registrada', t.includes('Novedad abierta') && t.includes('Retraso por lluvia'));
await clickText('Cerrar novedad');
t = await texto();
assert('novedad cerrada', t.includes('Novedad cerrada'));

await clickText('Bodega / HUB');
t = await texto();
assert('rol bodega → WMS', t.includes('Inventario por HUB'));
await setValor('input[placeholder="Ej. 40"]', '40');
await clickText('Registrar recepción');
t = await texto();
assert('recepción registrada', t.includes('Recepción de 40 unidades'));

await clickText('Transporte');
t = await texto();
assert('pantalla TMS', t.includes('Órdenes de transporte'));
await clickText('Asignar transportadora');
t = await texto();
assert('transportadora asignada', t.includes('asignado a TransCaribe S.A.S.'));

await clickText('Tablero directivo');
t = await texto();
assert('tablero directivo', t.includes('Objetivos estratégicos'));
assert('trazabilidad visible', t.toUpperCase().includes('TRAZABILIDAD DE ESTA PANTALLA'));

await clickText('Reiniciar demostración');
t = await texto();
assert('reinicio', t.includes('Demostración reiniciada') && t.includes('La arquitectura objetivo'));

console.log(resultados.join('\n'));
console.log('Errores de consola:', errores.length ? errores : 'ninguno');
await browser.close();
