const d = document;

/* ========= SESIÓN ========= */
const usuario = JSON.parse(localStorage.getItem("user"));

if (!usuario || usuario.role !== "admin") {
  window.location.href = "home.html";
}

/* ========= UI ========= */
d.getElementById("userName").textContent = usuario.name;

d.getElementById("logout").addEventListener("click", () => {
  localStorage.removeItem("user");
  window.location.href = "index.html";
});

/* ========= API ========= */
const API = "http://localhost:3001/tasks";
const taskContainer = d.getElementById("taskContainer");
const form = d.getElementById("taskForm");

/* ========= GET ========= */
async function getAllTasks() {
  const res = await fetch(API);
  const tasks = await res.json();

  // ✅ ADMIN VE TODAS
  renderTasks(tasks);
}

getAllTasks();

/* ========= RENDER ========= */
function renderTasks(tasks) {
  taskContainer.innerHTML = "";

  tasks.forEach(task => {
    taskContainer.innerHTML += `
      <div class="card mb-2">
        <div class="card-body">
          <h5>${task.title}</h5>
          <p>${task.description || ""}</p>

          <span class="badge bg-primary">User ID: ${task.userId}</span>
          <span class="badge bg-info">${task.status}</span>
          <span class="badge bg-warning">${task.priority}</span>
          <span class="badge bg-secondary">${task.createdBy}</span>

          <div class="mt-2">
            <button class="btn btn-sm btn-danger" onclick="deleteTask(${task.id})">
              Eliminar
            </button>
          </div>
        </div>
      </div>
    `;
  });
}

/* ========= CREATE ========= */
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const task = {
    title: title.value,
    category: category.value,
    status: status.value,
    description: description.value,
    priority: priority.value,
    date: date.value,
    userId: usuario.id,
    createdBy: "admin" // ✅ CAMBIO CLAVE
  };

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(task)
  });

  form.reset();
  getAllTasks();
});

/* ========= DELETE ========= */
async function deleteTask(id) {
  await fetch(API + "/" + id, { method: "DELETE" });
  getAllTasks();
}
