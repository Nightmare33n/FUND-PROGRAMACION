@echo off
echo ========================================
echo   Creando Ejecutable de Windows (.exe)
echo   Proyecto Final - Fundamentos
echo ========================================
echo.

REM Verificar que existe el JAR
if not exist "target\ProyectoFinal-1.0-SNAPSHOT-launcher.jar" (
    echo ERROR: No se encuentra el JAR. Ejecuta primero: mvn clean package
    pause
    exit /b 1
)

echo [1/3] Preparando directorios...
if exist "distributable" rmdir /s /q distributable
mkdir distributable

echo.
echo [2/3] Creando ejecutable con jpackage...
echo (Esto puede tomar varios minutos)
echo.

jpackage ^
    --input target ^
    --name "ProyectoFinal" ^
    --main-jar ProyectoFinal-1.0-SNAPSHOT-launcher.jar ^
    --main-class com.proyectofinal.Launcher ^
    --type exe ^
    --dest distributable ^
    --app-version "1.0" ^
    --vendor "Andre Aguirre" ^
    --description "Proyecto Final - Fundamentos de Programacion" ^
    --win-dir-chooser ^
    --win-menu ^
    --win-shortcut ^
    --java-options "-Xmx512m"

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ERROR: Fallo la creacion del ejecutable
    echo.
    echo Posibles soluciones:
    echo 1. Asegurate de tener Java 17 o superior con jpackage
    echo 2. Verifica: jpackage --version
    echo 3. Si no tienes jpackage, necesitas instalar un JDK completo
    echo.
    pause
    exit /b 1
)

echo.
echo [3/3] Limpiando archivos temporales...

echo.
echo ========================================
echo   EJECUTABLE CREADO EXITOSAMENTE!
echo ========================================
echo.
echo Ubicacion: distributable\ProyectoFinal-1.0.exe
echo.
echo El instalador incluye:
echo - Java Runtime (JRE) embebido
echo - Toda la aplicacion (Frontend + Backend)
echo - Iconos del menu de inicio
echo - Desinstalador automatico
echo.
echo Para distribuir: Comparte el archivo .exe
echo Los usuarios NO necesitan tener Java instalado
echo.
pause
