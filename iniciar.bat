@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Instale Node.js 22.12 o superior y vuelva a ejecutar iniciar.bat.
 pause
 exit /b 1
)
start "" http://localhost:5173
node server.mjs
pause
