// Login Form Handling
document.addEventListener('DOMContentLoaded', function() {
    // Add entrance animations
    const loginContainer = document.querySelector('.login-container');
    if (loginContainer) {
        loginContainer.style.opacity = '0';
        loginContainer.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            loginContainer.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            loginContainer.style.opacity = '1';
            loginContainer.style.transform = 'translateY(0)';
        }, 300);
    }
    
    // Generate unique ID based on role
    function generateUniqueId(role) {
        const prefix = role === 'doctor' ? 'DOC' : role === 'patient' ? 'PAT' : 'USR';
        const timestamp = Date.now().toString(36).toUpperCase();
        const random = Math.random().toString(36).substr(2, 5).toUpperCase();
        return `${prefix}-${timestamp}-${random}`;
    }

    // Generate QR code for user
    function generateQRCode(data) {
        // In a real implementation, this would generate a QR code
        // For now, we'll return a placeholder
        return `QR_CODE_FOR_${data}`;
    }

    // Notification function
    function showNotification(message, type) {
        // Remove any existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
                <span>${message}</span>
            </div>
        `;
        
        // Add styles
        const style = document.createElement('style');
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px 20px;
                border-radius: 8px;
                color: white;
                font-weight: 500;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 10000;
                animation: slideInRight 0.3s ease-out, fadeOut 0.5s ease-out 2.5s forwards;
                display: flex;
                align-items: center;
                max-width: 300px;
            }
            
            .notification-content {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .notification-success {
                background-color: #28a745;
            }
            
            .notification-error {
                background-color: #dc3545;
            }
            
            .notification-warning {
                background-color: #ffc107;
                color: #212529;
            }
            
            .notification-info {
                background-color: #17a2b8;
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes fadeOut {
                from {
                    opacity: 1;
                }
                to {
                    opacity: 0;
                    transform: translateX(100%);
                }
            }
            
            @keyframes fadeIn {
                from {
                    opacity: 0;
                }
                to {
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
        
        // Add to document
        document.body.appendChild(notification);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 3000);
    }
    
    const loginForm = document.getElementById('loginForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const role = document.getElementById('role').value;
            
            // Simple validation
            if (username && password && role) {
                // Add loading effect to button
                const submitBtn = loginForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Logging in...';
                submitBtn.disabled = true;
                // Removed animation
                submitBtn.style.background = 'linear-gradient(90deg, #1a73e8, #6a11cb)';
                submitBtn.style.border = 'none';
                
                // Simulate API call delay
                setTimeout(() => {
                    // Check if user exists in localStorage
                    const users = JSON.parse(localStorage.getItem('users')) || {};
                    const user = users[username];
                    
                    if (user && user.password === password && user.role === role) {
                        // User authenticated successfully
                        localStorage.setItem('loggedInUser', JSON.stringify({
                            username: user.username,
                            role: user.role,
                            uniqueId: user.uniqueId,
                            qrCode: user.qrCode,
                            timestamp: user.timestamp
                        }));
                        
                        showNotification(`Welcome, ${username}! Redirecting...`, 'success');
                        
                        // Redirect based on role
                        setTimeout(() => {
                            switch(role) {
                                case 'doctor':
                                    window.location.href = 'records.html';
                                    break;
                                case 'patient':
                                    window.location.href = 'profile.html';
                                    break;
                                case 'admin':
                                    window.location.href = 'records.html';
                                    break;
                                default:
                                    window.location.href = 'records.html';
                            }
                        }, 1500);
                    } else {
                        // Authentication failed
                        showNotification('Invalid username, password, or role', 'error');
                        submitBtn.innerHTML = originalText;
                        submitBtn.disabled = false;
                    }
                }, 1000);
            } else {
                showNotification('Please fill in all fields', 'warning');
            }
        });
    }
    
    // Set active link in navbar
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
});