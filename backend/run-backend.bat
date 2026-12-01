@echo off
title Skillora Backend (FastAPI - Port 8000)
cd /d "%~dp0"

echo ========================================================
echo   Skillora Backend - FastAPI
echo ========================================================
echo Directory: %CD%
echo.

python -c "import fastapi, uvicorn, pydantic, groq" >nul 2>&1
if %errorlevel% neq 0 (
    echo [INFO] Missing required Python packages.
    echo [INFO] Installing dependencies from requirements.txt...
    pip install -r requirements.txt
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install dependencies.
        pause
        exit /b 1
    )
)

echo.
echo [INFO] Starting FastAPI server on http://localhost:8000 (0.0.0.0:8000) ...
python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000
if %errorlevel% neq 0 (
    echo.
    echo [ERROR] Backend failed to start.
    pause
)
