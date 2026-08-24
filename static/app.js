const quizId = 'some-quiz-id'; // Replace with actual quiz ID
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