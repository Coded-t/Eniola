// Profile page functionality

document.addEventListener('DOMContentLoaded', function() {
    loadUserProfile();
});

// Load user profile information
function loadUserProfile() {
    const currentUser = getCurrentUser();

    if (!currentUser) {
        // Redirect to login if not logged in
        window.location.href = 'login.html';
        return;
    }

    // Populate profile information
    document.getElementById('user-full-name').textContent = `${currentUser.firstName} ${currentUser.lastName}`;
    document.getElementById('user-email').textContent = currentUser.email;

    document.getElementById('first-name').textContent = currentUser.firstName;
    document.getElementById('last-name').textContent = currentUser.lastName;
    document.getElementById('email').textContent = currentUser.email;

    // Format creation date
    const createdDate = new Date(currentUser.createdAt);
    document.getElementById('created-date').textContent = createdDate.toLocaleDateString();
    document.getElementById('member-since').textContent = `Member since: ${createdDate.toLocaleDateString()}`;
}
