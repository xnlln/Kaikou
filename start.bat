@echo off
title Kaikou - keep this window open while you learn
cd /d "%~dp0"
where node >nul 2>nul || (echo Kaikou needs Node.js. Get it from https://nodejs.org and run this again. & pause & exit /b 1)
if not exist node_modules (echo First run: installing... & call npm install --no-fund --no-audit)
if not exist models\model.int8.onnx node tools\get-model.mjs
start "" /b cmd /c "timeout /t 2 /nobreak >nul & start http://localhost:5178"
node server.mjs
pause
