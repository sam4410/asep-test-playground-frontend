const apiUrl = 'http://localhost:8000'; // Adjust based on your API URL

document.addEventListener('DOMContentLoaded', () => {
    const signupForm = document.getElementById('signup-form');
    const loginForm = document.getElementById('login-form');
    const habitForm = document.getElementById('habit-form');
    const checkinForm = document.getElementById('checkin-form');
    const progressButton = document.getElementById('progress-button');

    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = signupForm.username.value;
        const password = signupForm.password.value;
        await fetch(`${apiUrl}/signup`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
        });
    });

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = loginForm.username.value;
        const password = loginForm.password.value;
        const response = await fetch(`${apiUrl}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
        });
        const data = await response.json();
        localStorage.setItem('token', data.token); // Store token for authenticated requests
    });

    habitForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = habitForm.name.value;
        const target_frequency = habitForm.target_frequency.value;
        const token = localStorage.getItem('token');
        await fetch(`${apiUrl}/habits`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({ name, target_frequency }),
        });
    });

    checkinForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const habitId = checkinForm.habit_id.value;
        const token = localStorage.getItem('token');
        await fetch(`${apiUrl}/habits/checkin/${habitId}`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });
    });

    progressButton.addEventListener('click', async () => {
        const token = localStorage.getItem('token');
        const response = await fetch(`${apiUrl}/habits/progress`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });
        const progress = await response.json();
        console.log(progress); // Display progress in the UI as needed
    });
});

const apiUrl = '/api/v1/quizzes';

document.addEventListener('DOMContentLoaded', () => {
    const quizId = getQuizIdFromUrl();
    const quizForm = document.getElementById('quiz-form');
    quizForm.addEventListener('submit', (event) => takeQuiz(event, quizId));
    loadInProgressQuiz(quizId);
});

function getQuizIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('quiz_id');
}

async function takeQuiz(event, quizId) {
    event.preventDefault();

    const answers = getAnswers();

    const submissionData = {
        answers: answers
    };

    try {
        const response = await fetch(`${apiUrl}/${quizId}/take`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(submissionData)
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const result = await response.json();
        alert(`Your score: ${result.score}`);
        localStorage.removeItem(`quiz-${quizId}`); // Clear saved answers on submission
    } catch (error) {
        console.error('Error submitting quiz:', error);
        alert('Failed to submit quiz. Please try again.');
    }
}

function getAnswers() {
    const answers = [];
    const answerElements = document.querySelectorAll('.answer');

    answerElements.forEach(answerElement => {
        const questionId = answerElement.dataset.questionId;
        const selectedAnswerId = answerElement.querySelector('input[type="radio"]:checked').value;

        const answer = {
            question_id: parseInt(questionId),
            selected_answer_id: parseInt(selectedAnswerId)
        };

        answers.push(answer);
    });

    return answers;
}

function addAnswerOption(questionId) {
    const answersContainer = document.getElementById(`answers-container-${questionId}`);
    const answerIndex = answersContainer.children.length;

    const answerHTML = `
        <div class="answer" data-question-id="${questionId}">
            <input type="radio" name="question-${questionId}" value="${answerIndex + 1}" required />
            <input type="text" placeholder="Answer ${answerIndex + 1}" required />
        </div>
    `;

    answersContainer.insertAdjacentHTML('beforeend', answerHTML);
}

function loadInProgressQuiz(quizId) {
    const savedAnswers = JSON.parse(localStorage.getItem(`quiz-${quizId}`));
    if (savedAnswers) {
        savedAnswers.forEach(answer => {
            const answerElement = document.querySelector(`.answer[data-question-id="${answer.question_id}"]`);
            if (answerElement) {
                const radioButton = answerElement.querySelector(`input[type="radio"][value="${answer.selected_answer_id}"]`);
                if (radioButton) {
                    radioButton.checked = true;
                }
            }
        });
    }
}

document.querySelectorAll('.add-answer').forEach(button => {
    button.addEventListener('click', (event) => {
        const questionId = event.target.dataset.questionId;
        addAnswerOption(questionId);
    });
});const API_BASE_URL = "http://localhost:8000/api/v1/tasks";

async function fetchTasks() {
    const response = await fetch(API_BASE_URL);
    if (!response.ok) {
        throw new Error("Failed to fetch tasks");
    }
    return await response.json();
}

function createTaskElement(task) {
    const taskElement = document.createElement("div");
    taskElement.className = "task";
    taskElement.innerHTML = `
        <h3>${task.title}</h3>
        <p>${task.description}</p>
        <p>Assigned to: ${task.assignee_id}</p>
        <p>Status: ${task.status}</p>
    `;
    return taskElement;
}

function groupTasksByStatus(tasks) {
    return tasks.reduce((groups, task) => {
        if (!groups[task.status]) {
            groups[task.status] = [];
        }
        groups[task.status].push(task);
        return groups;
    }, {});
}

async function renderTaskBoard() {
    try {
        const tasks = await fetchTasks();
        const groupedTasks = groupTasksByStatus(tasks);

        const board = document.getElementById("task-board");
        board.innerHTML = ""; // Clear existing tasks

        for (const status in groupedTasks) {
            const statusColumn = document.createElement("div");
            statusColumn.className = "status-column";
            statusColumn.innerHTML = `<h2>${status}</h2>`;

            groupedTasks[status].forEach(task => {
                const taskElement = createTaskElement(task);
                statusColumn.appendChild(taskElement);
            });

            board.appendChild(statusColumn);
        }
    } catch (error) {
        console.error("Error rendering task board:", error);
    }
}

document.addEventListener("DOMContentLoaded", renderTaskBoard);
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    document.getElementById('task-form').addEventListener('submit', createTask);
});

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

async function createTask(event) {
    event.preventDefault();
    const title = document.getElementById('task-title').value;
    const description = document.getElementById('task-description').value;
    const assigneeId = document.getElementById('task-assignee').value;

    const taskData = {
        title: title,
        description: description,
        assignee_id: parseInt(assigneeId)
    };

    const response = await fetch('/api/v1/tasks', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(taskData)
    });

    if (response.ok) {
        loadTasks();
        document.getElementById('task-form').reset();
    } else {
        alert('Failed to create task. Please try again.');
    }
}

// HTML structure for task form
const taskFormHTML = `
    <form id="task-form">
        <input type="text" id="task-title" placeholder="Task Title" required />
        <textarea id="task-description" placeholder="Task Description" required></textarea>
        <input type="number" id="task-assignee" placeholder="Assignee ID" required />
        <button type="submit">Create Task</button>
    </form>
    <div id="tasks-container"></div>
`;

document.body.insertAdjacentHTML('afterbegin', taskFormHTML);
loadTasks();document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    document.getElementById('task-form').addEventListener('submit', createTask);
});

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

async function createTask(event) {
    event.preventDefault();
    const title = document.getElementById('task-title').value;
    const description = document.getElementById('task-description').value;
    const assigneeId = document.getElementById('task-assignee').value;

    const taskData = {
        title: title,
        description: description,
        assignee_id: parseInt(assigneeId)
    };

    const response = await fetch('/api/v1/tasks', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(taskData)
    });

    if (response.ok) {
        loadTasks();
        document.getElementById('task-form').reset();
    } else {
        alert('Failed to create task. Please try again.');
    }
}

// HTML structure for task form
const taskFormHTML = `
    <form id="task-form">
        <input type="text" id="task-title" placeholder="Task Title" required />
        <textarea id="task-description" placeholder="Task Description" required></textarea>
        <input type="number" id="task-assignee" placeholder="Assignee ID" required />
        <button type="submit">Create Task</button>
    </form>
    <div id="tasks-container"></div>
`;

document.body.insertAdjacentHTML('afterbegin', taskFormHTML);
loadTasks();const apiUrl = '/api/v1/quizzes';

document.addEventListener('DOMContentLoaded', () => {
    const quizId = getQuizIdFromUrl();
    const quizForm = document.getElementById('quiz-form');
    quizForm.addEventListener('submit', (event) => takeQuiz(event, quizId));
});

function getQuizIdFromUrl() {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('quiz_id');
}

async function takeQuiz(event, quizId) {
    event.preventDefault();

    const answers = getAnswers();

    const submissionData = {
        answers: answers
    };

    try {
        const response = await fetch(`${apiUrl}/${quizId}/take`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(submissionData)
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const result = await response.json();
        alert(`Your score: ${result.score}`);
    } catch (error) {
        console.error('Error submitting quiz:', error);
        alert('Failed to submit quiz. Please try again.');
    }
}

function getAnswers() {
    const answers = [];
    const answerElements = document.querySelectorAll('.answer');

    answerElements.forEach(answerElement => {
        const questionId = answerElement.dataset.questionId;
        const selectedAnswerId = answerElement.querySelector('input[type="radio"]:checked').value;

        const answer = {
            question_id: parseInt(questionId),
            selected_answer_id: parseInt(selectedAnswerId)
        };

        answers.push(answer);
    });

    return answers;
}

function addAnswerOption(questionId) {
    const answersContainer = document.getElementById(`answers-container-${questionId}`);
    const answerIndex = answersContainer.children.length;

    const answerHTML = `
        <div class="answer">
            <input type="radio" name="question-${questionId}" value="${answerIndex + 1}" required />
            <input type="text" placeholder="Answer ${answerIndex + 1}" required />
        </div>
    `;

    answersContainer.insertAdjacentHTML('beforeend', answerHTML);
}

document.querySelectorAll('.add-answer').forEach(button => {
    button.addEventListener('click', (event) => {
        const questionId = event.target.dataset.questionId;
        addAnswerOption(questionId);
    });
});