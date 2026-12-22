@echo off
cd /d "%~dp0"
title Site Demo - Hermes

where npm >nul 2>nul
if errorlevel 1 (
  echo [ERREUR] npm est introuvable. Installe Node.js LTS : https://nodejs.org
  echo          ou : winget install OpenJS.NodeJS.LTS
  pause
  exit /b 1
)

if not exist node_modules (
  echo Installation des dependances ^(premiere fois, ~1-2 min^)...
  call npm install
  if errorlevel 1 (
    echo [ERREUR] echec de npm install
    pause
    exit /b 1
  )
)

echo.
echo  Site de demonstration : http://localhost:3000
echo  Pages : /  /agenda  /chatbot  /catalogue  /jeu
echo  Arrete avec Ctrl+C
echo.

start "" http://localhost:3000
call npm run dev

pause