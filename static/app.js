const checkoutItemsContainer = document.getElementById('checkout-items');
const checkoutTotalContainer = document.getElementById('checkout-total');
const confirmCheckoutButton = document.getElementById('confirm-checkout-button');

let cart = {}; // This should be populated from the shopping cart

function updateCheckoutDisplay() {
    checkoutItemsContainer.innerHTML = '';
    let total = 0;
    for (const [productId, quantity] of Object.entries(cart)) {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'checkout-item';
        itemDiv.innerHTML = `
            Product ID: ${productId} - Quantity: ${quantity}
        `;
        checkoutItemsContainer.appendChild(itemDiv);
        total += quantity * 10; // Assuming a fixed price of $10 for simplicity
    }
    checkoutTotalContainer.innerText = `Total: $${total.toFixed(2)}`;
}

confirmCheckoutButton.addEventListener('click', () => {
    const checkoutData = {};
    for (const [productId, quantity] of Object.entries(cart)) {
        checkoutData[productId] = quantity;
    }
    
    fetch('/api/v1/checkout', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(checkoutData)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.message);
    })
    .catch(error => {
        console.error('Error during checkout:', error);
    });
});

updateCheckoutDisplay();const productListContainer = document.getElementById('product-list');
const searchInput = document.getElementById('search-input');

function fetchProducts() {
    fetch('/api/v1/products')
        .then(response => response.json())
        .then(products => {
            displayProducts(products);
        })
        .catch(error => {
            console.error('Error fetching products:', error);
        });
}

function displayProducts(products) {
    productListContainer.innerHTML = '';
    products.forEach(product => {
        const productDiv = document.createElement('div');
        productDiv.className = 'product-item';
        productDiv.innerHTML = `
            <div>
                <strong>${product.name}</strong><br>
                ${product.description}<br>
                Price: $${product.price.toFixed(2)}<br>
                Stock: ${product.stock_quantity}
            </div>
            <button onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        productListContainer.appendChild(productDiv);
    });
}

function addToCart(productId) {
    // Logic to add the product to the shopping cart
    alert(`Product ${productId} added to cart!`);
}

searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    const productItems = document.querySelectorAll('.product-item');
    productItems.forEach(item => {
        const productName = item.querySelector('strong').innerText.toLowerCase();
        if (productName.includes(query)) {
            item.style.display = '';
        } else {
            item.style.display = 'none';
        }
    });
});

document.addEventListener('DOMContentLoaded', fetchProducts);import React, { useState } from 'react';
import axios from 'axios';

const CreateQuiz = () => {
    const [title, setTitle] = useState('');
    const [questions, setQuestions] = useState([{ text: '', correct_answer: { text: '' } }]);

    const handleQuestionChange = (index, event) => {
        const newQuestions = [...questions];
        newQuestions[index].text = event.target.value;
        setQuestions(newQuestions);
    };

    const handleAnswerChange = (index, event) => {
        const newQuestions = [...questions];
        newQuestions[index].correct_answer.text = event.target.value;
        setQuestions(newQuestions);
    };

    const addQuestion = () => {
        setQuestions([...questions, { text: '', correct_answer: { text: '' } }]);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        try {
            const response = await axios.post('/api/v1/quizzes', {
                title,
                questions
            });
            console.log('Quiz created:', response.data);
        } catch (error) {
            console.error('Error creating quiz:', error);
        }
    };

    return (
        <div style={{ background: '#F8F8FC', padding: '20px', borderRadius: '8px', border: '1px solid #E4E2F5' }}>
            <h2 style={{ fontFamily: 'Poppins', color: '#4F46E5' }}>Create a New Quiz</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label style={{ fontFamily: 'Inter', color: '#171332' }}>Quiz Title:</label>
                    <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
                </div>
                {questions.map((question, index) => (
                    <div key={index}>
                        <label style={{ fontFamily: 'Inter', color: '#171332' }}>Question {index + 1}:</label>
                        <input type="text" value={question.text} onChange={(e) => handleQuestionChange(index, e)} required />
                        <label style={{ fontFamily: 'Inter', color: '#171332' }}>Correct Answer:</label>
                        <input type="text" value={question.correct_answer.text} onChange={(e) => handleAnswerChange(index, e)} required />
                    </div>
                ))}
                <button type="button" onClick={addQuestion} style={{ background: '#10B981', color: '#FFFFFF' }}>Add Question</button>
                <button type="submit" style={{ background: '#4F46E5', color: '#FFFFFF' }}>Create Quiz</button>
            </form>
        </div>
    );
};

export default CreateQuiz;
  
// Render the CreateQuiz component
import ReactDOM from 'react-dom';
ReactDOM.render(<CreateQuiz />, document.getElementById('quiz-container'));