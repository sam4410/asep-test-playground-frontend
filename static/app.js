document.addEventListener("DOMContentLoaded", function() {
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