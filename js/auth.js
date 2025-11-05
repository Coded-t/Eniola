// Authentication functionality (client-side simulation)

// Sample user data (in a real app, this would be on the server)
const users = JSON.parse(localStorage.getItem('eshop-users')) || [];

// Setup login form
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }

    // Check if user is already logged in
    checkLoginStatus();
});

// Handle login
function handleLogin(e) {
    e.preventDefault();

    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    // Find user
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        // Login successful
        localStorage.setItem('eshop-current-user', JSON.stringify(user));
        showNotification('Login successful! Welcome back.');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    } else {
        showNotification('Invalid email or password', 'error');
    }
}

// Handle registration
function handleRegister(e) {
    e.preventDefault();

    const firstName = document.getElementById('register-first-name').value;
    const lastName = document.getElementById('register-last-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;

    // Validation
    if (password !== confirmPassword) {
        showNotification('Passwords do not match', 'error');
        return;
    }

    if (password.length < 6) {
        showNotification('Password must be at least 6 characters long', 'error');
        return;
    }

    // Check if user already exists
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        showNotification('An account with this email already exists', 'error');
        return;
    }

    // Create new user
    const newUser = {
        id: Date.now(),
        firstName,
        lastName,
        email,
        password,
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem('eshop-users', JSON.stringify(users));

    // Auto login
    localStorage.setItem('eshop-current-user', JSON.stringify(newUser));

    showNotification('Registration successful! Welcome to E-Shop.');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Check login status
function checkLoginStatus() {
    const currentUser = getCurrentUser();

    if (currentUser) {
        // User is logged in - update UI
        updateUIForLoggedInUser(currentUser);
    }
}

// Get current user
function getCurrentUser() {
    const userData = localStorage.getItem('eshop-current-user');
    return userData ? JSON.parse(userData) : null;
}

// Update UI for logged in user
function updateUIForLoggedInUser(user) {
    // Update navigation
    const navList = document.querySelector('.nav ul');
    if (navList) {
        // Remove login link and add logout/account links
        const loginLink = navList.querySelector('a[href="login.html"]');
        if (loginLink) {
            loginLink.parentElement.innerHTML = `
                <li><a href="#" onclick="logout()">Logout</a></li>
            `;
        }

        // Add welcome message
        const logo = document.querySelector('.logo h1');
        if (logo) {
            logo.innerHTML = `<a href="index.html">E-Shop</a> - Welcome ${user.firstName}!`;
        }
    }
}

// Logout function
function logout() {
    localStorage.removeItem('eshop-current-user');
    showNotification('Logged out successfully');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

// Check if user needs to be logged in for certain actions
function requireLogin() {
    const currentUser = getCurrentUser();
    if (!currentUser) {
        showNotification('Please login to continue', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1000);
        return false;
    }
    return true;
}
