const apiUrl = '/api/v1/quizzes';

document.addEventListener('DOMContentLoaded', () => {
    const quizForm = document.getElementById('quiz-form');
    quizForm.addEventListener('submit', createQuiz);
});

async function createQuiz(event) {
    event.preventDefault();

    const title = document.getElementById('quiz-title').value;
    const questions = getQuestions();

    const quizData = {
        title: title,
        questions: questions
    };

    try {
        const response = await fetch(apiUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(quizData)
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const result = await response.json();
        alert(`Quiz created with ID: ${result.id}`);
    } catch (error) {
        console.error('Error creating quiz:', error);
        alert('Failed to create quiz. Please try again.');
    }
}

function getQuestions() {
    const questions = [];
    const questionElements = document.querySelectorAll('.question');

    questionElements.forEach(questionElement => {
        const questionText = questionElement.querySelector('.question-text').value;
        const correctAnswerText = questionElement.querySelector('.correct-answer').value;

        const question = {
            text: questionText,
            correct_answer: { text: correctAnswerText }
        };

        questions.push(question);
    });

    return questions;
}

function addQuestion() {
    const questionsContainer = document.getElementById('questions-container');
    const questionIndex = questionsContainer.children.length;

    const questionHTML = `
        <div class="question">
            <input type="text" class="question-text" placeholder="Question ${questionIndex + 1}" required />
            <input type="text" class="correct-answer" placeholder="Correct Answer" required />
        </div>
    `;

    questionsContainer.insertAdjacentHTML('beforeend', questionHTML);
}

document.getElementById('add-question').addEventListener('click', addQuestion);import axios from 'axios';

const productList = document.getElementById('product-list');

const fetchProducts = async () => {
    try {
        const response = await axios.get('/products');
        displayProducts(response.data);
    } catch (error) {
        console.error("Error fetching products:", error);
    }
};

const displayProducts = (products) => {
    productList.innerHTML = '';
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <h2 class="product-title">${product.name}</h2>
            <p>${product.description}</p>
            <p class="product-price">$${product.price.toFixed(2)}</p>
            <p>Stock: ${product.stock_quantity}</p>
        `;
        productList.appendChild(productCard);
    });
};

fetchProducts();const orderItemsContainer = document.getElementById('order-items');

function fetchOrderHistory() {
    fetch('/api/v1/orders') // Assuming there's an endpoint to get order history
        .then(response => response.json())
        .then(orders => {
            displayOrders(orders);
        })
        .catch(error => {
            console.error('Error fetching order history:', error);
        });
}

function displayOrders(orders) {
    orderItemsContainer.innerHTML = '';
    orders.forEach(order => {
        const orderDiv = document.createElement('div');
        orderDiv.className = 'order-item';
        orderDiv.innerHTML = `
            Order ID: ${order.id} - Total: $${order.total.toFixed(2)} - Date: ${new Date(order.date).toLocaleDateString()}
        `;
        orderItemsContainer.appendChild(orderDiv);
    });
}

document.addEventListener('DOMContentLoaded', fetchOrderHistory);
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalContainer = document.getElementById('cart-total');
const checkoutButton = document.getElementById('checkout-button');

let cart = {};

function updateCartDisplay() {
    cartItemsContainer.innerHTML = '';
    let total = 0;
    for (const [productId, quantity] of Object.entries(cart)) {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'cart-item';
        itemDiv.innerHTML = `
            Product ID: ${productId} - Quantity: ${quantity}
            <button onclick="adjustQuantity(${productId}, -1)">-</button>
            <button onclick="adjustQuantity(${productId}, 1)">+</button>
            <button onclick="removeItem(${productId})">Remove</button>
        `;
        cartItemsContainer.appendChild(itemDiv);
        total += quantity * 10; // Assuming a fixed price of $10 for simplicity
    }
    cartTotalContainer.innerText = `Total: $${total.toFixed(2)}`;
}

function adjustQuantity(productId, change) {
    if (!cart[productId]) {
        cart[productId] = 0;
    }
    cart[productId] += change;
    if (cart[productId] <= 0) {
        delete cart[productId];
    }
    updateCartDisplay();
}

function removeItem(productId) {
    delete cart[productId];
    updateCartDisplay();
}

checkoutButton.addEventListener('click', () => {
    // Here you would typically send the cart to the backend for processing
    alert('Checkout functionality not implemented yet.');
});

updateCartDisplay();