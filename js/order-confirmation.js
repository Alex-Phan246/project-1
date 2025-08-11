document.addEventListener('DOMContentLoaded', () => {
    try {
        console.log('Order confirmation page initializing...');
        
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (!currentUser) {
            showLoginRequired();
            return;
        }
        
        if (!localStorage.getItem("products")) {
            console.log("No products data, initializing...");
            if (typeof initializeData === 'function') {
                initializeData();
            }
        }
        
        loadOrderDetails();
        
    } catch (error) {
        console.error('Error initializing order confirmation page:', error);
    }
});

const showLoginRequired = () => {
    const confirmationContainer = document.querySelector('.order-confirmation-container');
    if (confirmationContainer) {
        confirmationContainer.innerHTML = `
            <div class="error-message">
                <h2>Login Required</h2>
                <p>You need to login to view order information</p>
                <a href="../pages/login.html" class="btn-primary">Login</a>
            </div>
        `;
    }
};

const loadOrderDetails = () => {
    try {
        const urlParams = new URLSearchParams(window.location.search);
        const orderId = urlParams.get('orderId');
        
        if (!orderId) {
            console.log('No order ID in URL, showing default order info');
            return;
        }
        
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        const order = orders.find(o => o.orderId === orderId || o.id === orderId);
        
        if (order) {
            renderOrderDetails(order);
        } else {
            console.log('Order not found, showing default order info');
        }
        
    } catch (error) {
        console.error('Error loading order details:', error);
        // Don't show error, just show default info
    }
};

const renderOrderDetails = (order) => {
    try {
        // Update the static order info elements
        const orderIdElement = document.getElementById('order-id');
        const orderDateElement = document.getElementById('order-date');
        const orderTotalElement = document.getElementById('order-total');
        const shippingAddressElement = document.getElementById('shipping-address');
        
        if (orderIdElement) orderIdElement.textContent = order.orderId || order.id || '#12345';
        
        if (orderDateElement) {
            const orderDate = new Date(order.orderDate || order.date);
            const formattedDate = orderDate.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });
            orderDateElement.textContent = formattedDate;
        }
        
        if (orderTotalElement) {
            const total = order.total || (order.subtotal + (order.shipping || 0));
            orderTotalElement.textContent = `$${total.toLocaleString()}`;
        }
        
        if (shippingAddressElement) {
            const address = order.address || (order.shippingAddress ? 
                `${order.shippingAddress.address}, ${order.shippingAddress.city}, ${order.shippingAddress.state} ${order.shippingAddress.zipCode}` : 
                '123 Main St, City, State 12345');
            shippingAddressElement.textContent = address;
        }
        
    } catch (error) {
        console.error('Error rendering order details:', error);
        showError('Unable to display order information');
    }
};

const getStatusText = (status) => {
    const statusMap = {
        'pending': 'Pending',
        'processing': 'Processing',
        'shipped': 'Shipped',
        'delivered': 'Delivered',
        'cancelled': 'Cancelled'
    };
    return statusMap[status] || status;
};

const getPaymentMethodText = (method) => {
    const methodMap = {
        'cod': 'Cash on Delivery (COD)',
        'bank': 'Bank Transfer',
        'card': 'Credit/Debit Card',
        'qr': 'QR Code Payment',
        'paypal': 'PayPal'
    };
    return methodMap[method] || method;
};

const showError = (message) => {
    const confirmationContainer = document.querySelector('.order-confirmation-container');
    if (confirmationContainer) {
        confirmationContainer.innerHTML = `
            <div class="error-message">
                <h2>Error</h2>
                <p>${message}</p>
                <button onclick="location.href='../pages/index.html'" class="btn-primary">
                    Back to Home
                </button>
            </div>
        `;
    }
}; 