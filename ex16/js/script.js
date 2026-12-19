const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const todoFooter = document.getElementById("todo-footer");

const tasks = [
  { id: 1, text: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, text: "Làm bài tập CSS Grid", done: false },
  { id: 3, text: "Quay video OBS nộp bài", done: false },
];

let nextId = tasks.length + 1;

function updateCounter() {
  const remaining = tasks.filter((task) => !task.done).length;
  todoFooter.textContent = `Còn ${remaining} việc chưa hoàn thành`;
}

function toggleTask(taskId) {
  const target = tasks.find((task) => task.id === taskId);
  if (!target) {
    return;
  }
  target.done = !target.done;
  renderTasks();
}

function deleteTask(taskId) {
  const index = tasks.findIndex((task) => task.id === taskId);
  if (index === -1) {
    return;
  }
  tasks.splice(index, 1);
  renderTasks();
}

function createTaskElement(task) {
  const item = document.createElement("li");
  if (task.done) {
    item.classList.add("done");
  }

  const checkbox = document.createElement("span");
  checkbox.className = "o-kiem";
  checkbox.setAttribute("role", "checkbox");
  checkbox.setAttribute("aria-checked", String(task.done));
  checkbox.setAttribute("tabindex", "0");
  checkbox.setAttribute("aria-label", `Đánh dấu hoàn thành: ${task.text}`);

  const title = document.createElement("span");
  title.className = "ten-viec";
  title.textContent = task.text;

  const deleteBtn = document.createElement("button");
  deleteBtn.type = "button";
  deleteBtn.className = "nut-xoa";
  deleteBtn.textContent = "Xoá";
  deleteBtn.setAttribute("aria-label", `Xoá công việc: ${task.text}`);

  item.addEventListener("click", () => {
    toggleTask(task.id);
  });

  checkbox.addEventListener("keydown", (event) => {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      event.stopPropagation();
      toggleTask(task.id);
    }
  });

  deleteBtn.addEventListener("click", (event) => {
    event.stopPropagation();
    deleteTask(task.id);
  });

  item.append(checkbox, title, deleteBtn);
  return item;
}

function renderTasks() {
  todoList.innerHTML = "";
  const fragment = document.createDocumentFragment();

  tasks.forEach((task) => {
    fragment.appendChild(createTaskElement(task));
  });

  todoList.appendChild(fragment);
  updateCounter();
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = todoInput.value.trim();

  if (!text) {
    todoInput.focus();
    return;
  }

  tasks.push({
    id: nextId++,
    text,
    done: false,
  });

  todoInput.value = "";
  todoInput.focus();
  renderTasks();
});

renderTasks();
