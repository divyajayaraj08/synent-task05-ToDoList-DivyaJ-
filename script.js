// State Management
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// DOM Elements
const taskInput = document.getElementById('task-input');
const addBtn = document.getElementById('add-btn');
const taskList = document.getElementById('task-list');
const taskCount = document.getElementById('task-count');
const dateDisplay = document.getElementById('date-display');
const clearCompletedBtn = document.getElementById('clear-completed');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    updateDate();
    renderTasks();
});

// Functions
function updateDate() {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    dateDisplay.textContent = new Date().toLocaleDateString(undefined, options);
}

function renderTasks() {
    taskList.innerHTML = '';
    
    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;
        li.dataset.index = index;
        
        li.innerHTML = `
            <div class="task-checkbox" onclick="toggleTask(${index})"></div>
            <span class="task-text">${task.text}</span>
            <button class="delete-btn" onclick="deleteTask(${index})" aria-label="Delete Task">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
            </button>
        `;
        
        taskList.appendChild(li);
    });
    
    updateStats();
    saveToLocal();
}

function addTask() {
    const text = taskInput.value.trim();
    if (text) {
        tasks.push({
            text: text,
            completed: false,
            id: Date.now()
        });
        taskInput.value = '';
        renderTasks();
        
        // Focus back to input
        taskInput.focus();
    }
}

function deleteTask(index) {
    const li = taskList.children[index];
    li.style.transform = 'scale(0.95)';
    li.style.opacity = '0';
    
    setTimeout(() => {
        tasks.splice(index, 1);
        renderTasks();
    }, 300);
}

function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

function clearCompleted() {
    tasks = tasks.filter(task => !task.completed);
    renderTasks();
}

function updateStats() {
    const activeTasks = tasks.filter(task => !task.completed).length;
    taskCount.textContent = `${activeTasks} task${activeTasks !== 1 ? 's' : ''} left`;
}

function saveToLocal() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Event Listeners
addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask();
    }
});

clearCompletedBtn.addEventListener('click', clearCompleted);

// Optional: Add a subtle animation on page load for the input
taskInput.addEventListener('focus', () => {
    taskInput.parentElement.style.transform = 'scale(1.02)';
}, true);

taskInput.addEventListener('blur', () => {
    taskInput.parentElement.style.transform = 'scale(1)';
}, true);
