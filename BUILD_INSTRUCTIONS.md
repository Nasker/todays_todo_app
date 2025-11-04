# Building TO-DO App Executable

## Prerequisites

1. Install Python 3.8+ (if not already installed)
2. Ensure Python is added to PATH

## Quick Start (Recommended)

### Step 1: Setup Virtual Environment
Double-click: **`setup_venv.bat`**

This will:
- Create a virtual environment in the `venv` folder
- Install all required dependencies (Flask, PyInstaller)
- Keep your system Python clean

### Step 2: Build Executable
Double-click: **`build.bat`**

This will:
- Activate the virtual environment automatically
- Build the executable using PyInstaller
- Create `dist\TodoApp.exe`

### Step 3: Run
Double-click: **`dist\TodoApp.exe`**

## Development Mode

To run the app in development mode (for testing changes):
Double-click: **`run_dev.bat`**

## Manual Build Instructions

### Option 1: Using the .spec file (Recommended)

```bash
pyinstaller todo_app.spec
```

### Option 2: Using command line

```bash
pyinstaller --onefile --name TodoApp --add-data "templates;templates" --add-data "static;static" app.py
```

**Note for Linux/Mac:** Use `:` instead of `;` in `--add-data`:
```bash
pyinstaller --onefile --name TodoApp --add-data "templates:templates" --add-data "static:static" app.py
```

## Output

The executable will be created in the `dist` folder:
- **Windows:** `dist\TodoApp.exe`
- **Linux/Mac:** `dist/TodoApp`

## Running the Executable

Simply double-click `TodoApp.exe` (or run `./TodoApp` on Linux/Mac).

The app will:
1. Start a local web server on port 5000
2. Automatically open your default browser to http://127.0.0.1:5000
3. Display the TO-DO app

To quit: Press `Ctrl+C` in the console window or close the console.

## Optional: Hide Console Window

To hide the console window (Windows only), edit `todo_app.spec`:
- Change `console=True` to `console=False`
- Rebuild with `pyinstaller todo_app.spec`

**Note:** With console hidden, you'll need to use Task Manager to close the app.

## Optional: Add Custom Icon

1. Get an `.ico` file (Windows) or `.icns` file (Mac)
2. Place it in the project folder
3. Edit `todo_app.spec`:
   - Change `icon=None` to `icon='your_icon.ico'`
4. Rebuild with `pyinstaller todo_app.spec`

## Troubleshooting

### "Port already in use" error
- Close any other apps using port 5000
- Or change the port in `app.py` (line 35)

### Templates/Static files not found
- Make sure you're using the `.spec` file
- Verify the `datas` section includes both folders

### Antivirus blocking the executable
- This is common with PyInstaller executables
- Add an exception in your antivirus software
- Or sign the executable with a code signing certificate
