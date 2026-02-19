let taskId = 0;

// Add Task
function addTask(columnId) {
  let taskText = prompt("Enter Task:");

  if (!taskText) return;

  let task = document.createElement("div");
  task.classList.add("task");
  task.draggable = true;

  task.id = "task-" + taskId++;
  task.ondragstart = drag;

  task.innerHTML = `
    <span>${taskText}</span>
    <button class="delete" onclick="deleteTask(this)">X</button>
  `;

  document.querySelector(`#${columnId} .task-list`).appendChild(task);
}

// Delete Task
function deleteTask(btn) {
  btn.parentElement.remove();
}

// Drag Function
function drag(event) {
  event.dataTransfer.setData("text", event.target.id);
}

// Allow Drop
function allowDrop(event) {
  event.preventDefault();
}

// Drop Task
function drop(event) {
  event.preventDefault();

  let taskId = event.dataTransfer.getData("text");
  let task = document.getElementById(taskId);

  // Drop inside column task-list
  if (event.target.classList.contains("task-list")) {
    event.target.appendChild(task);
  }
  else if (event.target.classList.contains("column")) {
    event.target.querySelector(".task-list").appendChild(task);
  }
}
