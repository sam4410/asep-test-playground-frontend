import axios from 'axios';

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