import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Dashboard = () => {
    const [totalSpent, setTotalSpent] = useState(0);
    const [categoryBreakdown, setCategoryBreakdown] = useState({});
    const userId = 1; // Replace with actual user ID from authentication context

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const response = await axios.get(`/dashboard?user_id=${userId}`);
            setTotalSpent(response.data.total_spent);
            setCategoryBreakdown(response.data.category_breakdown);
        } catch (error) {
            console.error("Error fetching dashboard data:", error);
        }
    };

    return (
        <div style={{ background: '#F7F9FC', padding: '20px' }}>
            <h2 style={{ color: '#1D4ED8' }}>Dashboard</h2>
            <div style={{ marginBottom: '20px' }}>
                <h3 style={{ color: '#0F172A' }}>Total Spent This Month: {totalSpent} cents</h3>
            </div>
            <div>
                <h4 style={{ color: '#0F172A' }}>Category Breakdown:</h4>
                <ul>
                    {Object.entries(categoryBreakdown).map(([category, amount]) => (
                        <li key={category} style={{ color: '#5B6B82' }}>
                            {category}: {amount} cents
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Dashboard;

// Render the Dashboard component
import ReactDOM from 'react-dom';
ReactDOM.render(<Dashboard />, document.getElementById('root'));document.addEventListener("DOMContentLoaded", function() {
    const dashboardContainer = document.getElementById("dashboard-container");
    
    function fetchExpenses() {
        fetch("/expenses")
        .then(response => response.json())
        .then(expenses => {
            visualizeExpenses(expenses);
        })
        .catch(error => {
            console.error("Error fetching expenses:", error);
        });
    }

    function visualizeExpenses(expenses) {
        const categories = {};
        
        expenses.forEach(expense => {
            if (!categories[expense.category]) {
                categories[expense.category] = 0;
            }
            categories[expense.category] += expense.amount;
        });

        renderChart(categories);
    }

    function renderChart(categories) {
        const chartContainer = document.createElement("div");
        chartContainer.style.width = "100%";
        chartContainer.style.height = "400px";
        
        const chart = document.createElement("canvas");
        chartContainer.appendChild(chart);
        dashboardContainer.appendChild(chartContainer);

        const ctx = chart.getContext("2d");
        const labels = Object.keys(categories);
        const data = Object.values(categories);

        new Chart(ctx, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Expenses by Category',
                    data: data,
                    backgroundColor: '#1D4ED8',
                }]
            },
            options: {
                scales: {
                    y: {
                        beginAtZero: true
                    }
                }
            }
        });
    }

    fetchExpenses();
    
    // HTML structure for the dashboard
    document.body.innerHTML += `
    <div id="dashboard-container" style="background: #F7F9FC; padding: 20px; border-radius: 8px; border: 1px solid #E1E7F0;">
        <h2 style="font-family: 'IBM Plex Sans', sans-serif; color: #0F172A;">Expense Dashboard</h2>
    </div>
    `;
});