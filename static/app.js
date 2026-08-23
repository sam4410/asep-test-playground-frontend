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