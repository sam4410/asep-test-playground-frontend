document.getElementById('quizForm').addEventListener('submit', async function(event) {
    event.preventDefault();
    
    const title = document.getElementById('title').value;
    const questions = document.getElementById('questions').value;
    
    const quizData = {
        title: title,
        questions: JSON.parse(questions)
    };
    
    try {
        const response = await fetch('/quizzes/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(quizData),
            params: {
                teacher_id: 'some-teacher-id' // Replace with actual teacher ID
            }
        });
        
        if (!response.ok) {
            throw new Error('Failed to create quiz');
        }
        
        const result = await response.json();
        alert('Quiz created successfully: ' + result.title);
    } catch (error) {
        alert('Error: ' + error.message);
    }
});import React, { useState } from 'react';
import axios from 'axios';

const HabitLogger = () => {
    const [habitName, setHabitName] = useState('');
    const [logDate, setLogDate] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('/api/habits/log', {
                user_id: 'user-id-placeholder', // Replace with actual user ID
                habit_name: habitName,
                log_date: logDate
            });
            setMessage(`Habit logged successfully: ${response.data.habit_name}`);
            setHabitName('');
            setLogDate('');
        } catch (error) {
            setMessage('Failed to log habit');
        }
    };

    return (
        <div>
            <h1>Log Your Habit</h1>
            <form onSubmit={handleSubmit}>
                <input type="text" value={habitName} onChange={(e) => setHabitName(e.target.value)} placeholder="Habit Name" required />
                <input type="date" value={logDate} onChange={(e) => setLogDate(e.target.value)} required />
                <button type="submit">Log Habit</button>
            </form>
            {message && <div>{message}</div>}
        </div>
    );
};

export default HabitLogger;import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css'; // Assuming you will create a CSS file for styling

const TransactionManager = () => {
    const [transactions, setTransactions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [newTransaction, setNewTransaction] = useState({ amount: '', category: '', date: '', note: '' });

    useEffect(() => {
        const fetchTransactions = async () => {
            try {
                const response = await axios.get('/api/transactions');
                setTransactions(response.data);
            } catch (err) {
                setError('Failed to fetch transactions');
            } finally {
                setLoading(false);
            }
        };

        fetchTransactions();
    }, []);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setNewTransaction({ ...newTransaction, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('/api/transactions', newTransaction);
            setNewTransaction({ amount: '', category: '', date: '', note: '' });
            // Re-fetch transactions after adding a new one
            const response = await axios.get('/api/transactions');
            setTransactions(response.data);
        } catch (err) {
            setError('Failed to add transaction');
        }
    };

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="transaction-manager">
            <h1>Transaction Manager</h1>
            <form onSubmit={handleSubmit}>
                <input type="number" name="amount" value={newTransaction.amount} onChange={handleInputChange} placeholder="Amount (cents)" required />
                <input type="text" name="category" value={newTransaction.category} onChange={handleInputChange} placeholder="Category" required />
                <input type="date" name="date" value={newTransaction.date} onChange={handleInputChange} required />
                <input type="text" name="note" value={newTransaction.note} onChange={handleInputChange} placeholder="Note" />
                <button type="submit">Add Transaction</button>
            </form>
            <ul>
                {transactions.map(transaction => (
                    <li key={transaction.id}>
                        {transaction.amount} - {transaction.category} - {transaction.date} - {transaction.note}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TransactionManager;
