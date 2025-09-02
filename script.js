let currentColumn = null;
let tasks = [];

// Open Task Form
function openTaskForm(column) {
  currentColumn = column;
  document.getElementById("taskModal").classList.remove("hidden");
}

// Close Task Form
function closeTaskForm() {
  document.getElementById("taskModal").classList.add("hidden");
  document.getElementById("taskTitle").value = "";
  currentColumn = null;
}

// Add Task
function addTask() {
  const titleInput = document.getElementById("taskTitle");
  const title = titleInput.value.trim();

  if (!title || !currentColumn) return;

  const task = {
    id: Date.now(),
    title,
    column: currentColumn,
  };

  tasks.push(task);
  titleInput.value = "";
  closeTaskForm();
  renderTasks();
}

// Render Tasks with Search + Filter
function renderTasks() {
  // Clear existing
  ["todo", "inprogress", "done"].forEach((col) => {
    document.getElementById(`${col}-tasks`).innerHTML = "";
  });

  const searchQuery = document
    .getElementById("searchBar")
    .value.toLowerCase();
  const filterValue = document.getElementById("filterSelect").value;

  tasks.forEach((task) => {
    // Apply search filter
    if (!task.title.toLowerCase().includes(searchQuery)) return;

    // Apply column filter
    if (filterValue !== "all" && filterValue !== task.column) return;

    const taskDiv = document.createElement("div");
    taskDiv.className =
      "p-3 bg-gray-100 dark:bg-gray-700 rounded-lg shadow text-sm flex justify-between items-center";

    taskDiv.innerHTML = `
      <span>${task.title}</span>
      <button onclick="deleteTask(${task.id})" class="text-red-500 hover:text-red-700 font-medium">✕</button>
    `;

    document.getElementById(`${task.column}-tasks`).appendChild(taskDiv);
  });
}

// Delete Task
function deleteTask(id) {
  tasks = tasks.filter((task) => task.id !== id);
  renderTasks();
}

// Search + Filter Trigger
function filterTasks() {
  renderTasks();
}

// Dark Mode Toggle
document
  .getElementById("darkModeToggle")
  .addEventListener("click", function () {
    document.body.classList.toggle("dark");
    this.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
  });

// Initial Render
renderTasks();
