import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Dashboard.css'; // Assuming you will create a CSS file for styling

const Dashboard = () => {
    const [totalSpent, setTotalSpent] = useState(0);
    const [categoryBreakdown, setCategoryBreakdown] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const response = await axios.get('/api/dashboard');
                setTotalSpent(response.data.total_spent);
                setCategoryBreakdown(response.data.category_breakdown);
            } catch (err) {
                setError('Failed to fetch dashboard data');
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="dashboard">
            <h1>Personal Budget Dashboard</h1>
            <div className="total-spent">
                <h2>Total Spent This Month: ${totalSpent / 100}</h2>
            </div>
            <div className="category-breakdown">
                <h2>Category Breakdown</h2>
                <ul>
                    {Object.entries(categoryBreakdown).map(([category, amount]) => (
                        <li key={category}>
                            {category}: ${amount / 100}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Dashboard;

// Sample CSS (Dashboard.css)
    background-color: #F7F9FC;
    padding: 20px;
    border-radius: 8px;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

.total-spent {
    font-size: 1.5em;
    color: #0F172A;
}

.category-breakdown {
    margin-top: 20px;
}

.category-breakdown ul {
    list-style-type: none;
    padding: 0;
}

.category-breakdown li {
    padding: 5px 0;
    color: #5B6B82;
}
