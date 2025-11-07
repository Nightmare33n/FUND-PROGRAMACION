@echo off
echo ======================================
echo   Proyecto Final - Fundamentos de Programacion
echo   Andre Aguirre
echo ======================================
echo.
echo Iniciando aplicacion...
echo.

REM Verificar si existe el JAR
if not exist "target\ProyectoFinal-1.0-SNAPSHOT-launcher.jar" (
    echo.
    echo [WARNING] JAR no encontrado. Intentando construir...
    echo.
    call npm run build
    if %ERRORLEVEL% NEQ 0 (
        echo.
        echo [ERROR] Fallo el build. Ejecuta: npm run build
        pause
        exit /b 1
    )
)

REM Ejecutar el JAR con JavaFX
java -jar "target\ProyectoFinal-1.0-SNAPSHOT-launcher.jar"

if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] No se pudo iniciar la aplicacion.
    echo.
    echo Posibles soluciones:
    echo 1. Asegurate de tener Java 17 o superior instalado
    echo 2. Ejecuta: npm run build
    echo 3. Verifica que el archivo target\ProyectoFinal-1.0-SNAPSHOT-launcher.jar exista
    echo.
    pause
)
