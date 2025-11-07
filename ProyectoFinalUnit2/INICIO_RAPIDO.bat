@echo off
echo ========================================
echo   Proyecto Final - Setup Rapido
echo   Andre Aguirre
echo ========================================
echo.

REM Verificar Node.js
echo [1/4] Verificando Node.js...
node --version >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Node.js no esta instalado
    echo Por favor instala Node.js desde: https://nodejs.org/
    echo.
    pause
    exit /b 1
)
node --version
echo.

REM Verificar NPM
echo [2/4] Verificando NPM...
npm --version
echo.

REM Instalar dependencias
echo [3/4] Instalando dependencias...
call npm run install:all
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Fallo la instalacion de dependencias
    pause
    exit /b 1
)
echo.

REM Construir proyecto
echo [4/4] Construyendo proyecto completo...
call npm run build
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo [ERROR] Fallo el build
    pause
    exit /b 1
)

echo.
echo ========================================
echo   SETUP COMPLETADO EXITOSAMENTE
echo ========================================
echo.
echo Ahora puedes ejecutar:
echo   npm start       - Para ejecutar la aplicacion
echo   npm run dev     - Para desarrollo del frontend
echo   npm run help    - Para ver todos los comandos
echo.
echo O simplemente ejecuta: ejecutar.bat
echo.
pause
