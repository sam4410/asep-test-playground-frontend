document.addEventListener("DOMContentLoaded", function() {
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