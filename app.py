from flask import Flask, render_template
import webbrowser
import os
import sys
from threading import Timer

# Get the correct base path for PyInstaller
def get_base_path():
    if getattr(sys, 'frozen', False):
        # Running as compiled executable
        return sys._MEIPASS
    else:
        # Running as script
        return os.path.abspath(os.path.dirname(__file__))

base_path = get_base_path()

# Initialize Flask with correct paths
app = Flask(__name__,
            template_folder=os.path.join(base_path, 'templates'),
            static_folder=os.path.join(base_path, 'static'))

@app.route('/')
def index():
    return render_template('todo.html')

def open_browser():
    """Open the browser after a short delay"""
    webbrowser.open('http://127.0.0.1:5000')

if __name__ == '__main__':
    # Auto-open browser after 1 second
    Timer(1, open_browser).start()
    
    # Run Flask app
    print("Starting TO-DO App...")
    print("Opening browser at http://127.0.0.1:5000")
    print("Press Ctrl+C to quit")
    app.run(debug=False, port=5000, use_reloader=False)