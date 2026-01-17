// ========================================
// WarrantyBaba - Authentication
// ========================================

document.addEventListener('DOMContentLoaded', function() {
    // Check if already logged in
    if (isAuthenticated()) {
        window.location.href = 'home.html';
        return;
    }

    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const showRegisterLink = document.getElementById('showRegister');
    const showLoginLink = document.getElementById('showLogin');

    // Toggle between login and register forms
    if (showRegisterLink) {
        showRegisterLink.addEventListener('click', function(e) {
            e.preventDefault();
            loginForm.style.display = 'none';
            registerForm.style.display = 'block';
        });
    }

    if (showLoginLink) {
        showLoginLink.addEventListener('click', function(e) {
            e.preventDefault();
            registerForm.style.display = 'none';
            loginForm.style.display = 'block';
        });
    }

    // Login form submission
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;

            const user = findUserByEmail(email);

            if (!user) {
                showNotification('Error', 'User not found. Please check your email or create an account.', 'error');
                return;
            }

            if (user.password !== password) {
                showNotification('Error', 'Incorrect password. Please try again.', 'error');
                return;
            }

            // Login successful
            setCurrentUser(user);
            showNotification('Success', `Welcome back, ${user.name}!`, 'success');
            
            setTimeout(() => {
                window.location.href = 'home.html';
            }, 1000);
        });
    }

    // Register form submission
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('registerName').value;
            const email = document.getElementById('registerEmail').value;
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('registerConfirmPassword').value;

            // Validation
            if (password !== confirmPassword) {
                showNotification('Error', 'Passwords do not match!', 'error');
                return;
            }

            if (password.length < 6) {
                showNotification('Error', 'Password must be at least 6 characters long!', 'error');
                return;
            }

            // Check if user already exists
            const existingUser = findUserByEmail(email);
            if (existingUser) {
                showNotification('Error', 'An account with this email already exists!', 'error');
                return;
            }

            // Create new user
            const newUser = createUser({
                name: name,
                email: email,
                password: password
            });

            // Auto login after registration
            setCurrentUser(newUser);
            showNotification('Success', `Account created successfully! Welcome, ${newUser.name}!`, 'success');
            
            setTimeout(() => {
                window.location.href = 'home.html';
            }, 1000);
        });
    }
});

// Notification helper function
function showNotification(title, message, type = 'info') {
    // Remove existing notification if any
    const existingNotif = document.querySelector('.notification');
    if (existingNotif) {
        existingNotif.remove();
    }

    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const iconMap = {
        success: '✅',
        error: '❌',
        info: 'ℹ️'
    };

    notification.innerHTML = `
        <span class="notification-icon">${iconMap[type] || iconMap.info}</span>
        <div class="notification-content">
            <div class="notification-title">${title}</div>
            <div class="notification-message">${message}</div>
        </div>
        <button class="notification-close">&times;</button>
    `;

    document.body.appendChild(notification);

    // Close button
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => notification.remove(), 300);
    });

    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideInRight 0.3s ease-out reverse';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}
