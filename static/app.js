}

async function loadTasks() {
    const response = await fetch('/api/v1/tasks');
    const tasks = await response.json();
    const tasksContainer = document.getElementById('tasks-container');
    tasksContainer.innerHTML = '';
    tasks.forEach(task => {
        const taskHTML = `
            <div class="task" id="task-${task.id}">
                <h3>${task.title}</h3>
                <p>${task.description}</p>
                <p>Assigned to: ${task.assignee}</p>
                <p>Status: ${task.status}</p>
            </div>
        `;
        tasksContainer.insertAdjacentHTML('beforeend', taskHTML);
    });
}

async function filterTasksByAssignee(assigneeId) {
    const response = await fetch(`/api/v1/tasks?assignee_id=${assigneeId}`);
    const tasks = await response.json();
    const tasksContainer = document.getElementById('tasks-container');
    tasksContainer.innerHTML = '';
    tasks.forEach(task => {
        const taskHTML = `
            <div class="task" id="task-${task.id}">
                <h3>${task.title}</h3>
                <p>${task.description}</p>
                <p>Assigned to: ${task.assignee}</p>
                <p>Status: ${task.status}</p>
            </div>
        `;
        tasksContainer.insertAdjacentHTML('beforeend', taskHTML);
    });
}

document.getElementById('assignee-filter').addEventListener('change', (event) => {
    const assigneeId = event.target.value;
    filterTasksByAssignee(assigneeId);
});

async function createTask(event) {
    event.preventDefault();
    const title = document.getElementById('task-title').value;
    const description = document.getElementById('task-description').value;
    const assigneeId = document.getElementById('task-assignee').value;