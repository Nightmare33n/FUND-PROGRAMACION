#!/usr/bin/env node

/**
 * Script de build completo - Construye frontend y backend
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Verificar y configurar JAVA_HOME si no está definido
if (!process.env.JAVA_HOME) {
  if (process.platform === 'win32') {
    const commonJavaPaths = [
      'C:\\Program Files\\Java\\jdk-19',
      'C:\\Program Files\\Java\\jdk-17',
      'C:\\Program Files\\Java\\jdk-11',
      'C:\\Program Files\\Java\\jdk-8'
    ];

    for (const javaPath of commonJavaPaths) {
      if (fs.existsSync(javaPath)) {
        process.env.JAVA_HOME = javaPath;
        console.log(`[INFO] JAVA_HOME configurado automaticamente: ${javaPath}\n`);
        break;
      }
    }
  }
}

console.log('====================================');
console.log('  Build Completo del Proyecto');
console.log('====================================\n');

const steps = [
  {
    name: 'Verificar Node.js y NPM',
    command: 'node --version && npm --version',
    optional: false
  },
  {
    name: 'Instalar dependencias del frontend',
    command: 'cd frontend && npm install',
    optional: false
  },
  {
    name: 'Construir frontend (React + Vite)',
    command: 'cd frontend && npm run build',
    optional: false
  },
  {
    name: 'Verificar build del frontend',
    check: () => {
      const webappPath = path.join(process.cwd(), 'src', 'main', 'resources', 'webapp', 'index.html');
      if (!fs.existsSync(webappPath)) {
        throw new Error('El build del frontend no genero index.html en src/main/resources/webapp');
      }
      const stats = fs.statSync(webappPath);
      console.log('[OK] Build del frontend verificado en src/main/resources/webapp');
    }
  },
  {
    name: 'Compilar y empaquetar backend (Maven)',
    command: process.platform === 'win32'
      ? '.\\mvnw.cmd clean package -DskipTests'
      : './mvnw clean package -DskipTests',
    optional: false
  },
  {
    name: 'Verificar JAR generado',
    check: () => {
      const jarPath = path.join(process.cwd(), 'target', 'ProyectoFinal-1.0-SNAPSHOT-launcher.jar');
      if (!fs.existsSync(jarPath)) {
        throw new Error('El JAR no fue generado correctamente');
      }
      const stats = fs.statSync(jarPath);
      const sizeMB = (stats.size / (1024 * 1024)).toFixed(2);
      console.log(`[OK] JAR generado correctamente (${sizeMB} MB)`);
    }
  }
];

let currentStep = 0;
let errors = 0;

for (const step of steps) {
  currentStep++;
  console.log(`\n[${currentStep}/${steps.length}] ${step.name}...`);

  try {
    if (step.command) {
      execSync(step.command, {
        stdio: 'inherit',
        shell: true,
        env: process.env
      });
    } else if (step.check) {
      step.check();
    }
  } catch (error) {
    console.error(`\n[ERROR] Fallo en: ${step.name}`);
    console.error(error.message);

    if (!step.optional) {
      console.error('\n[FATAL] Build interrumpido debido a un error critico\n');
      process.exit(1);
    } else {
      console.log('[WARNING] Continuando a pesar del error...');
      errors++;
    }
  }
}

console.log('\n====================================');
if (errors === 0) {
  console.log('  BUILD EXITOSO');
} else {
  console.log(`  BUILD COMPLETADO CON ${errors} ADVERTENCIAS`);
}
console.log('====================================');
console.log('\nAhora puedes ejecutar:');
console.log('  npm start       - Para ejecutar la aplicacion');
console.log('  npm run exe     - Para crear el ejecutable .exe');
console.log('====================================\n');

process.exit(0);
