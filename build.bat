@echo off
echo ========================================
echo Building TO-DO App Executable
echo ========================================
echo.

REM Check if virtual environment exists
if not exist "venv\" (
    echo Virtual environment not found!
    echo.
    echo Please run setup_venv.bat first to create the virtual environment.
    echo.
    choice /C YN /M "Do you want to create it now"
    if errorlevel 2 goto :end
    if errorlevel 1 (
        call setup_venv.bat
        if errorlevel 1 goto :end
    )
)

echo Activating virtual environment...
call venv\Scripts\activate.bat

if errorlevel 1 (
    echo.
    echo ERROR: Failed to activate virtual environment.
    echo Please run setup_venv.bat first.
    pause
    exit /b 1
)

echo.
echo Checking dependencies...
python -c "import flask; import PyInstaller" 2>nul
if errorlevel 1 (
    echo Installing missing dependencies...
    pip install -r requirements.txt
    echo.
)

echo Cleaning previous build...
if exist "build\" rmdir /s /q build
if exist "dist\" rmdir /s /q dist

echo.
echo Building executable with PyInstaller...
echo This may take a minute...
echo.
pyinstaller todo_app.spec

echo.
if exist "dist\TodoApp.exe" (
    echo ========================================
    echo BUILD SUCCESSFUL!
    echo ========================================
    echo.
    echo Executable created at: dist\TodoApp.exe
    echo File size: 
    for %%A in ("dist\TodoApp.exe") do echo   %%~zA bytes
    echo.
    echo You can now run: dist\TodoApp.exe
    echo.
    echo The executable is portable and can be copied to any Windows PC.
    echo.
) else (
    echo ========================================
    echo BUILD FAILED!
    echo ========================================
    echo Please check the error messages above.
    echo.
)

:end
pause
