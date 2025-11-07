# Maven Wrapper

Este proyecto incluye **Maven Wrapper** para que no necesites instalar Maven manualmente.

## Que es Maven Wrapper?

Maven Wrapper es una herramienta que descarga y ejecuta Maven automaticamente sin necesidad de instalarlo en tu sistema. Es similar a como npm o npx funcionan.

## Como funciona?

El proyecto incluye estos archivos:

- `mvnw` - Script para Linux/Mac
- `mvnw.cmd` - Script para Windows
- `.mvn/wrapper/` - Archivos de configuracion

## Uso

### En Windows:
```bash
mvnw.cmd clean package
mvnw.cmd clean
mvnw.cmd compile
```

### En Linux/Mac:
```bash
./mvnw clean package
./mvnw clean
./mvnw compile
```

## Ventajas

1. No necesitas instalar Maven
2. Todos usan la misma version de Maven
3. El proyecto es portable
4. Funciona en cualquier computadora con Java

## Scripts NPM (Recomendado)

Los scripts NPM ya usan Maven Wrapper automaticamente:

```bash
npm run build           # Usa mvnw automaticamente
npm run clean:backend   # Usa mvnw automaticamente
npm run package         # Usa mvnw automaticamente
```

No necesitas llamar a `mvnw` directamente, los scripts NPM lo hacen por ti.

## Primera Ejecucion

La primera vez que uses Maven Wrapper:

1. Descargara Maven automaticamente (puede tardar unos minutos)
2. Lo guardara en `~/.m2/wrapper/dists/`
3. Las siguientes ejecuciones seran rapidas

## Si prefieres instalar Maven

Puedes instalar Maven manualmente:

1. Descarga desde: https://maven.apache.org/download.cgi
2. Extrae y agrega al PATH
3. Verifica con: `mvn --version`

Ambas opciones funcionan. Maven Wrapper es recomendado para proyectos compartidos.

## Requisitos

- Java 17 o superior
- Conexion a internet (solo primera vez)

## Solucion de Problemas

### Error: "mvnw.cmd no se reconoce"
Asegurate de estar en la raiz del proyecto donde esta el archivo `mvnw.cmd`

### Error de permisos en Linux/Mac
```bash
chmod +x mvnw
./mvnw --version
```

### Maven no se descarga
Verifica tu conexion a internet y firewall

---

Para mas informacion: https://maven.apache.org/wrapper/
