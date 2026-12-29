@echo off
chcp 65001 >nul
title JISU Portfolio
cd /d "%~dp0"
where node >nul 2>nul || (echo Node.js is not installed: https://nodejs.org & pause & exit /b 1)
node tools\start.cjs %*
if errorlevel 1 pause
