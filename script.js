let tasks = [];

function addTask() {
    const input = document.getElementById("taskInput");
    const taskName = input.value.trim();
    if (taskName === "") return;

    tasks.push({ name: taskName, completed: false });
    input.value = "";
    renderTasks();
}

function renderTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        li.innerHTML = `
            <span>${task.name}</span>
            <div>
                <button onclick="toggleComplete(${index})">${task.completed ? "Undo" : "Complete"}</button>
                <button onclick="renameTask(${index})">Rename</button>
                <button onclick="deleteTask(${index})">Delete</button>
            </div>
        `;

        list.appendChild(li);
    });

    updateStats();
}

function toggleComplete(index) {
    tasks[index].completed = !tasks[index].completed;
    renderTasks();
}

function deleteTask(index) {
    tasks.splice(index, 1);
    renderTasks();
}

function renameTask(index) {
    const newName = prompt("Enter new task name:", tasks[index].name);
    if (newName) {
        tasks[index].name = newName.trim();
        renderTasks();
    }
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const incomplete = total - completed;

    document.getElementById("totalCount").innerText = total;
    document.getElementById("completedCount").innerText = completed;
    document.getElementById("incompleteCount").innerText = incomplete;
}
