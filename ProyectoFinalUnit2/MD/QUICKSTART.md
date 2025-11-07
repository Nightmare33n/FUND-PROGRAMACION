# 🚀 Guía Rápida de Inicio

## Pasos Rápidos para Ejecutar el Proyecto

### 1. Verificar Requisitos

Asegúrate de tener instalado:
- ✅ **Java JDK 17+**
  ```bash
  java -version
  ```
- ✅ **Node.js 18+**
  ```bash
  node --version
  ```
- ✅ **Maven 3.6+**
  ```bash
  mvn --version
  ```

### 2. Instalar y Construir

```bash
# Paso 1: Instalar dependencias del frontend
cd frontend
npm install

# Paso 2: Construir el frontend
npm run build

# Paso 3: Volver al directorio raíz
cd ..

# Paso 4: Compilar el proyecto Java
mvn clean compile

# Paso 5: Ejecutar la aplicación
mvn javafx:run
```

### 3. Iniciar Sesión

Usa estas credenciales de prueba:
- **Usuario**: `JDOE_01`
- **Contraseña**: `password123`

---

## 📝 Resumen del Proyecto

### Tecnologías
- **Backend**: Java 17 + JavaFX 21 + Maven
- **Frontend**: React 18 + Vite + TailwindCSS 3
- **Arquitectura**: MVC Híbrido con comunicación Java↔JavaScript

### Estructura de Archivos Clave

```
ProyectoFinalUnit2/
├── src/main/java/com/proyectofinal/
│   ├── Main.java                      # Inicializa JavaFX + WebView
│   ├── controller/AppController.java  # Lógica de negocio
│   └── model/User.java                # Modelo de datos
│
├── frontend/src/
│   ├── components/                    # Componentes React
│   │   ├── Login.jsx                  # Pantalla de login
│   │   ├── MainMenu.jsx               # Menú principal
│   │   ├── Meses.jsx                  # Gestión de meses ✅
│   │   ├── Alumnos.jsx                # Por implementar 🚧
│   │   └── Numeros.jsx                # Por implementar 🚧
│   ├── services/bridge.js             # Comunicación Java↔React
│   └── App.jsx                        # Componente raíz
│
├── pom.xml                            # Configuración Maven
└── README.md                          # Documentación completa
```

### Funcionalidades Implementadas

#### ✅ Parte 1: Sistema de Login
- Validación de credenciales
- Mensajes de error/éxito
- Interfaz moderna con TailwindCSS

#### ✅ Parte 2: Menú Principal
- 4 opciones: Meses, Alumnos, Números, Salir
- Navegación fluida
- Validación de opciones incorrectas

#### ✅ Opción 1: Meses (COMPLETA)
- Ingresar mes (1-12) y año
- Calcular días del mes
- Detectar años bisiestos
- Estadísticas de uso
- Historial de consultas
- Contadores visuales

#### 🚧 Opción 2: Alumnos (Por Implementar)
- Estructura base creada
- Listo para agregar funcionalidad

#### 🚧 Opción 3: Números (Por Implementar)
- Estructura base creada
- Listo para agregar funcionalidad

---

## 🎨 Capturas de Pantalla

### Login
Pantalla de inicio con validación de credenciales y diseño moderno.

### Menú Principal
Menú con 4 opciones estilizadas con gradientes y efectos hover.

### Opción Meses
Interfaz completa con formularios, historial y estadísticas visuales.

---

## 🛠️ Comandos Útiles

### Desarrollo Frontend (Modo Web)
```bash
cd frontend
npm run dev
```
Abre `http://localhost:5173` en el navegador.

### Reconstruir Frontend
```bash
cd frontend
npm run build
```

### Ejecutar Aplicación JavaFX
```bash
mvn javafx:run
```

### Limpiar y Recompilar
```bash
mvn clean compile
```

### Crear JAR Ejecutable
```bash
mvn clean package
```

---

## ❓ Solución Rápida de Problemas

### "Frontend React no encontrado"
```bash
cd frontend && npm run build
```

### "Java version error"
Instala Java 17 o superior desde: https://adoptium.net/

### "Node not found"
Instala Node.js desde: https://nodejs.org/

### El frontend no se actualiza
1. Reconstruye el frontend: `cd frontend && npm run build`
2. Reinicia la aplicación JavaFX: `mvn javafx:run`

---

## 📚 Recursos Adicionales

- **README.md**: Documentación completa del proyecto
- **Código fuente comentado**: Todos los archivos Java y React tienen comentarios explicativos
- **Bridge Java↔React**: Ver `frontend/src/services/bridge.js`

---

## 🎯 Próximos Pasos

1. **Implementar Opción Alumnos**:
   - Editar `AppController.java` → método `processAlumnos()`
   - Actualizar `frontend/src/components/Alumnos.jsx`

2. **Implementar Opción Números**:
   - Editar `AppController.java` → método `processNumeros()`
   - Actualizar `frontend/src/components/Numeros.jsx`

3. **Personalizar**:
   - Cambiar credenciales en `AppController.java` (línea ~30)
   - Actualizar comentarios con tu información personal
   - Ajustar colores y estilos en componentes React

---

**¡Proyecto listo para usar! 🎉**

Para más detalles, consulta `README.md`.
