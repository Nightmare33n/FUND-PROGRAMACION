# Instalar Maven

Para compilar el proyecto Java necesitas tener Maven instalado.

## Opcion 1: Instalar Maven (Recomendado)

### Windows

1. **Descargar Maven**
   - Ve a: https://maven.apache.org/download.cgi
   - Descarga: `apache-maven-3.9.6-bin.zip`

2. **Extraer**
   - Extrae el ZIP en `C:\Program Files\Apache\maven`

3. **Configurar PATH**
   - Abre "Variables de entorno del sistema"
   - Agrega a PATH: `C:\Program Files\Apache\maven\bin`

4. **Verificar**
   ```bash
   mvn --version
   ```

### Alternativa: Usar Chocolatey

Si tienes Chocolatey instalado:
```bash
choco install maven
```

## Opcion 2: Usar Maven Wrapper (Ya incluido)

El proyecto ya incluye Maven Wrapper, pero necesita Maven instalado la primera vez para configurarse.

Una vez instalado Maven:
```bash
npm run build        # Usara mvnw.cmd automaticamente
```

## Opcion 3: Usar IntelliJ IDEA

IntelliJ IDEA incluye Maven integrado:

1. Abre el proyecto en IntelliJ
2. Ve a: View > Tool Windows > Maven
3. Ejecuta: ProyectoFinal > Lifecycle > package

## Verificar instalacion

Despues de instalar, verifica:

```bash
mvn --version
```

Deberias ver algo como:
```
Apache Maven 3.9.6
Maven home: C:\Program Files\Apache\maven
Java version: 17.0.x
```

## Siguiente paso

Una vez instalado Maven:

```bash
npm run rebuild
npm start
```

## Alternativa sin Maven

Si no puedes instalar Maven, puedes:

1. Pedir el archivo JAR ya compilado
2. Usar IntelliJ IDEA (incluye Maven)
3. Usar el build de alguien mas del equipo

---

Para mas ayuda: https://maven.apache.org/install.html
