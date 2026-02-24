const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const archivedList = document.getElementById("archivedList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function generateId() {
  return Date.now().toString();
}

function addTask(text) {
  if (!text.trim()) return;

  const newTask = {
    id: generateId(),
    text,
    completed: false,
    archived: false
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();
}

function toggleComplete(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );
  saveTasks();
  renderTasks();
}

function archiveTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, archived: true } : task
  );
  saveTasks();
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

function createTaskElement(task) {
  const li = document.createElement("li");

  const randomRotation = Math.floor(Math.random() * 10 - 5); // -5deg to +5deg
  li.style.transform = `rotate(${randomRotation}deg)`;

  const span = document.createElement("span");
  span.textContent = task.text;
  span.classList.add("task-text");
  if (task.completed) {
  span.classList.add("completed");
  li.classList.add("completed-note");
}
  const actions = document.createElement("div");
  actions.classList.add("task-actions");

  if (!task.archived) {
    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.classList.add("action-btn", "complete-btn");
    completeBtn.onclick = () => toggleComplete(task.id);

    const archiveBtn = document.createElement("button");
    archiveBtn.textContent = "Archive";
    archiveBtn.classList.add("action-btn", "archive-btn");
    archiveBtn.onclick = () => archiveTask(task.id);

    actions.appendChild(completeBtn);
    actions.appendChild(archiveBtn);
  }

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("action-btn", "delete-btn");
  deleteBtn.onclick = () => deleteTask(task.id);

  actions.appendChild(deleteBtn);

  li.appendChild(span);
  li.appendChild(actions);

  return li;
}

function renderTasks() {
  taskList.innerHTML = "";
  archivedList.innerHTML = "";

  tasks.forEach(task => {
    const taskElement = createTaskElement(task);
    if (task.archived) {
      archivedList.appendChild(taskElement);
    } else {
      taskList.appendChild(taskElement);
    }
  });
}

addTaskBtn.addEventListener("click", () => {
  addTask(taskInput.value);
  taskInput.value = "";
});

taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask(taskInput.value);
    taskInput.value = "";
  }
});

renderTasks();