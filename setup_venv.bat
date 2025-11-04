@echo off
echo ========================================
echo Setting Up Virtual Environment
echo ========================================
echo.

REM Check if virtual environment already exists
if exist "venv\" (
    echo Virtual environment already exists.
    echo.
    choice /C YN /M "Do you want to recreate it"
    if errorlevel 2 goto :skip_create
    if errorlevel 1 (
        echo Removing old virtual environment...
        rmdir /s /q venv
    )
)

:create_venv
echo Creating virtual environment...
python -m venv venv

if not exist "venv\" (
    echo.
    echo ERROR: Failed to create virtual environment.
    echo Make sure Python is installed and added to PATH.
    pause
    exit /b 1
)

echo.
echo Activating virtual environment...
call venv\Scripts\activate.bat

echo.
echo Installing dependencies...
pip install --upgrade pip
pip install -r requirements.txt

echo.
echo ========================================
echo SETUP COMPLETE!
echo ========================================
echo.
echo Virtual environment created at: venv\
echo.
echo To activate the virtual environment manually, run:
echo   venv\Scripts\activate.bat
echo.
echo To build the executable, run:
echo   build.bat
echo.

:skip_create
pause
