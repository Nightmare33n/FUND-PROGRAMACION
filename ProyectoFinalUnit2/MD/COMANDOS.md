# Referencia Rapida de Comandos

## Comandos NPM (Recomendado)

### Setup Inicial
```bash
npm run install:all     # Instala todas las dependencias
npm run build          # Build completo (frontend + backend)
```

### Desarrollo Diario
```bash
npm start              # Ejecuta la aplicacion
npm run dev            # Servidor de desarrollo (hot reload)
npm run rebuild        # Limpia y reconstruye todo
```

### Limpieza
```bash
npm run clean                # Limpia todo
npm run clean:frontend       # Solo frontend
npm run clean:backend        # Solo backend (Maven clean)
```

### Build Especifico
```bash
npm run build:frontend       # Solo React + Vite
npm run build:backend        # Solo Java + Maven
```

### Distribucion
```bash
npm run exe                  # Crea ejecutable .exe
```

### Utilidades
```bash
npm run help                 # Muestra ayuda completa
```

---

## Archivos .bat (Windows)

```bash
INICIO_RAPIDO.bat           # Setup automatico completo
ejecutar.bat                # Ejecuta la aplicacion
crear-ejecutable.bat        # Crea el .exe (requiere jpackage)
```

---

## Comandos Maven Tradicionales

```bash
mvn clean                   # Limpia archivos compilados
mvn compile                 # Compila el codigo Java
mvn package                 # Genera el JAR
mvn clean package           # Limpia y genera JAR
```

---

## Comandos Frontend (dentro de /frontend)

```bash
cd frontend
npm install                 # Instala dependencias
npm run dev                 # Servidor de desarrollo
npm run build               # Build para produccion
npm run preview             # Preview del build
```

---

## Flujos de Trabajo Comunes

### Primera Vez
```bash
npm run install:all
npm run build
npm start
```

### Trabajar en Frontend
```bash
npm run dev
# Edita archivos en frontend/src/
# Los cambios se ven al instante
```

### Trabajar en Backend
```bash
# Edita archivos en src/main/java/
npm run rebuild
npm start
```

### Limpiar Todo y Empezar de Cero
```bash
npm run clean
npm run install:all
npm run build
```

### Preparar para Distribuir
```bash
npm run rebuild
npm run exe
# El .exe estara en: distributable/ProyectoFinal-1.0.exe
```

---

## Equivalencias

| NPM                    | Maven              | .bat                 |
|------------------------|--------------------|----------------------|
| `npm run clean`        | `mvn clean`        | -                    |
| `npm run build`        | `mvn package`      | -                    |
| `npm start`            | -                  | `ejecutar.bat`       |
| `npm run exe`          | -                  | `crear-ejecutable.bat` |
| `npm run install:all`  | -                  | `INICIO_RAPIDO.bat`  |

---

## Solucion de Problemas

### "Cannot find module"
```bash
npm run install:all
```

### "JAR not found"
```bash
npm run build
```

### Cambios no se reflejan
```bash
npm run clean
npm run rebuild
```

### Error de permisos
```bash
# Ejecuta como administrador o usa:
npm run clean
```

---

## Estructura de Archivos Generados

```
ProyectoFinalUnit2/
├── target/                          # Archivos compilados Java
│   └── ProyectoFinal-1.0-SNAPSHOT-launcher.jar
├── frontend/dist/                   # Build de React
│   ├── index.html
│   └── assets/
└── distributable/                   # Ejecutable Windows
    └── ProyectoFinal-1.0.exe
```

---

## Tips

1. Usa `npm run help` si olvidas los comandos
2. Los scripts NPM funcionan en cualquier sistema operativo
3. Si trabajas solo en frontend, usa `npm run dev` para desarrollo rapido
4. Antes de distribuir, siempre ejecuta `npm run rebuild`
5. El archivo .exe incluye Java embebido, no necesita instalacion

---

**Autor**: Andre Aguirre
**Proyecto**: Fundamentos de Programacion - Unidad 2
