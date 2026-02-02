const d = document;

const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
  window.location.href = "login.html";
}

const linkAdministrador = d.getElementById("linkDelAdministrador");
if (user.role !== "admin") {
  linkAdministrador.style.display = "none";
}
const linkDash_user =d.getElementById('linkDashUser');
if(user.role === 'admin') {
    linkDash_user.style.display = "none"
}

d.getElementById("userName").textContent = user.name;

d.getElementById("logout").addEventListener("click", () => {
  localStorage.removeItem("user");
  window.location.href = "index.html";
});

const API = "http://localhost:3001/tasks";
let taskEditingId = null;

const taskContainer = document.createElement("div");
document.querySelector(".row").appendChild(taskContainer);

async function getTasks() {
  const response = await fetch(API);
  const data = await response.json();

  const userTasks = data.filter(task => task.userId === user.id);
  renderTasks(userTasks);
}

function renderTasks(data) {
  taskContainer.innerHTML = "";

  data.forEach(task => {
    taskContainer.innerHTML += `
      <div class="card mb-3">
        <div class="card-body">
          <h5>${task.title}</h5>
          <p>${task.description}</p>
          <span class="badge bg-info">${task.status}</span>
          <span class="badge bg-warning">${task.priority}</span>
          <button class="btn btn-sm btn-warning" onclick="editTask('${task.id}')">Editar</button>
          <button class="btn btn-sm btn-danger" onclick="deleteTask('${task.id}')">Eliminar</button>
        </div>
      </div>
    `;
  });
}
getTasks();

const form = document.getElementById("taskForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const taskData = {
    title: title.value,
    category: category.value,
    status: status.value,
    description: description.value,
    priority: priority.value,
    date: date.value,
    userId: user.id,
    createdBy: "user"
  };

  if (taskEditingId) {
    
    await fetch(`${API}/${taskEditingId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(taskData)
    });

    taskEditingId = null;
    form.querySelector("button").textContent = "Crear tarea";
  } else {
    
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(taskData)
    });
  }

  form.reset();
  getTasks();
});

async function deleteTask(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  getTasks();
}

function editTask(id) {
  fetch(`${API}/${id}`)
    .then(res => res.json())
    .then(task => {

      title.value = task.title;
      category.value = task.category;
      status.value = task.status;
      description.value = task.description;
      priority.value = task.priority;
      date.value = task.date;

      taskEditingId = id;

      form.querySelector("button").textContent = "Actualizar tarea";
    });
}