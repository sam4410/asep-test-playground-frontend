import React, { useEffect, useState } from 'react';
import axios from 'axios';

const HabitStreakDisplay = () => {
    const [habits, setHabits] = useState([]);
    const userId = 1; // Replace with actual user ID from authentication context

    useEffect(() => {
        fetchHabits();
    }, []);

    const fetchHabits = async () => {
        try {
            const response = await axios.get(`/habits?user_id=${userId}`);
            setHabits(response.data);
        } catch (error) {
            console.error("Error fetching habits:", error);
        }
    };

    return (
        <div style={{ background: '#F6FBF8', padding: '20px', borderRadius: '8px', border: '1px solid #DCEEE5' }}>
            <h2 style={{ fontFamily: 'Poppins', color: '#10B981' }}>Habit Streaks</h2>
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

export default HabitStreakDisplay;

// Render the HabitStreakDisplay component
import ReactDOM from 'react-dom';
ReactDOM.render(<HabitStreakDisplay />, document.getElementById('dashboard-container'));