// Shopping cart functionality

// Load cart items on cart page
function loadCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartSummaryContainer = document.getElementById('cart-summary');

    if (!cartItemsContainer || !cartSummaryContainer) return;

    const cart = getCart();

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        cartSummaryContainer.innerHTML = '';
        return;
    }

    // Render cart items
    cartItemsContainer.innerHTML = cart.map(item => createCartItem(item)).join('');

    // Render cart summary
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08; // 8% tax
    const shipping = subtotal > 50 ? 0 : 9.99; // Free shipping over $50
    const total = subtotal + tax + shipping;

    cartSummaryContainer.innerHTML = `
        <h3>Order Summary</h3>
        <div class="summary-item">
            <span>Subtotal:</span>
            <span>${formatPrice(subtotal)}</span>
        </div>
        <div class="summary-item">
            <span>Tax:</span>
            <span>${formatPrice(tax)}</span>
        </div>
        <div class="summary-item">
            <span>Shipping:</span>
            <span>${shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
        </div>
        <div class="cart-total">
            <span>Total:</span>
            <span>${formatPrice(total)}</span>
        </div>
        <a href="checkout.html" class="btn btn-primary" style="width: 100%; margin-top: 20px;">Proceed to Checkout</a>
    `;
}

// Create cart item HTML
function createCartItem(item) {
    return `
        <div class="cart-item" data-id="${item.id}">
            <img src="${item.image}" alt="${item.name}" onerror="this.src='images/placeholder.jpg'">
            <div class="cart-item-details">
                <h3>${item.name}</h3>
                <div class="price">${formatPrice(item.price)}</div>
            </div>
            <div class="cart-item-actions">
                <div class="cart-item-quantity">
                    <button onclick="updateCartItemQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <input type="number" value="${item.quantity}" min="1" onchange="updateCartItemQuantity(${item.id}, parseInt(this.value))">
                    <button onclick="updateCartItemQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i> Remove
                </button>
            </div>
        </div>
    `;
}

// Update cart item quantity
function updateCartItemQuantity(productId, newQuantity) {
    if (newQuantity < 1) return;

    const cart = getCart();
    const item = cart.find(item => item.id === productId);

    if (item) {
        item.quantity = newQuantity;
        saveCart(cart);
        loadCart(); // Reload cart to update totals
    }
}

// Remove item from cart
function removeFromCart(productId) {
    const cart = getCart();
    const updatedCart = cart.filter(item => item.id !== productId);
    saveCart(updatedCart);
    loadCart(); // Reload cart
    showNotification('Item removed from cart');
}

// Load checkout summary
function loadCheckoutSummary() {
    const orderSummaryContainer = document.getElementById('order-summary');

    if (!orderSummaryContainer) return;

    const cart = getCart();

    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const shipping = subtotal > 50 ? 0 : 9.99;
    const total = subtotal + tax + shipping;

    orderSummaryContainer.innerHTML = `
        <h3>Order Summary</h3>
        <div class="order-items">
            ${cart.map(item => `
                <div class="order-item">
                    <span>${item.name} x ${item.quantity}</span>
                    <span>${formatPrice(item.price * item.quantity)}</span>
                </div>
            `).join('')}
        </div>
        <div class="order-total">
            <div class="summary-item">
                <span>Subtotal:</span>
                <span>${formatPrice(subtotal)}</span>
            </div>
            <div class="summary-item">
                <span>Tax:</span>
                <span>${formatPrice(tax)}</span>
            </div>
            <div class="summary-item">
                <span>Shipping:</span>
                <span>${shipping === 0 ? 'FREE' : formatPrice(shipping)}</span>
            </div>
            <div class="cart-total">
                <span>Total:</span>
                <span>${formatPrice(total)}</span>
            </div>
        </div>
    `;
}

// Setup checkout form
function setupCheckoutForm() {
    const checkoutForm = document.getElementById('checkout-form');

    if (!checkoutForm) return;

    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Basic form validation
        const requiredFields = checkoutForm.querySelectorAll('input[required], select[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.style.borderColor = 'red';
                isValid = false;
            } else {
                field.style.borderColor = '#ddd';
            }
        });

        if (!isValid) {
            showNotification('Please fill in all required fields', 'error');
            return;
        }

        // Validate email format
        const email = document.getElementById('email').value;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }

        // Validate card number (basic check)
        const cardNumber = document.getElementById('card-number').value.replace(/\s/g, '');
        if (cardNumber.length < 13 || cardNumber.length > 19) {
            showNotification('Please enter a valid card number', 'error');
            return;
        }

        // Simulate payment processing
        showNotification('Processing payment...');

        setTimeout(() => {
            // Save order details to localStorage for confirmation page
            const orderDetails = {
                orderNumber: generateOrderNumber(),
                items: getCart(),
                billing: {
                    firstName: document.getElementById('first-name').value,
                    lastName: document.getElementById('last-name').value,
                    email: document.getElementById('email').value,
                    phone: document.getElementById('phone').value
                },
                shipping: {
                    address: document.getElementById('address').value,
                    city: document.getElementById('city').value,
                    zip: document.getElementById('zip').value,
                    country: document.getElementById('country').value
                },
                total: calculateTotal(),
                orderDate: new Date().toISOString()
            };

            localStorage.setItem('eshop-order', JSON.stringify(orderDetails));

            // Clear cart
            saveCart([]);

            // Redirect to confirmation page
            window.location.href = 'order-confirmation.html';
        }, 2000);
    });
}

// Generate random order number
function generateOrderNumber() {
    return 'ESHOP-' + Math.random().toString(36).substr(2, 9).toUpperCase();
}

// Calculate total
function calculateTotal() {
    const cart = getCart();
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = subtotal * 0.08;
    const shipping = subtotal > 50 ? 0 : 9.99;
    return subtotal + tax + shipping;
}

// Load order confirmation
function loadOrderConfirmation() {
    const orderDetailsContainer = document.getElementById('order-details');

    if (!orderDetailsContainer) return;

    const orderData = localStorage.getItem('eshop-order');

    if (!orderData) {
        window.location.href = 'index.html';
        return;
    }

    const order = JSON.parse(orderData);

    orderDetailsContainer.innerHTML = `
        <div class="order-info">
            <h3>Order #${order.orderNumber}</h3>
            <p><strong>Order Date:</strong> ${new Date(order.orderDate).toLocaleDateString()}</p>
            <p><strong>Total:</strong> ${formatPrice(order.total)}</p>
        </div>
        <div class="customer-info">
            <h4>Billing Information</h4>
            <p>${order.billing.firstName} ${order.billing.lastName}</p>
            <p>${order.billing.email}</p>
            <p>${order.billing.phone}</p>
        </div>
        <div class="shipping-info">
            <h4>Shipping Address</h4>
            <p>${order.shipping.address}</p>
            <p>${order.shipping.city}, ${order.shipping.zip}</p>
            <p>${order.shipping.country}</p>
        </div>
        <div class="order-items">
            <h4>Items Ordered</h4>
            ${order.items.map(item => `
                <div class="order-item">
                    <span>${item.name} x ${item.quantity}</span>
                    <span>${formatPrice(item.price * item.quantity)}</span>
                </div>
            `).join('')}
        </div>
    `;

    // Clear order data after displaying
    localStorage.removeItem('eshop-order');
}
