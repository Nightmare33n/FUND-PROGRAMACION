# Guia de Desarrollo - Proyecto Final

Este proyecto ahora cuenta con un sistema de scripts NPM estilo Next.js para facilitar el desarrollo.

## Comandos Rapidos

```bash
# Primera vez - Instalar dependencias
npm run install:all

# Desarrollo
npm run dev              # Servidor de desarrollo Vite (hot reload)
npm run rebuild          # Limpia y reconstruye todo
npm start                # Ejecuta la aplicacion completa

# Limpieza
npm run clean            # Limpia todos los archivos compilados
npm run clean:frontend   # Solo frontend
npm run clean:backend    # Solo backend

# Build
npm run build            # Build completo (frontend + backend)
npm run build:frontend   # Solo frontend
npm run build:backend    # Solo backend

# Distribucion
npm run exe              # Crea ejecutable .exe

# Ayuda
npm run help             # Muestra todos los comandos
```

## Flujo de Trabajo Recomendado

### 1. Configuracion Inicial
```bash
npm run install:all
npm run build
```

### 2. Desarrollo del Frontend (React)
```bash
npm run dev
# Abre http://localhost:5173
# Edita archivos en frontend/src
# Hot reload automatico
```

### 3. Desarrollo del Backend (Java)
```bash
# Edita archivos en src/main/java
npm run rebuild
npm start
```

### 4. Testing Completo
```bash
npm run rebuild
npm start
```

### 5. Crear Ejecutable
```bash
npm run rebuild
npm run exe
# El .exe estara en: distributable/ProyectoFinal-1.0.exe
```

## Estructura del Proyecto

```
ProyectoFinalUnit2/
├── frontend/              # Aplicacion React
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── src/                   # Codigo Java
│   └── main/java/com/proyectofinal/
├── scripts/               # Scripts de desarrollo
│   ├── clean.js
│   ├── build.js
│   ├── create-exe.js
│   └── help.js
├── package.json           # Scripts NPM principales
├── pom.xml               # Configuracion Maven
└── README.md             # Documentacion
```

## Ventajas de este Setup

1. No necesitas recordar comandos Maven complicados
2. Todo centralizado en `npm run <comando>`
3. Scripts multiplataforma (funcionan en Windows/Linux/Mac)
4. Facil de usar en cualquier IDE que soporte NPM scripts
5. Flujo de trabajo similar a proyectos modernos de JavaScript

## Comandos Maven Tradicionales

Si prefieres usar Maven directamente:

```bash
mvn clean                 # Equivalente a: npm run clean:backend
mvn package              # Equivalente a: npm run package
mvn clean package        # Equivalente a: npm run build:backend
```

## Solucion de Problemas

### Error: "Cannot find module"
```bash
npm run install:all
```

### Error: "JAR not found"
```bash
npm run build
```

### Error: "jpackage command not found"
Necesitas tener instalado un JDK completo (no solo JRE):
- Java 17 o superior
- Verifica con: `jpackage --version`

### El frontend no se actualiza
```bash
npm run clean:frontend
cd frontend && npm run build
```

### Build completo desde cero
```bash
npm run clean
npm run install:all
npm run build
```

## IDEs Recomendados

### Visual Studio Code
- Instala la extension "NPM Scripts"
- Los scripts aparecen en el explorador lateral

### IntelliJ IDEA
- Panel "NPM Scripts" disponible automaticamente
- Doble click en cualquier script para ejecutar

### Eclipse
- Usa el plugin "npm" o ejecuta desde terminal integrada

## Notas Adicionales

- Los scripts de Node.js son mas rapidos que los .bat
- Funcionan en cualquier sistema operativo
- Mejor manejo de errores y logs
- Facil de extender con nuevos comandos
