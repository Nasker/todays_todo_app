# TO-DO App

A modern, web-based TO-DO application with full CRUD functionality, built with Flask and packaged as a standalone Windows executable.

## Features

✅ **Load/Save JSON** - Import and export task lists  
✅ **Create Tasks** - Add new tasks with detailed information  
✅ **Edit Tasks** - Modify task details in a modal dialog  
✅ **Delete Tasks** - Remove tasks with confirmation  
✅ **Toggle Status** - Click tasks to mark as done/not done  
✅ **Color-Coded** - Yellow/orange for pending, green for completed  
✅ **Standalone Executable** - No Python installation required to run

## Quick Start

### For Users (Running the App)

1. Download `TodoApp.exe` from the `dist` folder
2. Double-click to run
3. Browser opens automatically
4. Start managing your tasks!

### For Developers (Building from Source)

#### Step 1: Setup
```batch
# Double-click this file:
setup_venv.bat
```

#### Step 2: Build
```batch
# Double-click this file:
build.bat
```

#### Step 3: Run
```batch
# The executable will be in:
dist\TodoApp.exe
```

## Development

### Run in Development Mode
```batch
run_dev.bat
```
Or manually:
```batch
venv\Scripts\activate
python app.py
```

### Project Structure
```
to do/
├── app.py                  # Flask application
├── templates/
│   └── todo.html          # HTML template
├── static/
│   ├── script.js          # JavaScript functionality
│   ├── styles.css         # CSS styling
│   └── favicon.ico        # App icon
├── data/
│   └── bugs.json          # Sample data
├── venv/                  # Virtual environment (created by setup)
├── dist/                  # Built executable (created by build)
├── setup_venv.bat         # Setup virtual environment
├── build.bat              # Build executable
├── run_dev.bat            # Run development server
└── requirements.txt       # Python dependencies
```

## Task JSON Format

```json
{
  "tasks": [
    {
      "title": "Task Title",
      "background": "Background information",
      "proposed_solution": "How to solve it",
      "current_status": "Current progress",
      "solved": false
    }
  ]
}
```

## Technologies

- **Backend:** Flask (Python web framework)
- **Frontend:** Vanilla JavaScript, HTML5, CSS3
- **Packaging:** PyInstaller
- **Browser:** Auto-opens default browser

## Requirements

### For Running (End Users)
- Windows 7 or later
- No additional software needed

### For Building (Developers)
- Python 3.8+
- See `requirements.txt` for Python packages

## License

Free to use and modify.

## Author

Built with ❤️ for task management
