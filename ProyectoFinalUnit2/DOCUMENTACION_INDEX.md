# Índice de Documentación del Proyecto

## Guías de Usuario

### Para Empezar
- **[README.md](README.md)** - Introducción general al proyecto
- **[QUICKSTART.md](QUICKSTART.md)** - Inicio rápido (si existe)
- **[DEV_GUIDE.md](DEV_GUIDE.md)** - Guía completa de desarrollo

### Setup e Instalación
- **[COMO_EJECUTAR.txt](COMO_EJECUTAR.txt)** - Instrucciones de ejecución
- **[INSTALL_MAVEN.md](INSTALL_MAVEN.md)** - Cómo instalar Maven
- **[MAVEN_WRAPPER.md](MAVEN_WRAPPER.md)** - Usar Maven sin instalarlo

### Comandos y Scripts
- **[COMANDOS.md](COMANDOS.md)** - Referencia rápida de todos los comandos
- **[DEV_GUIDE.md](DEV_GUIDE.md)** - Scripts NPM disponibles

---

## Guías Técnicas

### Bridge Java↔React
- **[BRIDGE_GUIDE.md](BRIDGE_GUIDE.md)** - Cómo funciona el bridge automático
- **[TUTORIAL_AGREGAR_FUNCIONALIDAD.md](TUTORIAL_AGREGAR_FUNCIONALIDAD.md)** - Tutorial paso a paso

### Desarrollo
- **[IMPLEMENTACION_PENDIENTE.md](IMPLEMENTACION_PENDIENTE.md)** - TODOs y funcionalidades por implementar

---

## Guía Rápida por Tarea

### "Quiero ejecutar el proyecto"
```bash
npm run install:all
npm run build
npm start
```
Ver: [COMO_EJECUTAR.txt](COMO_EJECUTAR.txt)

### "Quiero desarrollar el frontend"
```bash
npm run dev
```
Ver: [DEV_GUIDE.md](DEV_GUIDE.md)

### "Quiero agregar una nueva funcionalidad"
1. Lee: [TUTORIAL_AGREGAR_FUNCIONALIDAD.md](TUTORIAL_AGREGAR_FUNCIONALIDAD.md)
2. Sigue los 6 pasos del tutorial
3. Prueba con `npm run dev` o `npm start`

### "No tengo Maven instalado"
Lee: [MAVEN_WRAPPER.md](MAVEN_WRAPPER.md) o [INSTALL_MAVEN.md](INSTALL_MAVEN.md)

### "Quiero entender el bridge"
Lee: [BRIDGE_GUIDE.md](BRIDGE_GUIDE.md)

### "Olvidé los comandos NPM"
Lee: [COMANDOS.md](COMANDOS.md) o ejecuta: `npm run help`

### "Quiero crear el ejecutable .exe"
```bash
npm run rebuild
npm run exe
```
Ver: [INSTRUCCIONES_EJECUTABLE.md](INSTRUCCIONES_EJECUTABLE.md)

---

## Estructura de Archivos de Documentación

```
ProyectoFinalUnit2/
├── README.md                              # Introducción general
├── DOCUMENTACION_INDEX.md                 # Este archivo (índice)
│
├── Setup e Instalación
│   ├── COMO_EJECUTAR.txt                  # Instrucciones de ejecución
│   ├── INSTALL_MAVEN.md                   # Instalar Maven
│   ├── MAVEN_WRAPPER.md                   # Usar Maven Wrapper
│   └── INICIO_RAPIDO.bat                  # Script de setup automático
│
├── Comandos y Desarrollo
│   ├── COMANDOS.md                        # Referencia de comandos
│   ├── DEV_GUIDE.md                       # Guía de desarrollo completa
│   └── package.json                       # Scripts NPM
│
├── Tutoriales y Guías Técnicas
│   ├── BRIDGE_GUIDE.md                    # Guía del bridge automático
│   ├── TUTORIAL_AGREGAR_FUNCIONALIDAD.md  # Tutorial paso a paso
│   └── IMPLEMENTACION_PENDIENTE.md        # TODOs
│
└── Distribución
    └── INSTRUCCIONES_EJECUTABLE.md        # Crear ejecutable .exe
```

---

## Ejemplos de Código

### Agregar un nuevo método Java→React

**1. En Java (AppController.java):**
```java
public String miMetodo(String parametro) {
    return gson.toJson(Map.of("resultado", parametro));
}
```

**2. En React (cualquier componente):**
```javascript
const result = await bridge.miMetodo("valor");
console.log(result.resultado); // "valor"
```

**3. Opcional - Mock de desarrollo (bridge.js):**
```javascript
this.devMocks = {
  miMetodo: (param) => ({ resultado: `Mock: ${param}` })
};
```

Ver tutorial completo: [TUTORIAL_AGREGAR_FUNCIONALIDAD.md](TUTORIAL_AGREGAR_FUNCIONALIDAD.md)

---

## Flujos de Trabajo Comunes

### Flujo 1: Primera vez usando el proyecto
1. Lee: [README.md](README.md)
2. Ejecuta: `npm run install:all`
3. Ejecuta: `npm run build`
4. Ejecuta: `npm start`

### Flujo 2: Desarrollo diario
1. Ejecuta: `npm run dev` (frontend con hot reload)
2. Edita archivos en `frontend/src/`
3. Los cambios se reflejan automáticamente

### Flujo 3: Cambios en Java
1. Edita archivos en `src/main/java/`
2. Ejecuta: `npm run rebuild`
3. Ejecuta: `npm start`

### Flujo 4: Agregar nueva funcionalidad
1. Lee: [TUTORIAL_AGREGAR_FUNCIONALIDAD.md](TUTORIAL_AGREGAR_FUNCIONALIDAD.md)
2. Crea componente React
3. Agrega al menú
4. Crea método en Java
5. Prueba con `npm run dev` o `npm start`

### Flujo 5: Crear ejecutable para distribuir
1. Ejecuta: `npm run rebuild`
2. Ejecuta: `npm run exe`
3. El .exe estará en `distributable/`

---

## Preguntas Frecuentes (FAQ)

### ¿Cómo ejecuto el proyecto?
```bash
npm run install:all
npm run build
npm start
```

### ¿Cómo desarrollo sin ejecutar Java?
```bash
npm run dev
# Abre http://localhost:5173
# Los mocks de bridge.js se usan automáticamente
```

### ¿Cómo agrego un nuevo método?
1. Declara el método público en `AppController.java`
2. (Opcional) Agrega mock en `bridge.js` → devMocks
3. Úsalo en React: `await bridge.tuMetodo()`

### ¿Necesito instalar Maven?
No necesariamente. El proyecto incluye Maven Wrapper.
Ver: [MAVEN_WRAPPER.md](MAVEN_WRAPPER.md)

### ¿Cómo limpio y recompilo todo?
```bash
npm run clean
npm run rebuild
```

### ¿Dónde están los logs?
- **Frontend**: Consola del navegador (F12)
- **Backend**: Terminal donde ejecutas `npm start`

### ¿Cómo creo el .exe?
```bash
npm run exe
# Resultado en: distributable/ProyectoFinal-1.0.exe
```

---

## Recursos Externos

### Tecnologías Usadas
- **JavaFX**: https://openjfx.io/
- **React**: https://react.dev/
- **Tailwind CSS**: https://tailwindcss.com/
- **Vite**: https://vitejs.dev/
- **Maven**: https://maven.apache.org/

### Aprender Más
- **JavaFX WebView**: https://openjfx.io/javadoc/21/javafx.web/javafx/scene/web/WebView.html
- **ES6 Proxy**: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Proxy
- **React Hooks**: https://react.dev/reference/react

---

## Soporte y Ayuda

### Dentro del Proyecto
- Ejecuta: `npm run help`
- Lee la documentación en los archivos .md
- Revisa los comentarios en el código

### Comandos Útiles
```bash
npm run help          # Muestra comandos disponibles
npm run clean         # Limpia archivos compilados
npm run build         # Construye todo
npm start             # Ejecuta la aplicación
npm run dev           # Desarrollo frontend
```

---

## Última Actualización

Este índice fue creado para facilitar la navegación de toda la documentación del proyecto.

**Proyecto**: Proyecto Final - Fundamentos de Programación
**Stack**: JavaFX + React + Tailwind (JRT Framework)
**Autor**: Andre Aguirre

---

**Tip**: Guarda este archivo como referencia. Contiene enlaces a toda la documentación del proyecto.
