# Proyecto Final - Fundamentos de Programación

![Java](https://img.shields.io/badge/Java-17+-blue)

![JavaFX](https://img.shields.io/badge/JavaFX-21-orange)

![React](https://img.shields.io/badge/React-18-61dafb)

![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38bdf8)

![Node.js](https://img.shields.io/badge/Node.js-16+-green)

Aplicación de escritorio moderna que combina **JavaFX** con **React** y **TailwindCSS**, implementando el patrón **MVC híbrido** para un proyecto universitario.

## Inicio Rapido (Recomendado)

```bash
# 1. Instalar dependencias
npm run install:all

# 2. Construir proyecto completo
npm run build

# 3. Ejecutar aplicacion
npm start
```

Para mas comandos: `npm run help` o consulta [DEV_GUIDE.md](DEV_GUIDE.md)

## 📋 Descripción

Este proyecto implementa los requisitos del Proyecto Final de Fundamentos de Programación:

### PRIMERA PARTE: Sistema de Autenticación

- Login con usuario y contraseña
- Validación de credenciales
- Mensajes de acceso permitido/denegado

### SEGUNDA PARTE: Menú Principal

- **Opción 1: Meses** - Gestión de meses con detección de años bisiestos
- **Opción 2: Alumnos** - Administración de alumnos (por implementar)
- **Opción 3: Números** - Operaciones numéricas (por implementar)
- **Opción 4: Salir** - Cerrar sesión

## 🏗️ Arquitectura

```
┌─────────────────────────────────────────┐
│          JavaFX Application             │
│  ┌───────────────────────────────────┐  │
│  │       WebView (Chromium)          │  │
│  │  ┌─────────────────────────────┐  │  │
│  │  │     React Application       │  │  │
│  │  │     (Frontend - Vista)      │  │  │
│  │  └─────────────────────────────┘  │  │
│  │                 ↕                 │  │
│  │         JavaScript Bridge         │  │
│  └───────────────────────────────────┘  │
│                    ↕                    │
│  ┌───────────────────────────────────┐  │
│  │   AppController (Controlador)     │  │
│  │   User Model (Modelo)             │  │
│  │   (Backend - Lógica de Negocio)   │  │
│  └───────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

**Patrón de diseño**: MVC Híbrido Cliente-Servidor

- **Modelo**: Clases Java (`User.java`, etc.)
- **Vista**: Componentes React + TailwindCSS
- **Controlador**: `AppController.java`
- **Bridge**: Comunicación bidireccional Java↔JavaScript

## 🚀 Requisitos Previos

- **Java JDK 17** o superior
- **Maven 3.6+**
- **Node.js 18+** y npm
- **Git** (opcional)

## 📦 Instalación

### 1. Clonar/Descargar el proyecto

```bash
git clone <url-del-repo>
cd ProyectoFinalUnit2
```

### 2. Instalar dependencias del Frontend

```bash
cd frontend
npm install
```

### 3. Construir el Frontend

```bash
npm run build
```

Este comando construirá la aplicación React y colocará los archivos en `src/main/resources/webapp/`.

### 4. Compilar el proyecto con Maven

```bash
cd ..
mvn clean package
```

## ▶️ Ejecución

### Opción 1: Ejecutable de Windows (.EXE) - Recomendado ⭐

1. Crear el ejecutable:

```bash
crear-ejecutable.bat
```

2. Instalar el ejecutable generado:

```
distributable\ProyectoFinal-1.0.exe
```

**Ventajas**: NO requiere Java instalado, incluye JRE embebido, crea accesos directos automáticos.

### Opción 2: Ejecutar JAR directamente

```bash
ejecutar.bat
```

O manualmente:

```bash
java -jar target/ProyectoFinal-1.0-SNAPSHOT-launcher.jar
```

**Requisito**: Java 17+ instalado.

### Opción 3: Desarrollo del Frontend (modo web)

Para desarrollo rápido del frontend sin JavaFX:

```bash
cd frontend
npm run dev
```

Esto abrirá la aplicación en el navegador en `http://localhost:5173` (modo desarrollo, sin backend Java).

## 🔑 Credenciales de Prueba

- **Usuario**: `usuario`
- **Contraseña**: `123`

Para cambiar las credenciales, edita el archivo `frontend/src/services/bridge.js` (línea ~54).

## 📁 Estructura del Proyecto y Enrutamiento

### 🗂️ Estructura de Carpetas Completa

```
ProyectoFinalUnit2/
│
├── 📂 src/main/java/com/proyectofinal/     # ☕ BACKEND JAVA
│   ├── 📄 Launcher.java                    # 🚀 Launcher sin módulos JavaFX
│   ├── 📄 Main.java                        # 🎯 Aplicación principal JavaFX
│   ├── 📄 SimpleHttpServer.java            # 🌐 Servidor HTTP interno (puerto 8765)
│   │
│   ├── 📂 controller/                      # 🎮 CONTROLADORES
│   │   └── 📄 AppController.java           # 💼 Lógica de negocio principal
│   │                                       #    - login()           → Valida credenciales
│   │                                       #    - processMonth()    → Procesa meses y años
│   │                                       #    - processAlumnos()  → Gestión de alumnos
│   │                                       #    - processNumeros()  → Operaciones numéricas
│   │                                       #    - exitApp()         → Cierra la aplicación
│   │
│   └── 📂 model/                           # 📊 MODELOS DE DATOS
│       └── 📄 User.java                    # 👤 Modelo de usuario (username, password)
│
├── 📂 src/main/resources/                  # 📦 RECURSOS
│   └── 📂 webapp/                          # 🌐 Build de React (AUTO-GENERADO)
│       ├── index.html                      #    HTML principal
│       ├── assets/                         #    CSS, JS, fuentes
│       └── ...                             #    (generado por `npm run build`)
│
├── 📂 frontend/                            # ⚛️ FRONTEND REACT
│   ├── 📂 src/
│   │   ├── 📂 components/                  # 🧩 COMPONENTES REACT
│   │   │   ├── 📄 Login.jsx                # 🔐 Pantalla de login (PRIMERA PARTE)
│   │   │   ├── 📄 MainMenu.jsx             # 📋 Menú principal con 4 opciones
│   │   │   ├── 📄 Meses.jsx                # 📅 Opción 1: Gestión de meses
│   │   │   ├── 📄 Alumnos.jsx              # 👨‍🎓 Opción 2: Gestión de alumnos
│   │   │   └── 📄 Numeros.jsx              # 🔢 Opción 3: Operaciones numéricas
│   │   │
│   │   ├── 📂 services/                    # 🔌 SERVICIOS
│   │   │   └── 📄 bridge.js                # 🌉 Bridge Java↔React
│   │   │                                   #    - Comunicación bidireccional
│   │   │                                   #    - Expone métodos Java a JavaScript
│   │   │                                   #    - Maneja modo desarrollo (sin Java)
│   │   │
│   │   ├── 📄 App.jsx                      # 🏠 Componente raíz
│   │   ├── 📄 main.jsx                     # 🚪 Punto de entrada React
│   │   └── 📄 index.css                    # 🎨 Estilos globales + Tailwind
│   │
│   ├── 📄 package.json                     # 📦 Dependencias npm
│   ├── 📄 vite.config.js                   # ⚙️ Configuración Vite
│   ├── 📄 tailwind.config.js               # 🎨 Configuración Tailwind
│   └── 📄 inline-build.js                  # 🔧 Script para inlinear build
│
├── 📂 target/                              # 🎯 BUILDS GENERADOS (Maven)
│   ├── ProyectoFinal-1.0-SNAPSHOT.jar      # JAR básico
│   └── ProyectoFinal-1.0-SNAPSHOT-launcher.jar  # ✅ JAR ejecutable final
│
├── 📄 pom.xml                              # 🛠️ Configuración Maven
├── 📄 ejecutar.bat                         # ▶️ Script para ejecutar JAR
├── 📄 crear-ejecutable.bat                 # 📦 Script para crear .EXE
└── 📄 README.md                            # 📖 Documentación
```

### 🔄 Flujo de Enrutamiento y Navegación

#### 1️⃣ Arranque de la Aplicación

```
Usuario ejecuta JAR
      ↓
Launcher.java → inicia JVM sin módulos JavaFX
      ↓
Main.java → Aplicación JavaFX principal
      ↓
┌─────────────────────────────────────┐
│ 1. Inicia SimpleHttpServer (puerto 8765)
│ 2. Crea AppController
│ 3. Crea WebView (navegador embebido)
│ 4. Carga http://localhost:8765 (React app)
│ 5. Expone AppController como "javaApp" en JavaScript
└─────────────────────────────────────┘
      ↓
React App cargada en WebView
```

#### 2️⃣ Navegación en el Frontend (React)

```
App.jsx (Componente Raíz)
      ↓
┌─────────────────────────────────────┐
│ Estado: isAuthenticated?            │
│                                     │
│ NO  → Renderiza Login.jsx           │
│                                     │
│ SÍ  → Renderiza MainMenu.jsx        │
└─────────────────────────────────────┘
      ↓
Login.jsx
  → Usuario ingresa credenciales
  → Llama bridge.login(username, password)
  → Si es exitoso: setIsAuthenticated(true)
      ↓
MainMenu.jsx
  → Muestra 4 opciones (Meses, Alumnos, Números, Salir)
  → Usuario selecciona opción
      ↓
  ┌─────────┬─────────┬─────────┬─────────┐
  │ Opción 1│ Opción 2│ Opción 3│ Opción 4│
  │ Meses   │ Alumnos │ Números │ Salir   │
  └─────────┴─────────┴─────────┴─────────┘
      ↓         ↓         ↓         ↓
  Meses.jsx  Alumnos  Numeros  bridge.
             .jsx     .jsx     exitApp()
```

#### 3️⃣ Comunicación Frontend ↔ Backend

```
REACT (Frontend)                JAVA (Backend)
─────────────────              ─────────────────

Login.jsx
  │
  │ bridge.login(user, pass)
  │────────────────────────→   AppController.login()
  │                                  │
  │                                  ↓
  │                            Valida credenciales
  │                            User.validateCredentials()
  │                                  │
  │  ← JSON Response ────────────────┤
  │  {success: true/false}
  ↓
Actualiza estado isAuthenticated


Meses.jsx
  │
  │ bridge.processMonth(month, year)
  │────────────────────────→   AppController.processMonth()
  │                                  │
  │                                  ↓
  │                            Calcula días del mes
  │                            Detecta año bisiesto
  │                            Actualiza contadores
  │                                  │
  │  ← JSON Response ────────────────┤
  │  {success, days, isLeapYear, ...}
  ↓
Muestra resultados en UI


MainMenu.jsx (Opción 4: Salir)
  │
  │ bridge.exitApp()
  │────────────────────────→   AppController.exitApp()
  │                                  │
  │                                  ↓
  │                            Main.closeApp()
  │                                  │
  │                                  ↓
  │                            Platform.runLater()
  │                            primaryStage.close()
  ↓
Aplicación se cierra
```

### 🌉 El Bridge: Corazón de la Comunicación

El archivo `bridge.js` es **fundamental** - actúa como el puente entre React y Java:

```javascript
// 1. INICIALIZACIÓN (al arrancar React)
bridge.initialize()
  → Detecta si window.javaApp existe
  → Si existe: Modo Producción (JavaFX)
  → Si NO: Modo Desarrollo (navegador web)

// 2. LLAMADAS A JAVA
const result = bridge.login(username, password)
  ↓
  Si está en JavaFX:
    → Llama window.javaApp.login(username, password)
    → Java retorna JSON string
    → Parse JSON y retorna objeto

  Si está en modo desarrollo:
    → Simula respuesta (hardcoded)
    → Retorna objeto mockup

// 3. MÉTODOS DISPONIBLES
- login(username, password)        → Validación de credenciales
- processMonth(month, year)        → Procesar mes y año
- resetMonthStats()                → Reiniciar estadísticas
- processAlumnos(action, data)     → Gestionar alumnos
- processNumeros(action, data)     → Operaciones numéricas
- getCurrentUser()                 → Obtener usuario actual
- exitApp()                        → Cerrar aplicación
```

### 🔀 Lógica de Cada Archivo Principal

#### 📄 `Main.java` (JavaFX)

```java
// RESPONSABILIDADES:
1. Crear ventana JavaFX (Stage)
2. Iniciar servidor HTTP interno (SimpleHttpServer)
3. Crear WebView para renderizar React
4. Exponer AppController a JavaScript como "javaApp"
5. Manejar cierre de aplicación
```

#### 📄 `AppController.java` (Backend)

```java
// RESPONSABILIDADES:
1. Gestionar lógica de negocio
2. Validar datos de entrada
3. Procesar solicitudes del frontend
4. Retornar respuestas en formato JSON
5. Mantener estado de la aplicación (usuarios, contadores)
```

#### 📄 `SimpleHttpServer.java` (Servidor)

```java
// RESPONSABILIDADES:
1. Servir archivos estáticos de React desde src/main/resources/webapp/
2. Escuchar en puerto 8765
3. Manejar peticiones HTTP GET
4. Servir index.html, CSS, JS, etc.
```

#### 📄 `App.jsx` (React Root)

```jsx
// RESPONSABILIDADES:
1. Gestionar estado de autenticación
2. Decidir qué componente renderizar (Login o MainMenu)
3. Inicializar bridge en el arranque
4. Pasar callbacks de autenticación a hijos
```

#### 📄 `bridge.js` (Comunicación)

```javascript
// RESPONSABILIDADES:
1. Detectar si está en JavaFX o navegador
2. Proveer API unificada para llamar métodos Java
3. Simular respuestas en modo desarrollo
4. Manejar errores de comunicación
```

## 🛠️ Desarrollo

### Modificar el Frontend

1. Edita los componentes en `frontend/src/components/`
2. Ejecuta `npm run dev` para ver cambios en tiempo real
3. Cuando termines, ejecuta `npm run build` para generar el build
4. Reinicia la aplicación JavaFX

### Modificar el Backend

1. Edita los archivos Java en `src/main/java/`
2. Recompila con `mvn compile`
3. Ejecuta con `mvn javafx:run`

### Agregar Funcionalidades

#### Para la Opción 2 (Alumnos):

1. Implementa la lógica en `AppController.java` → método `processAlumnos()`
2. Actualiza el componente `Alumnos.jsx` con la interfaz de usuario
3. Usa el bridge para comunicar frontend↔backend

#### Para la Opción 3 (Números):

1. Implementa la lógica en `AppController.java` → método `processNumeros()`
2. Actualiza el componente `Numeros.jsx` con la interfaz de usuario
3. Usa el bridge para comunicar frontend↔backend

## 📊 Funcionalidades Implementadas

### ✅ PRIMERA PARTE - Login

- [x] Sistema de autenticación
- [x] Validación de credenciales
- [x] Mensajes de error/éxito
- [x] Interfaz moderna con TailwindCSS

### ✅ SEGUNDA PARTE - Menú Principal

- [x] Menú con 4 opciones
- [x] Validación de opciones incorrectas
- [x] Navegación entre módulos
- [x] Botón de cerrar sesión

### ✅ Opción 1: Meses

- [x] Ingresar mes (1-12) y año
- [x] Calcular días del mes
- [x] Detectar años bisiestos
- [x] Contabilizar veces que se seleccionó cada mes
- [x] Contabilizar años bisiestos
- [x] Validación de entrada de datos
- [x] Historial de consultas
- [x] Estadísticas visuales

### 🚧 Opción 2: Alumnos (Por implementar)

- [ ] Definir funcionalidades específicas
- [ ] Implementar lógica backend
- [ ] Crear interfaz frontend

### 🚧 Opción 3: Números (Por implementar)

- [ ] Definir funcionalidades específicas
- [ ] Implementar lógica backend
- [ ] Crear interfaz frontend

## 🎨 Tecnologías Utilizadas

### Backend

- **Java 17**: Lenguaje principal
- **JavaFX 21**: Framework de UI
- **Maven**: Gestión de dependencias y build
- **Gson**: Serialización JSON

### Frontend

- **React 18**: Librería de UI
- **Vite**: Build tool y dev server
- **TailwindCSS 3**: Framework de estilos
- **JavaScript ES6+**: Lenguaje frontend

## 📝 Notas Importantes

1. **Primera ejecución**: La primera vez que ejecutes la aplicación, asegúrate de haber construido el frontend con `npm run build`.
1. **Desarrollo**: Para desarrollo rápido, puedes ejecutar el frontend en modo web (`npm run dev`) para probar cambios visuales, pero necesitarás JavaFX para probar la integración completa.
1. **Build de producción**: Para crear un ejecutable standalone, usa `jpackage` (requiere Java 17+):

   ```bash
   mvn clean package
   jpackage --input target --main-jar ProyectoFinal-1.0-SNAPSHOT.jar --name ProyectoFinal --type exe
   ```
1. **Compatibilidad**: El proyecto está configurado para Windows, pero puede adaptarse fácilmente para macOS y Linux.

## 🐛 Solución de Problemas

### Error: "Frontend React no encontrado"

- Ejecuta `cd frontend && npm run build` para construir el frontend

### Error: "Bridge no inicializado"

- Verifica que JavaFX esté ejecutando la aplicación
- En modo desarrollo web, el bridge usa simulación automática

### Error de compilación Maven

- Verifica que tienes Java 17+ instalado: `java -version`
- Limpia el proyecto: `mvn clean`

## 👨‍💻 Autor

**[TU NOMBRE COMPLETO]**

- No. Control: [TU NÚMERO DE CONTROL]
- Carrera: Ingeniería en Sistemas Computacionales
- No. Lista: [TU NÚMERO DE LISTA]
- Fecha: 24 de Octubre de 2025

## 📄 Licencia

Este proyecto es parte de un trabajo académico para la materia de Fundamentos de Programación.

---

**¡Proyecto creado con ❤️ usando JavaFX + React + TailwindCSS!**