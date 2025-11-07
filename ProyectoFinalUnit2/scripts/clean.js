#!/usr/bin/env node

/**
 * Script de limpieza - Elimina archivos compilados y builds
 */

const fs = require('fs');
const path = require('path');

const dirsToClean = [
  'target',
  'src/main/resources/webapp',
  'frontend/node_modules/.vite',
  'distributable'
];

console.log('====================================');
console.log('  Limpiando proyecto...');
console.log('====================================\n');

let cleaned = 0;
let errors = 0;

dirsToClean.forEach(dir => {
  const fullPath = path.join(process.cwd(), dir);

  if (fs.existsSync(fullPath)) {
    try {
      console.log(`[CLEAN] Eliminando ${dir}...`);
      fs.rmSync(fullPath, { recursive: true, force: true });
      cleaned++;
    } catch (error) {
      console.error(`[ERROR] No se pudo eliminar ${dir}: ${error.message}`);
      errors++;
    }
  } else {
    console.log(`[SKIP] ${dir} no existe`);
  }
});

console.log('\n====================================');
if (errors === 0) {
  console.log(`[OK] Limpieza completada (${cleaned} directorios eliminados)`);
} else {
  console.log(`[WARNING] Limpieza completada con ${errors} errores`);
}
console.log('====================================\n');

process.exit(errors > 0 ? 1 : 0);
