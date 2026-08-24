const quizId = 'some-quiz-id'; // Replace with actual quiz ID
let answers = {};

// Load saved answers from local storage
window.onload = function() {
    const savedAnswers = localStorage.getItem(`quiz-${quizId}-answers`);
    if (savedAnswers) {
        answers = JSON.parse(savedAnswers);
        Object.keys(answers).forEach(index => {
            const input = document.querySelector(`input[type="text"][data-index="${index}"]`);
            if (input) {
                input.value = answers[index];
            }
        });
    }
};

async function fetchQuiz() {
    const response = await fetch(`/quizzes/${quizId}`);
    if (!response.ok) {
        throw new Error('Failed to fetch quiz');
    }
    const quiz = await response.json();
    displayQuiz(quiz);
}

function displayQuiz(quiz) {
    const quizContainer = document.getElementById('quizContainer');
    quizContainer.innerHTML = `<h2>${quiz.title}</h2>`;
    quiz.questions.forEach((question, index) => {
        const questionElement = document.createElement('div');
        questionElement.className = 'form-group';
        questionElement.innerHTML = `
            <label>${question.question_text}</label>
            <input type="text" data-index="${index}" onchange="saveAnswer(${index}, this.value)" />
        `;
        quizContainer.appendChild(questionElement);
    });
}

function saveAnswer(index, value) {
    answers[index] = value;
    localStorage.setItem(`quiz-${quizId}-answers`, JSON.stringify(answers));
}

document.getElementById('submitQuiz').addEventListener('click', async function() {
    const submissionData = {
        quiz_id: quizId,
        student_id: 'some-student-id', // Replace with actual student ID
        answers: Object.values(answers)
    };
    
    try {
        const response = await fetch('/quizzes/submit/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(submissionData)
        });
        
        if (!response.ok) {
            throw new Error('Failed to submit quiz');
        }
        
        const result = await response.json();
        alert('Quiz submitted successfully! Score: ' + result.score);
        localStorage.removeItem(`quiz-${quizId}-answers`); // Clear saved answers on submission
    } catch (error) {
        alert('Error: ' + error.message);
    }
});

fetchQuiz();const quizId = 'some-quiz-id'; // Replace with actual quiz ID
let answers = {};

async function fetchQuiz() {
    const response = await fetch(`/quizzes/${quizId}`);
    if (!response.ok) {
        throw new Error('Failed to fetch quiz');
    }
    const quiz = await response.json();
    displayQuiz(quiz);
}

function displayQuiz(quiz) {
    const quizContainer = document.getElementById('quizContainer');
    quizContainer.innerHTML = `<h2>${quiz.title}</h2>`;
    quiz.questions.forEach((question, index) => {
        const questionElement = document.createElement('div');
        questionElement.className = 'form-group';
        questionElement.innerHTML = `
            <label>${question.question_text}</label>
            <input type="text" onchange="saveAnswer(${index}, this.value)" />
        `;
        quizContainer.appendChild(questionElement);
    });
}

function saveAnswer(index, value) {
    answers[index] = value;
}

document.getElementById('submitQuiz').addEventListener('click', async function() {
    const submissionData = {
        quiz_id: quizId,
        student_id: 'some-student-id', // Replace with actual student ID
        answers: Object.values(answers)
    };
    
    try {
        const response = await fetch('/quizzes/submit/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(submissionData)
        });
        
        if (!response.ok) {
            throw new Error('Failed to submit quiz');
        }
        
        const result = await response.json();
        alert('Quiz submitted successfully! Score: ' + result.score);
    } catch (error) {
        alert('Error: ' + error.message);
    }
});

fetchQuiz();document.getElementById('quizForm').addEventListener('submit', async function(event) {
    event.preventDefault();
    
    const title = document.getElementById('title').value;
    const questions = document.getElementById('questions').value;
    
    try {
        const response = await fetch('/quizzes/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, questions: JSON.parse(questions) }),
            params: { teacher_id: '123e4567-e89b-12d3-a456-426614174000' } // Replace with actual teacher ID
        });
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        
        const data = await response.json();
        alert('Quiz created successfully: ' + data.title);
    } catch (error) {
        alert('Error creating quiz: ' + error.message);
    }
});document.getElementById('quizForm').addEventListener('submit', async function(event) {
    event.preventDefault();
    
    const title = document.getElementById('title').value;
    const questions = document.getElementById('questions').value;
    
    try {
        const response = await fetch('/quizzes/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ title, questions: JSON.parse(questions) }),
            params: { teacher_id: '123e4567-e89b-12d3-a456-426614174000' } // Replace with actual teacher ID
        });
        
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        
        const data = await response.json();
        alert('Quiz created successfully: ' + data.title);
    } catch (error) {
        alert('Error creating quiz: ' + error.message);
    }
});const quizId = 'some-quiz-id'; // Replace with actual quiz ID
let answers = {};

async function fetchQuiz() {
    const response = await fetch(`/quizzes/${quizId}`);
    if (!response.ok) {
        throw new Error('Failed to fetch quiz');
    }
    const quiz = await response.json();
    displayQuiz(quiz);
}

function displayQuiz(quiz) {
    const quizContainer = document.getElementById('quizContainer');
    quizContainer.innerHTML = `<h2>${quiz.title}</h2>`;
    quiz.questions.forEach((question, index) => {
        const questionElement = document.createElement('div');
        questionElement.className = 'form-group';
        questionElement.innerHTML = `
            <label>${question.question_text}</label>
            <input type="text" onchange="saveAnswer(${index}, this.value)" />
        `;
        quizContainer.appendChild(questionElement);
    });
}

function saveAnswer(index, value) {
    answers[index] = value;
}

document.getElementById('submitQuiz').addEventListener('click', async function() {
    const submissionData = {
        quiz_id: quizId,
        student_id: 'some-student-id', // Replace with actual student ID
        answers: Object.values(answers)
    };
    
    try {
        const response = await fetch('/quizzes/submit/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(submissionData)
        });
        
        if (!response.ok) {
            throw new Error('Failed to submit quiz');
        }
        
        const result = await response.json();
        alert('Quiz submitted successfully! Score: ' + result.score);
    } catch (error) {
        alert('Error: ' + error.message);
    }
});

fetchQuiz();