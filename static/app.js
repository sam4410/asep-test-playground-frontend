import React, { useState, useEffect } from 'react';
import axios from 'axios';

const HabitLogger = () => {
    const [habits, setHabits] = useState([]);
    const [habitName, setHabitName] = useState('');
    const [userId, setUserId] = useState(1); // Replace with actual user ID

    useEffect(() => {
        fetchHabits();
    }, []);

    const fetchHabits = async () => {
        const response = await axios.get(`/habits?user_id=${userId}`);
        setHabits(response.data);
    };

    const handleLogHabit = async () => {
        const newHabit = { habit_name: habitName, user_id: userId };
        await axios.post('/habits/log', newHabit);
        fetchHabits();
        resetForm();
    };

    const resetForm = () => {
        setHabitName('');
    };

    return (
        <div style={{ background: '#F6FBF8', padding: '20px', borderRadius: '8px', border: '1px solid #DCEEE5' }}>
            <h2 style={{ fontFamily: 'Poppins', color: '#10B981' }}>Log Habit</h2>
            <form onSubmit={(e) => { e.preventDefault(); handleLogHabit(); }}>
                <input 
                    type="text" 
                    value={habitName} 
                    onChange={(e) => setHabitName(e.target.value)} 
                    placeholder="Habit Name" 
                    required 
                    style={{ marginBottom: '10px', padding: '10px', borderRadius: '5px', border: '1px solid #DCEEE5' }} 
                />
                <button 
                    type="submit" 
                    style={{ background: '#10B981', color: 'white', border: 'none', padding: '10px', borderRadius: '5px' }}>
                    Log Habit
                </button>
            </form>
            <ul>
                {habits.map(habit => (
                    <li key={habit.id} style={{ color: '#0F2A20' }}>
                        {habit.name} - Streak: {habit.streak_count}
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default HabitLogger;

// Render the HabitLogger component
import ReactDOM from 'react-dom';
ReactDOM.render(<HabitLogger />, document.getElementById('root'));import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TransactionManager = () => {
    const [transactions, setTransactions] = useState([]);
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const [date, setDate] = useState('');
    const [editingTransaction, setEditingTransaction] = useState(null);

    useEffect(() => {
        fetchTransactions();
    }, []);

    const fetchTransactions = async () => {
        const response = await axios.get('/expenses');
        setTransactions(response.data);
    };

    const handleAddTransaction = async () => {
        const newTransaction = { amount: parseInt(amount), category, date, user_id: 1 }; // Replace user_id with actual user ID
        await axios.post('/expenses', newTransaction);
        fetchTransactions();
        resetForm();
    };

    const handleEditTransaction = async () => {
        const updatedTransaction = { amount: parseInt(amount), category, date };
        await axios.put(`/expenses/${editingTransaction.id}`, updatedTransaction);
        fetchTransactions();
        resetForm();
    };

    const handleDeleteTransaction = async (id) => {
        await axios.delete(`/expenses/${id}`);
        fetchTransactions();
    };

    const resetForm = () => {
        setAmount('');
        setCategory('');
        setDate('');
        setEditingTransaction(null);
    };

    return (
        <div style={{ background: '#F7F9FC', padding: '20px' }}>
            <h2 style={{ color: '#1D4ED8' }}>Transaction Manager</h2>
            <form onSubmit={(e) => { e.preventDefault(); editingTransaction ? handleEditTransaction() : handleAddTransaction(); }}>
                <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Amount (cents)" required />
                <input type="text" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" required />
                <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                <button type="submit">{editingTransaction ? 'Update' : 'Add'} Transaction</button>
            </form>
            <ul>
                {transactions.map(transaction => (
                    <li key={transaction.id}>
                        {transaction.amount} - {transaction.category} - {transaction.date}
                        <button onClick={() => { setEditingTransaction(transaction); setAmount(transaction.amount); setCategory(transaction.category); setDate(transaction.date); }}>Edit</button>
                        <button onClick={() => handleDeleteTransaction(transaction.id)}>Delete</button>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TransactionManager;
  
// Render the TransactionManager component
import ReactDOM from 'react-dom';
ReactDOM.render(<TransactionManager />, document.getElementById('root'));document.addEventListener("DOMContentLoaded", function() {
    const expenseForm = document.getElementById("expense-form");
    const amountInput = document.getElementById("amount");
    const categoryInput = document.getElementById("category");
    const dateInput = document.getElementById("date");
    const userIdInput = document.getElementById("user_id");
    
    expenseForm.addEventListener("submit", function(event) {
        event.preventDefault();
        
        const expenseData = {
            amount: parseFloat(amountInput.value),
            category: categoryInput.value,
            date: dateInput.value,
            user_id: parseInt(userIdInput.value)
        };
        
        fetch("/expenses", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(expenseData)
        })
        .then(response => {
            if (!response.ok) {
                throw new Error("Network response was not ok");
            }
            return response.json();
        })
        .then(data => {
            console.log("Expense logged:", data);
            // Optionally, reset the form or update the UI
            expenseForm.reset();
        })
        .catch(error => {
            console.error("There was a problem with the fetch operation:", error);
        });
    });
});

// HTML structure for the expense logging form
document.body.innerHTML += `
<div style="background: #F7F9FC; padding: 20px; border-radius: 8px; border: 1px solid #E1E7F0;">
    <h2 style="font-family: 'IBM Plex Sans', sans-serif; color: #0F172A;">Log Expense</h2>
    <form id="expense-form">
        <input type="number" id="amount" placeholder="Amount" required style="margin-bottom: 10px;"/>
        <input type="text" id="category" placeholder="Category" required style="margin-bottom: 10px;"/>
        <input type="date" id="date" required style="margin-bottom: 10px;"/>
        <input type="number" id="user_id" placeholder="User ID" required style="margin-bottom: 10px;"/>
        <button type="submit" style="background: #1D4ED8; color: white; border: none; padding: 10px; border-radius: 5px;">Submit</button>
    </form>
</div>
`;