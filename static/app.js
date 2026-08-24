document.getElementById('fetchQuizzes').addEventListener('click', async function() {
    const response = await fetch('/quizzes/');
    if (!response.ok) {
        alert('Failed to fetch quizzes');
        return;
    }
    const quizzes = await response.json();
    const quizListContainer = document.getElementById('quizList');
    quizListContainer.innerHTML = '';
    quizzes.forEach(quiz => {
        const quizItem = document.createElement('div');
        quizItem.className = 'quiz-list';
        quizItem.innerHTML = `
            <h3>${quiz.title}</h3>
            <button onclick="deleteQuiz('${quiz.id}')" class="btn">Delete Quiz</button>
        `;
        quizListContainer.appendChild(quizItem);
    });
});

async function deleteQuiz(quizId) {
    const response = await fetch(`/quizzes/${quizId}`, {
        method: 'DELETE'
    });
    if (response.ok) {
        alert('Quiz deleted successfully');
        location.reload(); // Refresh the page to see changes
    } else {
        alert('Failed to delete quiz');
    }
}// This file is reserved for future JavaScript functionalities. Currently, all scripts are in index.html.