const STORAGE_KEY = "cse122_ex16_tasks";

const DEFAULT_TASKS = [
  { id: 1, text: "Đọc chương HTML5 cơ bản", done: true },
  { id: 2, text: "Làm bài tập CSS Grid", done: false },
  { id: 3, text: "Quay video OBS nộp bài", done: false },
];

const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const todoFooter = document.getElementById("todo-footer");

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return DEFAULT_TASKS.map((task) => ({ ...task }));
    }
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return DEFAULT_TASKS.map((task) => ({ ...task }));
    }
    return parsed.filter(
      (task) =>
        task &&
        typeof task.text === "string" &&
        typeof task.done === "boolean"
    );
  } catch {
    return DEFAULT_TASKS.map((task) => ({ ...task }));
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

const tasks = loadTasks();
let nextId =
  tasks.reduce((maxId, task) => Math.max(maxId, Number(task.id) || 0), 0) + 1;

function updateCounter() {
  const remaining = tasks.filter((task) => !task.done).length;
  todoFooter.textContent = `Còn ${remaining} việc chưa hoàn thành`;
}

function createTaskElement(task) {
  const item = document.createElement("li");
  item.dataset.id = String(task.id);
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

  item.append(checkbox, title, deleteBtn);
  return item;
}

function toggleTask(item) {
  const taskId = Number(item.dataset.id);
  const target = tasks.find((task) => task.id === taskId);
  if (!target) {
    return;
  }

  target.done = !target.done;
  item.classList.toggle("done", target.done);

  const checkbox = item.querySelector(".o-kiem");
  if (checkbox) {
    checkbox.setAttribute("aria-checked", String(target.done));
  }

  saveTasks();
  updateCounter();
}

function deleteTask(item) {
  const taskId = Number(item.dataset.id);
  const index = tasks.findIndex((task) => task.id === taskId);
  if (index === -1) {
    return;
  }

  tasks.splice(index, 1);
  item.remove();
  saveTasks();
  updateCounter();
}

function renderInitialTasks() {
  const fragment = document.createDocumentFragment();
  tasks.forEach((task) => {
    fragment.appendChild(createTaskElement(task));
  });
  todoList.appendChild(fragment);
  updateCounter();
}

todoList.addEventListener("click", (event) => {
  const item = event.target.closest("li[data-id]");
  if (!item) {
    return;
  }

  if (event.target.closest(".nut-xoa")) {
    deleteTask(item);
    return;
  }

  toggleTask(item);
});

todoList.addEventListener("keydown", (event) => {
  const checkbox = event.target.closest(".o-kiem");
  if (!checkbox) {
    return;
  }

  if (event.key === " " || event.key === "Enter") {
    event.preventDefault();
    const item = checkbox.closest("li[data-id]");
    if (item) {
      toggleTask(item);
    }
  }
});

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = todoInput.value.trim();

  if (!text) {
    todoInput.focus();
    return;
  }

  const newTask = {
    id: nextId++,
    text,
    done: false,
  };

  tasks.push(newTask);
  todoList.appendChild(createTaskElement(newTask));
  saveTasks();
  updateCounter();

  todoInput.value = "";
  todoInput.focus();
});

renderInitialTasks();
