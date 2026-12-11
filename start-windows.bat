@echo off
title Karan Kumar Portfolio
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is not installed. Get it from https://nodejs.org & pause & exit /b)
if not exist node_modules (echo Installing packages, first run only... & call npm install)
call npm run dev
pause
