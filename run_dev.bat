@echo off
echo ========================================
echo Running TO-DO App (Development Mode)
echo ========================================
echo.

REM Check if virtual environment exists
if not exist "venv\" (
    echo Virtual environment not found!
    echo Please run setup_venv.bat first.
    echo.
    pause
    exit /b 1
)

echo Activating virtual environment...
call venv\Scripts\activate.bat

echo.
echo Starting Flask development server...
echo.
echo The app will open in your browser automatically.
echo Press Ctrl+C to stop the server.
echo.

python app.py

pause
