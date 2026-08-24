import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './BoardView.css'; // Assuming you will create a CSS file for styling

const BoardView = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const response = await axios.get('/api/tasks');
                setTasks(response.data);
            } catch (err) {
                setError('Failed to fetch tasks');
            } finally {
                setLoading(false);
            }
        };

        fetchTasks();
    }, []);

    const groupedTasks = tasks.reduce((acc, task) => {
        if (!acc[task.status]) {
            acc[task.status] = [];
        }
        acc[task.status].push(task);
        return acc;
    }, {});

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="board-view">
            {Object.keys(groupedTasks).map(status => (
                <div key={status} className="column">
                    <h2>{status.charAt(0).toUpperCase() + status.slice(1)}</h2>
                    {groupedTasks[status].map(task => (
                        <div key={task.task_id} className="task-card">
                            <h3>{task.title}</h3>
                            <p>{task.description}</p>
                            <p>Assignee: {task.assignee}</p>
                            <p>Due Date: {task.due_date}</p>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default BoardView;

// Sample CSS (BoardView.css)
/*
.board-view {
    display: flex;
    justify-content: space-between;
    background-color: #F8F9FA;
    padding: 20px;
}

.column {
    flex: 1;
    margin: 0 10px;
    background-color: #FFFFFF;
    border: 1px solid #E5E7EB;
    border-radius: 8px;
    padding: 10px;
}

.task-card {
    background-color: #FFFFFF;
    border: 1px solid #E5E7EB;
    border-radius: 4px;
    margin: 10px 0;
    padding: 10px;
}
*/