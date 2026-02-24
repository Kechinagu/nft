@echo off
REM Sandstonecoin Installation Script for Windows

echo ======================================
echo Sandstonecoin Platform Setup
echo ======================================
echo.

REM Check Node.js
node -v >nul 2>&1
if errorlevel 1 (
    echo X Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

echo o Node.js version:
node -v
echo o NPM version:
npm -v
echo.

REM Install backend dependencies
echo Installing backend dependencies...
cd backend
call npm install

if errorlevel 1 (
    echo X Failed to install backend dependencies
    pause
    exit /b 1
)

echo o Backend dependencies installed
cd ..
echo.

echo ======================================
echo Setup Complete!
echo ======================================
echo.
echo To start the application:
echo.
echo 1. Backend:
echo    cd backend
echo    npm start (production)
echo    npm run dev (development)
echo.
echo 2. Frontend:
echo    Open frontend/index.html in browser
echo    or run: npx http-server ./frontend -p 8000
echo.
echo 3. Access:
echo    Frontend: http://localhost:8000
echo    Backend: http://localhost:5000
echo.
pause
