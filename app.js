// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const body = document.body;

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    const icon = themeToggle.querySelector('i');
    if (body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
});

// Mobile Menu Toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const sidebar = document.getElementById('sidebar');

mobileMenuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('active');
});

// Navigation
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.content-section');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        // Remove active class from all links and sections
        navLinks.forEach(l => l.classList.remove('active'));
        sections.forEach(s => s.classList.remove('active'));

        // Add active class to clicked link
        link.classList.add('active');

        // Show corresponding section
        const targetId = link.getAttribute('href').substring(1);
        document.getElementById(targetId).classList.add('active');

        // Close mobile menu
        if (window.innerWidth <= 768) {
            sidebar.classList.remove('active');
        }

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});


// Todo Stats Update
function updateTodoStats() {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;
    const active = total - completed;
    
    document.getElementById('totalTasks').textContent = total;
    document.getElementById('completedTasks').textContent = completed;
    document.getElementById('activeTasks').textContent = active;
}
// Todo List
const todoInput = document.getElementById('todoInput');
const addTodoBtn = document.getElementById('addTodo');
const todoList = document.getElementById('todoList');
const todoFilter = document.getElementById('todoFilter');

let todos = [];

function renderTodos() {
    const filter = todoFilter.value;
    todoList.innerHTML = '';

    let filteredTodos = todos;
    if (filter === 'active') {
        filteredTodos = todos.filter(t => !t.completed);
    } else if (filter === 'completed') {
        filteredTodos = todos.filter(t => t.completed);
    }

    filteredTodos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;

        const leftDiv = document.createElement('div');
        leftDiv.className = 'todo-left';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'todo-checkbox';
        checkbox.checked = todo.completed;
        checkbox.addEventListener('change', () => toggleTodo(index));

        const textSpan = document.createElement('span');
        textSpan.className = 'todo-text';
        textSpan.textContent = todo.text;

        leftDiv.appendChild(checkbox);
        leftDiv.appendChild(textSpan);

        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'todo-actions';

        const editBtn = document.createElement('button');
        editBtn.className = 'todo-btn edit-btn';
        editBtn.textContent = 'Tahrirlash';
        editBtn.addEventListener('click', () => editTodo(index, li, textSpan));

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'todo-btn delete-btn';
        deleteBtn.textContent = "O'chirish";
        deleteBtn.addEventListener('click', () => deleteTodo(index));

        actionsDiv.appendChild(editBtn);
        actionsDiv.appendChild(deleteBtn);

        li.appendChild(leftDiv);
        li.appendChild(actionsDiv);
        todoList.appendChild(li);

        updateTodoStats();
    });
}

function addTodo() {
    const text = todoInput.value.trim();
    if (text === '') {
        alert('Iltimos, vazifa kiriting!');
        return;
    }

    todos.push({ text, completed: false });
    todoInput.value = '';
    renderTodos();
}

function toggleTodo(index) {
    todos[index].completed = !todos[index].completed;
    renderTodos();
}

function editTodo(index, li, textSpan) {
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'todo-input-edit';
    input.value = todos[index].text;

    const leftDiv = li.querySelector('.todo-left');
    leftDiv.innerHTML = '';
    leftDiv.appendChild(input);

    const actionsDiv = li.querySelector('.todo-actions');
    actionsDiv.innerHTML = '';

    const saveBtn = document.createElement('button');
    saveBtn.className = 'todo-btn save-btn';
    saveBtn.textContent = 'Saqlash';
    saveBtn.addEventListener('click', () => {
        const newText = input.value.trim();
        if (newText !== '') {
            todos[index].text = newText;
            renderTodos();
        }
    });

    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'todo-btn cancel-btn';
    cancelBtn.textContent = 'Bekor qilish';
    cancelBtn.addEventListener('click', () => renderTodos());

    actionsDiv.appendChild(saveBtn);
    actionsDiv.appendChild(cancelBtn);
}

function deleteTodo(index) {
    if (confirm("Rostdan ham o'chirmoqchimisiz?")) {
        todos.splice(index, 1);
        renderTodos();
    }
}

addTodoBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});
todoFilter.addEventListener('change', renderTodos);

// Pomodoro Timer
const focusTimeInput = document.getElementById('focusTime');
const breakTimeInput = document.getElementById('breakTime');
const timerDisplay = document.getElementById('timerDisplay');
const timerStatus = document.getElementById('timerStatus');
const startTimerBtn = document.getElementById('startTimer');
const pauseTimerBtn = document.getElementById('pauseTimer');
const resetTimerBtn = document.getElementById('resetTimer');

let timerInterval = null;
let timeLeft = 0;
let isRunning = false;
let isFocusTime = true;

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function startTimer() {
    if (isRunning) return;

    const focusMinutes = parseInt(focusTimeInput.value);
    const breakMinutes = parseInt(breakTimeInput.value);

    if (focusMinutes < 15 || focusMinutes > 60) {
        alert('Fokus vaqti 15-60 daqiqa orasida bo\'lishi kerak!');
        return;
    }

    if (breakMinutes < 5 || breakMinutes > 30) {
        alert('Tanaffus vaqti 5-30 daqiqa orasida bo\'lishi kerak!');
        return;
    }

    if (timeLeft === 0) {
        timeLeft = isFocusTime ? focusMinutes * 60 : breakMinutes * 60;
    }

    isRunning = true;
    timerStatus.textContent = isFocusTime ? 'Fokus vaqti' : 'Tanaffus vaqti';

    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = formatTime(timeLeft);

        if (timeLeft === 0) {
            clearInterval(timerInterval);
            isRunning = false;

            // Show notification
            if ('Notification' in window && Notification.permission === 'granted') {
                new Notification('EduBalance Pomodoro', {
                    body: isFocusTime ? 'Fokus vaqti tugadi! Tanaffus qiling.' : 'Tanaffus tugadi! Yana ishlashga qaytamiz.',
                    icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="%23016B61"/></svg>'
                });
            } else {
                alert(isFocusTime ? 'Fokus vaqti tugadi! Tanaffus qiling.' : 'Tanaffus tugadi! Yana ishlashga qaytamiz.');
            }

            // Switch between focus and break
            isFocusTime = !isFocusTime;
            timeLeft = isFocusTime ? focusMinutes * 60 : breakMinutes * 60;
            timerDisplay.textContent = formatTime(timeLeft);
            timerStatus.textContent = 'Tayyor';
        }
    }, 1000);
}

function pauseTimer() {
    if (!isRunning) return;

    clearInterval(timerInterval);
    isRunning = false;
    timerStatus.textContent = 'Pauza';
}

function resetTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    isFocusTime = true;
    const focusMinutes = parseInt(focusTimeInput.value);
    timeLeft = focusMinutes * 60;
    timerDisplay.textContent = formatTime(timeLeft);
    timerStatus.textContent = 'Tayyor';
}

startTimerBtn.addEventListener('click', startTimer);
pauseTimerBtn.addEventListener('click', pauseTimer);
resetTimerBtn.addEventListener('click', resetTimer);

// Request notification permission
if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
}

// Initialize timer display
resetTimer();

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
        if (!sidebar.contains(e.target) && !mobileMenuToggle.contains(e.target)) {
            sidebar.classList.remove('active');
        }
    }
});