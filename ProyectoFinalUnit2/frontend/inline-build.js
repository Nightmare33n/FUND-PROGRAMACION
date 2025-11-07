/**
 * Script para inline todos los assets en un solo archivo HTML
 * Esto resuelve problemas de carga de módulos ES6 en JavaFX WebView
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const buildDir = path.resolve(__dirname, '../src/main/resources/webapp');
const indexPath = path.join(buildDir, 'index.html');

console.log('📦 Procesando build para JavaFX WebView...');

// Leer el HTML generado
let html = fs.readFileSync(indexPath, 'utf-8');

// El CSS ya está inline en el JS con Vite 7+ cuando usamos format: 'iife'
// Solo necesitamos asegurarnos que el script tag no tenga type="module"
console.log('✅ CSS está embebido en el JS bundle');

// Encontrar y reemplazar JS
const jsMatch = html.match(/src="\.\/assets\/(index\.[^"]+\.js)"/);
if (jsMatch) {
  const jsFile = path.join(buildDir, 'assets', jsMatch[1]);
  let js = fs.readFileSync(jsFile, 'utf-8');

  // Remover el tag de script externo y agregar inline
  html = html.replace(
    /<script[^>]*src="\.\/assets\/index\.[^"]+\.js"[^>]*><\/script>/,
    `<script type="text/javascript">\n${js}\n</script>`
  );
  console.log('✅ JS inlined');

  // Verificar que el HTML tiene el root div
  if (!html.includes('id="root"')) {
    console.warn('⚠️ No se encontró div con id="root"');
  }
}

// Escribir el HTML modificado
fs.writeFileSync(indexPath, html, 'utf-8');

console.log('✅ Build procesado exitosamente para JavaFX');
console.log(`📄 Archivo generado: ${indexPath}`);
