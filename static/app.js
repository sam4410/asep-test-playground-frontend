import React, { useEffect, useState } from 'react';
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
