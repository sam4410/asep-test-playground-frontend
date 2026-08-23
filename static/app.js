const apiUrl = '/api/v1/quizzes';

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