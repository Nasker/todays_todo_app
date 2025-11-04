let tasks = []; // Initialize tasks array

document.getElementById('loadJson').addEventListener('click', function() {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.json'; // Only accept JSON files
    fileInput.onchange = e => {
        const file = e.target.files[0];
        if (!file) return; // No file selected

        // Validate file type
        if (file.type !== 'application/json') {
            alert('Please select a valid JSON file.');
            return;
        }

        const reader = new FileReader();
        reader.onload = event => {
            try {
                const jsonData = JSON.parse(event.target.result);
                // Support both "tasks" and "bugs" keys for compatibility
                tasks = jsonData.tasks || jsonData.bugs || [];
                populateTodoList(tasks);
            } catch (error) {
                alert('Error parsing JSON file. Please ensure it is in the correct format.');
            }
        };
        reader.readAsText(file);
    };
    fileInput.click();
});

document.getElementById('saveJson').addEventListener('click', function() {
    const filename = prompt("Enter the filename to save as:", "tasks.json");
    if (filename) {
        saveJson(tasks, filename); // Save the current tasks array with user-defined filename
    }
});

document.getElementById('newTask').addEventListener('click', function() {
    openNewTaskModal();
});

function populateTodoList(tasks) {
    const todoList = document.getElementById('todoList');
    const saveButton = document.getElementById('saveJson');
    
    todoList.innerHTML = ''; // Clear existing list
    tasks.forEach((bug, index) => {
        const listItem = document.createElement('li');
        listItem.className = bug.solved ? 'solved' : ''; // Add class if solved
        listItem.innerHTML = `
            <button class="delete-btn" data-index="${index}" title="Delete task">&times;</button>
            <button class="edit-btn" data-index="${index}">Edit</button>
            <h2>${bug.title}</h2>
            <p><strong>Background:</strong> ${bug.background}</p>
            <p><strong>Proposed Solution:</strong> ${bug.proposed_solution}</p>
            <p><strong>Current Status:</strong> ${bug.current_status}</p>
        `;
        
        // Add click event to toggle solved status (only on list item, not buttons)
        listItem.addEventListener('click', (e) => {
            // Don't toggle if clicking the edit or delete button
            if (e.target.classList.contains('edit-btn') || e.target.classList.contains('delete-btn')) {
                return;
            }
            bug.solved = !bug.solved; // Toggle solved status
            listItem.classList.toggle('solved'); // Toggle class
            toggleSaveButton(tasks); // Check if save button should be visible
        });
        
        // Add delete button click handler
        const deleteBtn = listItem.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent triggering the list item click
            deleteTask(index);
        });
        
        // Add edit button click handler
        const editBtn = listItem.querySelector('.edit-btn');
        editBtn.addEventListener('click', (e) => {
            e.stopPropagation(); // Prevent triggering the list item click
            openEditModal(index);
        });
        
        todoList.appendChild(listItem);
    });
    
    toggleSaveButton(tasks); // Check if save button should be visible
}

function toggleSaveButton(tasks) {
    const saveButton = document.getElementById('saveJson');
    saveButton.style.display = tasks.length > 0 ? 'inline-block' : 'none'; // Show or hide save button
}

function saveJson(tasks, filename) {
    const json = JSON.stringify({ tasks }, null, 2);
    
    // Create a Blob from the JSON string
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    // Create a link element to download the file
    const a = document.createElement('a');
    a.href = url;
    a.download = filename; // Use the user-defined filename
    document.body.appendChild(a);
    a.click(); // Trigger the download
    document.body.removeChild(a); // Clean up
    URL.revokeObjectURL(url); // Free up memory
}

// Open edit modal for a specific task
function openEditModal(index) {
    const task = tasks[index];
    const modal = document.getElementById('editModal');
    
    // Populate form fields
    document.getElementById('editTitle').value = task.title;
    document.getElementById('editBackground').value = task.background;
    document.getElementById('editSolution').value = task.proposed_solution;
    document.getElementById('editStatus').value = task.current_status;
    document.getElementById('editSolved').checked = task.solved;
    
    // Store the index for saving later
    modal.dataset.editIndex = index;
    
    // Show modal
    modal.style.display = 'block';
}

// Close edit modal
function closeEditModal() {
    const modal = document.getElementById('editModal');
    modal.style.display = 'none';
}

// Save edited task or create new task
function saveEditedTask() {
    const modal = document.getElementById('editModal');
    const index = parseInt(modal.dataset.editIndex);
    
    const taskData = {
        title: document.getElementById('editTitle').value,
        background: document.getElementById('editBackground').value,
        proposed_solution: document.getElementById('editSolution').value,
        current_status: document.getElementById('editStatus').value,
        solved: document.getElementById('editSolved').checked
    };
    
    if (index === -1) {
        // New task
        tasks.push(taskData);
    } else {
        // Update existing task
        tasks[index] = taskData;
    }
    
    // Refresh the list
    populateTodoList(tasks);
    
    // Reset modal title
    document.querySelector('.modal-content h2').textContent = 'Edit Task';
    
    // Close modal
    closeEditModal();
}

// Delete task with confirmation
function deleteTask(index) {
    const task = tasks[index];
    if (confirm(`Are you sure you want to delete "${task.title}"?`)) {
        tasks.splice(index, 1);
        populateTodoList(tasks);
    }
}

// Open modal for creating a new task
function openNewTaskModal() {
    const modal = document.getElementById('editModal');
    
    // Clear form fields
    document.getElementById('editTitle').value = '';
    document.getElementById('editBackground').value = '';
    document.getElementById('editSolution').value = '';
    document.getElementById('editStatus').value = '';
    document.getElementById('editSolved').checked = false;
    
    // Set index to -1 to indicate new task
    modal.dataset.editIndex = '-1';
    
    // Change modal title
    document.querySelector('.modal-content h2').textContent = 'New Task';
    
    // Show modal
    modal.style.display = 'block';
}

// Close modal when clicking outside of it
window.onclick = function(event) {
    const modal = document.getElementById('editModal');
    if (event.target === modal) {
        closeEditModal();
    }
}