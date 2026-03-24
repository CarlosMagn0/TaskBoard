const input = document.getElementById("taskInput");
const category = document.getElementById("category");
const search = document.getElementById("search");

let currentFilter = "all";
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function setFilter(filter) {
  currentFilter = filter;

  document.querySelectorAll(".sidebar button").forEach(btn => {
    btn.classList.remove("active");
  });

  event.target.classList.add("active");
  render();
}

function render() {
  const pendingList = document.getElementById("pendingList");
  const doneList = document.getElementById("doneList");

  pendingList.innerHTML = "";
  doneList.innerHTML = "";

  let doneCount = 0;

  tasks
    .filter(t => t.text.toLowerCase().includes(search.value.toLowerCase()))
    .filter(t => currentFilter === "all" || t.category === currentFilter)
    .forEach((task, index) => {

      if (task.status === "concluida") doneCount++;

      const div = document.createElement("div");
      div.className = "task " + (task.status === "concluida" ? "done" : "");

      div.innerHTML = `
        <div class="actions">
          <button onclick="toggle(${index})">✔</button>
          <button onclick="editTask(${index})">✏️</button>
          <button onclick="removeTask(${index})">🗑</button>
        </div>

        <h3>${task.text}</h3>
        <span class="badge ${task.category.toLowerCase()}">${task.category}</span>
      `;

      if (task.status === "concluida") {
        doneList.appendChild(div);
      } else {
        pendingList.appendChild(div);
      }
    });

  document.getElementById("total").textContent = tasks.length;
  document.getElementById("done").textContent = doneCount;
}

function addTask() {
  const text = input.value.trim();

  if (!text) return;

  tasks.push({
    text: text,
    category: category.value.replace(/^[^\w]+/, ''),
    status: "pendente"
  });

  input.value = "";
  input.focus();

  save();
  render();

  const btn = document.getElementById("addBtn");
  btn.textContent = "✔";
  setTimeout(() => {
    btn.textContent = "➕ Adicionar";
  }, 800);
}

function toggle(index) {
  tasks[index].status =
    tasks[index].status === "pendente" ? "concluida" : "pendente";

  save();
  render();
}

function removeTask(index) {
  tasks.splice(index, 1);
  save();
  render();
}

function editTask(index) {
  const newText = prompt("Editar tarefa:", tasks[index].text);
  if (newText) {
    tasks[index].text = newText;
    save();
    render();
  }
}

/* EVENTOS */
document.getElementById("addBtn").addEventListener("click", addTask);

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

search.addEventListener("input", render);

render();