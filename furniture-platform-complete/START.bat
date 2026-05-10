@echo off
echo ========================================
echo  Artisan Furniture Platform Starter
echo ========================================
echo.

echo Checking if Node.js is installed...
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Node.js found!
echo.

echo ========================================
echo  Installing Backend Dependencies...
echo ========================================
cd backend
if not exist "node_modules" (
    echo Installing backend packages...
    call npm install
) else (
    echo Backend dependencies already installed.
)

echo.
echo ========================================
echo  Installing Frontend Dependencies...
echo ========================================
cd ..\frontend
if not exist "node_modules" (
    echo Installing frontend packages (this may take 2-3 minutes)...
    call npm install
) else (
    echo Frontend dependencies already installed.
)

echo.
echo ========================================
echo  Starting Backend Server...
echo ========================================
cd ..\backend
start cmd /k "echo Backend Server && npm start"

echo Waiting for backend to start...
timeout /t 5 /nobreak >nul

echo.
echo ========================================
echo  Starting Frontend App...
echo ========================================
cd ..\frontend
start cmd /k "echo Frontend App && npm start"

echo.
echo ========================================
echo  SUCCESS!
echo ========================================
echo.
echo Backend: http://localhost:3000
echo Frontend: http://localhost:3001
echo.
echo Login with:
echo   Email: demo@artisan.com
echo   Password: demo123
echo.
echo Press any key to exit this window...
echo (Keep the other two windows open!)
pause >nul
