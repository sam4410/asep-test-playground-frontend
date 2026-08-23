import React, { useState } from 'react';
import axios from 'axios';

const CreateQuiz = () => {
    const [title, setTitle] = useState('');
    const [questions, setQuestions] = useState([{ text: '', correct_answer: { text: '' } }]);

    const handleQuestionChange = (index, event) => {
        const newQuestions = [...questions];
        newQuestions[index].text = event.target.value;
        setQuestions(newQuestions);
    };

    const handleAnswerChange = (index, event) => {
        const newQuestions = [...questions];
        newQuestions[index].correct_answer.text = event.target.value;
        setQuestions(newQuestions);
    };

    const addQuestion = () => {
        setQuestions([...questions, { text: '', correct_answer: { text: '' } }]);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const response = await axios.post('/api/v1/quizzes', {
                title,
                questions
            });
            console.log('Quiz created:', response.data);
        } catch (error) {
            console.error('Error creating quiz:', error);
        }
    };

    return (
        <div style={{ background: '#F8F8FC', padding: '20px', borderRadius: '8px', border: '1px solid #E4E2F5' }}>
            <h2 style={{ fontFamily: 'Poppins', color: '#4F46E5' }}>Create a New Quiz</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label style={{ fontFamily: 'Inter', color: '#171332' }}>Quiz Title:</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>
                {questions.map((question, index) => (
                    <div key={index}>
                        <label style={{ fontFamily: 'Inter', color: '#171332' }}>Question {index + 1}:</label>
                        <input type="text" value={question.text} onChange={(e) => handleQuestionChange(index, e)} required />
                        <label style={{ fontFamily: 'Inter', color: '#171332' }}>Correct Answer:</label>
                        <input type="text" value={question.correct_answer.text} onChange={(e) => handleAnswerChange(index, e)} required />
                    </div>
                ))}
                <button type="button" onClick={addQuestion} style={{ background: '#10B981', color: '#FFFFFF' }}>Add Question</button>
                <button type="submit" style={{ background: '#4F46E5', color: '#FFFFFF' }}>Create Quiz</button>
            </form>
        </div>
    );
};

export default CreateQuiz;
  
// Render the CreateQuiz component
import ReactDOM from 'react-dom';
ReactDOM.render(<CreateQuiz />, document.getElementById('quiz-container'));