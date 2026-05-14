const API_URL = '/api';
const result = document.getElementById('result');
const tasksContainer = document.getElementById('tasks');
const taskForm = document.getElementById('taskForm');

async function loadTasks() {
  try {
    const response = await fetch(`${API_URL}/tareas`);
    const tasks = await response.json();

    tasksContainer.innerHTML = tasks.length
      ? tasks.map((task) => `
        <article class="task">
          <div>
            <h3>${task.titulo}</h3>
            <p>${task.descripcion || ''}</p>
            <small>${task.estado}</small>
          </div>
        </article>
      `).join('')
      : '<p>No hay tareas registradas.</p>';

    result.textContent = JSON.stringify(tasks, null, 2);
  } catch (error) {
    tasksContainer.innerHTML = '<p>Error al cargar tareas.</p>';
    result.textContent = `Error: ${error.message}`;
  }
}

document.getElementById('checkBtn').addEventListener('click', loadTasks);

taskForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  const titulo = document.getElementById('titulo').value.trim();
  const descripcion = document.getElementById('descripcion').value.trim();

  try {
    const response = await fetch(`${API_URL}/tareas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ titulo, descripcion }),
    });

    if (!response.ok) {
      throw new Error('No se pudo crear la tarea');
    }

    taskForm.reset();
    await loadTasks();
  } catch (error) {
    result.textContent = `Error: ${error.message}`;
  }
});

loadTasks();
