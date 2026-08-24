import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './TaskList.css'; // Assuming you will create a CSS file for styling

const TaskList = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [assigneeFilter, setAssigneeFilter] = useState('');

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

    const handleFilterChange = (e) => {
        setAssigneeFilter(e.target.value);
    };

    const filteredTasks = tasks.filter(task => 
        task.assignee.toLowerCase().includes(assigneeFilter.toLowerCase())
    );

    if (loading) return <div>Loading...</div>;
    if (error) return <div>{error}</div>;

    return (
        <div className="task-list">
            <input 
                type="text" 
                placeholder="Filter by assignee" 
                value={assigneeFilter} 
                onChange={handleFilterChange} 
            />
            <ul>
                {filteredTasks.map(task => (
                    <li key={task.task_id}>
                        <h3>{task.title}</h3>
                        <p>{task.description}</p>
                        <p>Assignee: {task.assignee}</p>
                        <p>Due Date: {task.due_date}</p>
                        <p>Status: {task.status}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default TaskList;