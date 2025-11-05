// Main JavaScript file for E-Shop

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

// Initialize the application
function initializeApp() {
    updateCartCount();
    setupSearch();
    setupMobileMenu();

    // Page-specific initializations
    const currentPage = getCurrentPage();
    switch(currentPage) {
        case 'index':
            loadFeaturedProducts();
            break;
        case 'products':
            loadAllProducts();
            setupFilters();
            break;
        case 'product-detail':
            loadProductDetail();
            break;
        case 'cart':
            loadCart();
            break;
        case 'checkout':
            loadCheckoutSummary();
            setupCheckoutForm();
            break;
        case 'order-confirmation':
            loadOrderConfirmation();
            break;
    }
}

// Get current page from URL
function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('index.html') || path === '/' || path === '') return 'index';
    if (path.includes('products.html')) return 'products';
    if (path.includes('product-detail.html')) return 'product-detail';
    if (path.includes('cart.html')) return 'cart';
    if (path.includes('checkout.html')) return 'checkout';
    if (path.includes('login.html')) return 'login';
    if (path.includes('register.html')) return 'register';
    if (path.includes('order-confirmation.html')) return 'order-confirmation';
    return 'index';
}

// Update cart count in header
function updateCartCount() {
    const cart = getCart();
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cart-count');

    cartCountElements.forEach(element => {
        element.textContent = count;
    });
}

// Get cart from localStorage
function getCart() {
    const cart = localStorage.getItem('eshop-cart');
    return cart ? JSON.parse(cart) : [];
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem('eshop-cart', JSON.stringify(cart));
    updateCartCount();
}

// Setup search functionality
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');

    if (searchInput && searchBtn) {
        searchBtn.addEventListener('click', performSearch);
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch();
            }
        });
    }
}

// Perform search
function performSearch() {
    const searchInput = document.getElementById('search-input');
    const query = searchInput.value.trim().toLowerCase();

    if (query) {
        window.location.href = `products.html?search=${encodeURIComponent(query)}`;
    }
}

// Setup mobile menu
function setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');

    if (hamburger && nav) {
        hamburger.addEventListener('click', function() {
            nav.classList.toggle('active');
        });
    }
}

// Utility function to format price
function formatPrice(price) {
    return '#' + price.toFixed(2);
}

// Utility function to create star rating
function createStarRating(rating) {
    let stars = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            stars += '<i class="fas fa-star"></i>';
        } else if (i - 0.5 <= rating) {
            stars += '<i class="fas fa-star-half-alt"></i>';
        } else {
            stars += '<i class="far fa-star"></i>';
        }
    }
    return stars;
}

// Utility function to show notification
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    // Add styles
    notification.style.position = 'fixed';
    notification.style.top = '20px';
    notification.style.right = '20px';
    notification.style.padding = '15px 20px';
    notification.style.borderRadius = '5px';
    notification.style.color = 'white';
    notification.style.zIndex = '9999';
    notification.style.maxWidth = '300px';

    if (type === 'success') {
        notification.style.backgroundColor = '#28a745';
    } else if (type === 'error') {
        notification.style.backgroundColor = '#dc3545';
    } else {
        notification.style.backgroundColor = '#007bff';
    }

    // Add to page
    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Load featured products (placeholder for now)
function loadFeaturedProducts() {
    // This will be implemented when products.js is created
    console.log('Loading featured products...');
}

// Load all products (placeholder for now)
function loadAllProducts() {
    // This will be implemented when products.js is created
    console.log('Loading all products...');
}

// Setup filters (placeholder for now)
function setupFilters() {
    // This will be implemented when products.js is created
    console.log('Setting up filters...');
}

// Load product detail (placeholder for now)
function loadProductDetail() {
    // This will be implemented when products.js is created
    console.log('Loading product detail...');
}

// Load cart (placeholder for now)
function loadCart() {
    // This will be implemented when cart.js is created
    console.log('Loading cart...');
}

// Load checkout summary (placeholder for now)
function loadCheckoutSummary() {
    // This will be implemented when cart.js is created
    console.log('Loading checkout summary...');
}

// Setup checkout form (placeholder for now)
function setupCheckoutForm() {
    // This will be implemented when cart.js is created
    console.log('Setting up checkout form...');
}

// Load order confirmation (placeholder for now)
function loadOrderConfirmation() {
    // This will be implemented when cart.js is created
    console.log('Loading order confirmation...');
}
