@echo off
title Skillora Frontend (Next.js - Port 3000)
cd /d "%~dp0"

echo ========================================================
echo   Skillora Frontend - Next.js
echo ========================================================
echo Directory: %CD%
echo.

if not exist "node_modules" (
    echo [INFO] node_modules folder missing. Running npm install...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] npm install failed.
        pause
        exit /b 1
    )
)

echo.
echo [INFO] Starting Next.js development server on http://localhost:3000 ...
call npm run dev
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Frontend server failed to start.
    pause
)
