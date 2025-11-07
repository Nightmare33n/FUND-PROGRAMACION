# Instrucciones para Ejecutar la Aplicación

## Requisitos Previos

1. **Java 17 o superior** instalado en tu sistema
   - Verifica con: `java -version`
   - Descarga desde: https://www.oracle.com/java/technologies/downloads/

2. **Maven** (solo si vas a recompilar)
   - Verifica con: `mvn -version`

## Opción 1: Ejecutar directamente (Recomendado)

### Windows:
```bash
ejecutar.bat
```

Simplemente haz doble clic en el archivo `ejecutar.bat` o ejecútalo desde la terminal.

### Linux/Mac:
```bash
java -jar target/ProyectoFinal-1.0-SNAPSHOT-launcher.jar
```

## Opción 2: Recompilar y ejecutar

Si necesitas recompilar la aplicación (por ejemplo, después de hacer cambios):

```bash
# 1. Compilar y empaquetar
mvn clean package

# 2. Ejecutar
ejecutar.bat   # Windows
# o
java -jar target/ProyectoFinal-1.0-SNAPSHOT-launcher.jar   # Linux/Mac
```

## Credenciales de Login

- **Usuario**: `usuario`
- **Contraseña**: `123`

## Archivos Importantes

- `target/ProyectoFinal-1.0-SNAPSHOT-launcher.jar` - Ejecutable principal
- `ejecutar.bat` - Script de ejecución para Windows
- `pom.xml` - Configuración de Maven
- `frontend/` - Código fuente del frontend React
- `src/` - Código fuente del backend Java

## Solución de Problemas

### Error: "java" no se reconoce como comando
- Asegúrate de tener Java 17+ instalado
- Verifica que Java esté en el PATH del sistema

### Error: "No se encuentra el archivo JAR"
- Ejecuta `mvn clean package` primero
- Verifica que el archivo exista en `target/`

### La aplicación no muestra la interfaz
- Asegúrate de que el frontend fue compilado correctamente
- Revisa que existan archivos en `src/main/resources/webapp/`

### Modificar el código frontend
1. Ve a la carpeta `frontend/`
2. Realiza tus cambios en `src/`
3. Ejecuta `npm run build`
4. Ejecuta `mvn clean package`
5. Ejecuta la aplicación

## Estructura del Proyecto

```
ProyectoFinalUnit2/
├── ejecutar.bat                    # Script de ejecución
├── pom.xml                         # Configuración Maven
├── frontend/                       # Frontend React
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── src/main/
│   ├── java/com/proyectofinal/    # Backend Java
│   │   ├── Main.java
│   │   ├── Launcher.java
│   │   ├── controller/
│   │   └── model/
│   └── resources/webapp/           # Frontend compilado
└── target/                         # Archivos compilados
    └── ProyectoFinal-1.0-SNAPSHOT-launcher.jar
```

## Notas Adicionales

- El JAR generado es **portable** - puedes copiarlo a cualquier computadora con Java 17+
- El frontend React está **embebido** dentro del JAR
- La aplicación usa JavaFX WebView para mostrar la interfaz React
- No requiere servidor web externo
