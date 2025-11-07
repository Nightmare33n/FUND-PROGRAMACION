#!/usr/bin/env node

/**
 * Script para crear ejecutable .exe con jpackage
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('========================================');
console.log('  Creando Ejecutable de Windows (.exe)');
console.log('  Proyecto Final - Fundamentos');
console.log('========================================\n');

// Verificar que existe el JAR
const jarPath = path.join(process.cwd(), 'target', 'ProyectoFinal-1.0-SNAPSHOT-launcher.jar');
if (!fs.existsSync(jarPath)) {
  console.error('[ERROR] No se encuentra el JAR.');
  console.error('Ejecuta primero: npm run build');
  process.exit(1);
}

console.log('[1/3] Preparando directorios...');
const distributablePath = path.join(process.cwd(), 'distributable');
if (fs.existsSync(distributablePath)) {
  fs.rmSync(distributablePath, { recursive: true, force: true });
}
fs.mkdirSync(distributablePath);

console.log('\n[2/3] Creando ejecutable con jpackage...');
console.log('(Esto puede tomar varios minutos)\n');

const jpackageCommand = `jpackage \
  --input target \
  --name "ProyectoFinal" \
  --main-jar ProyectoFinal-1.0-SNAPSHOT-launcher.jar \
  --main-class com.proyectofinal.Launcher \
  --type exe \
  --dest distributable \
  --app-version "1.0" \
  --vendor "Andre Aguirre" \
  --description "Proyecto Final - Fundamentos de Programacion" \
  --win-dir-chooser \
  --win-menu \
  --win-shortcut \
  --java-options "-Xmx512m"`;

try {
  execSync(jpackageCommand, { stdio: 'inherit', shell: true });
} catch (error) {
  console.error('\n[ERROR] Fallo la creacion del ejecutable');
  console.error('\nPosibles soluciones:');
  console.error('1. Asegurate de tener Java 17 o superior con jpackage');
  console.error('2. Verifica: jpackage --version');
  console.error('3. Si no tienes jpackage, necesitas instalar un JDK completo\n');
  process.exit(1);
}

console.log('\n[3/3] Limpiando archivos temporales...');

console.log('\n========================================');
console.log('  EJECUTABLE CREADO EXITOSAMENTE!');
console.log('========================================');
console.log('\nUbicacion: distributable/ProyectoFinal-1.0.exe');
console.log('\nEl instalador incluye:');
console.log('- Java Runtime (JRE) embebido');
console.log('- Toda la aplicacion (Frontend + Backend)');
console.log('- Iconos del menu de inicio');
console.log('- Desinstalador automatico');
console.log('\nPara distribuir: Comparte el archivo .exe');
console.log('Los usuarios NO necesitan tener Java instalado\n');
console.log('========================================\n');
