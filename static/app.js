// This file is reserved for future JavaScript functionalities. Currently, all scripts are in index.html.const apiUrl = '/api/quizzes/';

document.addEventListener('DOMContentLoaded', () => {
    loadQuizResults();
});

async function loadQuizResults() {
    const response = await fetch(apiUrl);
    const quizzes = await response.json();
    const quizResultsContainer = document.getElementById('quizResults');
    quizResultsContainer.innerHTML = '';
    quizzes.forEach(quiz => {
        const quizResult = document.createElement('div');
        quizResult.className = 'quiz-result';
        quizResult.innerHTML = `
            <h3>${quiz.title}</h3>
            <p>Status: ${quiz.status}</p>
            <p>Score: ${quiz.score || 'N/A'}</p>
        `;
        quizResultsContainer.appendChild(quizResult);
    });
}const apiUrl = '/api/tasks/';

document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    document.getElementById('taskForm').addEventListener('submit', createTask);
});

async function loadTasks() {
    const response = await fetch(apiUrl);
    const tasks = await response.json();
    const taskList = document.getElementById('taskList');
    taskList.innerHTML = '';
    tasks.forEach(task => {
        const taskItem = document.createElement('div');
        taskItem.className = 'task-item';
        taskItem.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description || 'No description'}</p>
            <p>Status: ${task.status}</p>
            <button onclick="deleteTask('${task.id}')">Delete</button>
            <button onclick="showUpdateForm('${task.id}')">Update</button>
        `;
        taskList.appendChild(taskItem);
    });
}

async function createTask(event) {
    event.preventDefault();
    const title = document.getElementById('taskTitle').value;
    const description = document.getElementById('taskDescription').value;
    const assigneeId = document.getElementById('taskAssignee').value;

    const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, description, assignee_id: assigneeId }),
    });

    if (response.ok) {
        loadTasks();
        document.getElementById('taskForm').reset();
    } else {
        alert('Error creating task');
    }
}

async function deleteTask(taskId) {
    const response = await fetch(`${apiUrl}${taskId}`, {
        method: 'DELETE',
    });

    if (response.ok) {
        loadTasks();
    } else {
        alert('Error deleting task');
    }
}

async function showUpdateForm(taskId) {
    const response = await fetch(`${apiUrl}${taskId}`);
    const task = await response.json();

    document.getElementById('taskTitle').value = task.title;
    document.getElementById('taskDescription').value = task.description || '';
    document.getElementById('taskAssignee').value = task.assignee_id || '';
    document.getElementById('updateTaskId').value = task.id;
}

async function updateTask(event) {
    event.preventDefault();
    const taskId = document.getElementById('updateTaskId').value;
    const title = document.getElementById('taskTitle').value;
    const description = document.getElementById('taskDescription').value;
    const assigneeId = document.getElementById('taskAssignee').value;

    const response = await fetch(`${apiUrl}${taskId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title, description, assignee_id: assigneeId }),
    });

    if (response.ok) {
        loadTasks();
        document.getElementById('taskForm').reset();
    } else {
        alert('Error updating task');
    }
}

// HTML structure for task management
document.body.innerHTML += `
    <div>
        <h1>Task Management</h1>
        <form id="taskForm">
            <input type="text" id="taskTitle" placeholder="Task Title" required />
            <textarea id="taskDescription" placeholder="Task Description"></textarea>
            <input type="text" id="taskAssignee" placeholder="Assignee ID" />
            <button type="submit">Create Task</button>
        </form>
        <div id="taskList"></div>
    </div>
`;
