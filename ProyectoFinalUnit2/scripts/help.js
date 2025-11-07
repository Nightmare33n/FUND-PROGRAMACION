#!/usr/bin/env node

/**
 * Script de ayuda - Muestra comandos disponibles
 */

console.log(`
====================================
  Proyecto Final - Comandos NPM
====================================

COMANDOS DE LIMPIEZA:
  npm run clean              Limpia todos los archivos compilados
  npm run clean:frontend     Limpia solo el frontend
  npm run clean:backend      Limpia solo el backend (Maven clean)

COMANDOS DE INSTALACION:
  npm run install:all        Instala todas las dependencias

COMANDOS DE BUILD:
  npm run build              Build completo (frontend + backend)
  npm run build:frontend     Solo construye el frontend (React)
  npm run build:backend      Solo construye el backend (Java)
  npm run rebuild            Limpia y construye todo
  npm run package            Maven package (equivalente a mvn clean package)

COMANDOS DE EJECUCION:
  npm start                  Ejecuta la aplicacion
  npm run dev                Inicia servidor de desarrollo (Vite)

COMANDOS DE DISTRIBUCION:
  npm run exe                Crea ejecutable .exe para Windows

UTILIDADES:
  npm run help               Muestra esta ayuda

====================================
FLUJO DE TRABAJO RECOMENDADO:
====================================

1. Primera vez:
   npm run install:all
   npm run build

2. Desarrollo:
   npm run dev              (para trabajar en el frontend)
   npm run rebuild          (cuando cambies Java)
   npm start                (para probar la app completa)

3. Distribuir:
   npm run rebuild
   npm run exe

====================================
`);
