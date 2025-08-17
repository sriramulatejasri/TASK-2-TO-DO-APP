function login() {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username && password) {
        alert("Successfully Logged In!");
        document.getElementById('auth').style.display = 'none';
        document.getElementById('home').style.display = 'block';
    } else {
        alert("Please enter both username and password.");
    }
}

let tasks = [];

function addTask() {
    const taskText = document.getElementById('task').value;
    const taskTime = document.getElementById('datetime').value;

    if (taskText && taskTime) {
        const task = {
            id: Date.now(),
            text: taskText,
            datetime: taskTime
        };
        tasks.push(task);
        alert(`Email notification scheduled for task: "${taskText}" at ${taskTime}`);
        renderTasks();
        document.getElementById('task').value = '';
        document.getElementById('datetime').value = '';
    } else {
        alert("Please enter task and date/time.");
    }
}

function renderTasks() {
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = '';

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.innerHTML = `
            <strong>${task.text}</strong><br>
            <small>${new Date(task.datetime).toLocaleString()}</small>
            <div class="task-buttons">
                <button onclick="updateTask(${task.id})">Update</button>
                <button onclick="deleteTask(${task.id})">Delete</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

function updateTask(id) {
    const task = tasks.find(t => t.id === id);
    const newText = prompt("Update Task:", task.text);
    const newTime = prompt("Update Time (YYYY-MM-DDTHH:MM):", task.datetime);

    if (newText && newTime) {
        task.text = newText;
        task.datetime = newTime;
        alert("Task Updated!");
        renderTasks();
    } else {
        alert("Update canceled or invalid input.");
    }
}

function deleteTask(id) {
    if (confirm("Are you sure you want to delete this task?")) {
        tasks = tasks.filter(t => t.id !== id);
        renderTasks();
        alert("Task deleted.");
    }
}

