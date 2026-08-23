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