import { validarModelo } from '../src/content/validate';

const hallazgos = validarModelo();
const errores = hallazgos.filter((h) => h.nivel === 'error');
const avisos = hallazgos.filter((h) => h.nivel === 'aviso');

console.log(`\nValidador de integridad — modelo LogiFlow Caribe`);
console.log(`Errores: ${errores.length} · Avisos: ${avisos.length}\n`);

for (const h of hallazgos) {
  const marca = h.nivel === 'error' ? '✗' : '!';
  console.log(`  ${marca} [${h.donde}] ${h.mensaje}`);
}

if (errores.length > 0) {
  console.log('\nEl modelo tiene referencias huérfanas. Corrígelas antes de construir.\n');
  process.exit(1);
}
console.log('\nModelo íntegro: todas las referencias entre capas existen.\n');
