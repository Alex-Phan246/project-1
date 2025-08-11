// Checkout page functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;

// Initialize checkout page
function initializeCheckout() {
    if (cart.length === 0) {
        window.location.href = '../pages/cart.html';
        return;
    }

    displayOrderSummary();
    setupEventListeners();
    updateTotal();
}

// Display order summary
function displayOrderSummary() {
    const orderSummaryContainer = document.querySelector('.order-summary');
    if (!orderSummaryContainer) return;

    let orderItemsHTML = '';
    cart.forEach(item => {
        orderItemsHTML += `
            <div class="order-item">
                <img src="${item.image}" alt="${item.name}" class="order-item-image" onerror="this.src='../img/no-image.png'">
                <div class="order-item-details">
                    <div class="order-item-name">${item.name}</div>
                    <div class="order-item-price">$${item.price.toLocaleString()}</div>
                    <div class="order-item-quantity">Quantity: ${item.quantity}</div>
                </div>
                <div class="order-item-total">$${(item.price * item.quantity).toLocaleString()}</div>
            </div>
        `;
    });

    orderSummaryContainer.innerHTML = orderItemsHTML;
}

// Setup event listeners
function setupEventListeners() {
    // Payment method selection
    const paymentMethods = document.querySelectorAll('input[name="payment"]');
    paymentMethods.forEach(method => {
        method.addEventListener('change', function() {
            updatePaymentMethod(this.value);
        });
    });

    // Place order button
    const placeOrderBtn = document.querySelector('.place-order-btn');
    if (placeOrderBtn) {
        placeOrderBtn.addEventListener('click', placeOrder);
    }

    // Back to cart button
    const backToCartBtn = document.querySelector('.back-to-cart-btn');
    if (backToCartBtn) {
        backToCartBtn.addEventListener('click', () => {
            window.location.href = '../pages/cart.html';
        });
    }
}

// Update payment method
function updatePaymentMethod(method) {
    const paymentDetails = document.querySelector('.payment-details');
    if (!paymentDetails) return;

    let detailsHTML = '';
    switch (method) {
        case 'credit':
            detailsHTML = `
                <div class="payment-form">
                    <div class="form-group">
                        <label>Card Number</label>
                        <input type="text" placeholder="1234 5678 9012 3456" maxlength="19">
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Expiry Date</label>
                            <input type="text" placeholder="MM/YY" maxlength="5">
                        </div>
                        <div class="form-group">
                            <label>CVV</label>
                            <input type="text" placeholder="123" maxlength="3">
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Cardholder Name</label>
                        <input type="text" placeholder="John Doe">
                    </div>
                </div>
            `;
            break;
        case 'paypal':
            detailsHTML = `
                <div class="payment-form">
                    <p>You will be redirected to PayPal to complete your payment.</p>
                    <div class="paypal-info">
                        <img src="../img/paypal-logo.png" alt="PayPal" style="width: 100px;">
                    </div>
                </div>
            `;
            break;
        case 'bank':
            detailsHTML = `
                <div class="payment-form">
                    <div class="form-group">
                        <label>Account Number</label>
                        <input type="text" placeholder="1234567890">
                    </div>
                    <div class="form-group">
                        <label>Routing Number</label>
                        <input type="text" placeholder="123456789">
                    </div>
                    <div class="form-group">
                        <label>Account Holder Name</label>
                        <input type="text" placeholder="John Doe">
                    </div>
                </div>
            `;
            break;
    }
    paymentDetails.innerHTML = detailsHTML;
}

// Update total
function updateTotal() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const shipping = 10; // Fixed shipping cost
    const tax = subtotal * 0.1; // 10% tax
    const total = subtotal + shipping + tax;

    document.getElementById('subtotal').textContent = `$${subtotal.toLocaleString()}`;
    document.getElementById('shipping').textContent = `$${shipping.toLocaleString()}`;
    document.getElementById('tax').textContent = `$${tax.toLocaleString()}`;
    document.getElementById('total').textContent = `$${total.toLocaleString()}`;
}

// Place order
function placeOrder() {
    if (!currentUser) {
        alert('Please login to place an order');
        window.location.href = '../pages/login.html';
        return;
    }

    const selectedPayment = document.querySelector('input[name="payment"]:checked');
    if (!selectedPayment) {
        alert('Please select a payment method');
        return;
    }

    // Create order object
    const order = {
        id: Date.now().toString(),
        userId: currentUser.id,
        items: cart,
        total: cart.reduce((total, item) => total + (item.price * item.quantity), 0) + 10 + (cart.reduce((total, item) => total + (item.price * item.quantity), 0) * 0.1),
        paymentMethod: selectedPayment.value,
        status: 'pending',
        date: new Date().toISOString(),
        shippingAddress: {
            name: document.getElementById('fullName')?.value || 'N/A',
            address: document.getElementById('address')?.value || 'N/A',
            city: document.getElementById('city')?.value || 'N/A',
            state: document.getElementById('state')?.value || 'N/A',
            zipCode: document.getElementById('zipCode')?.value || 'N/A'
        }
    };

    // Save order to localStorage
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(order);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Clear cart
    localStorage.removeItem('cart');
    cart = [];

    // Redirect to order confirmation
    window.location.href = '../pages/order-confirmation.html?orderId=' + order.id;
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', initializeCheckout); 