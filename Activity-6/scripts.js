// scripts.js

let tasks = [];
let taskIdCounter = 0;
let currentFilter = "all";

// Add Task
function addTask(taskText, priority = "medium") {
  const newTask = {
    id: taskIdCounter++,
    text: taskText,
    completed: false,
    priority: priority,
    createdAt: new Date().toLocaleString()
  };
  tasks.push(newTask);
  renderTasks();
}

// Delete Task
function deleteTask(id) {
  if (confirm("Are you sure you want to delete this task?")) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
  }
}

// Toggle Completion
function toggleTaskStatus(id) {
  const task = tasks.find(t => t.id === id);
  if (task) task.completed = !task.completed;
  renderTasks();
}

// Filter Tasks
function filterTasks(type) {
  currentFilter = type;
  renderTasks();
}

// Render All Tasks
function renderTasks() {
  const list = document.getElementById("todo-list");
  list.innerHTML = "";

  const filtered = tasks.filter(task => {
    if (currentFilter === "completed") return task.completed;
    if (currentFilter === "pending") return !task.completed;
    return true;
  });

  if (filtered.length === 0) {
    document.getElementById("emptyState").classList.remove("hidden");
  } else {
    document.getElementById("emptyState").classList.add("hidden");
  }

  filtered.forEach(task => {
    const li = document.createElement("li");
    li.classList.add("task-item");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <div class="task-priority priority-${task.priority}"></div>
      <span>${task.text}</span>
      <div class="task-actions">
        <button class="toggle-btn">✓</button>
        <button class="delete-btn">🗑</button>
      </div>
    `;

    li.querySelector(".toggle-btn").addEventListener("click", () => toggleTaskStatus(task.id));
    li.querySelector(".delete-btn").addEventListener("click", () => deleteTask(task.id));

    list.appendChild(li);
  });
}

// Event Listeners
document.getElementById("addTaskBtn").addEventListener("click", () => {
  const taskInput = document.getElementById("taskInput");
  const priority = document.getElementById("prioritySelect").value;

  if (taskInput.value.trim() === "") return alert("Please enter a task!");

  addTask(taskInput.value.trim(), priority);
  taskInput.value = "";
});

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    filterTasks(btn.dataset.filter);
  });
});
