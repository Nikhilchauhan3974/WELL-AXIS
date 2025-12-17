// Registration Form Handling
document.addEventListener('DOMContentLoaded', function() {
    // Add entrance animations
    const registerContainer = document.querySelector('.register-container');
    if (registerContainer) {
        registerContainer.style.opacity = '0';
        registerContainer.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            registerContainer.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            registerContainer.style.opacity = '1';
            registerContainer.style.transform = 'translateY(0)';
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
    
    const registerForm = document.getElementById('registerForm');
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const dob = document.getElementById('dob').value;
            const gender = document.getElementById('gender').value;
            const address = document.getElementById('address').value;
            const city = document.getElementById('city').value;
            const state = document.getElementById('state').value;
            const zipCode = document.getElementById('zipCode').value;
            const bloodGroup = document.getElementById('bloodGroup').value;
            const emergencyContact = document.getElementById('emergencyContact').value;
            const emergencyPhone = document.getElementById('emergencyPhone').value;
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const role = document.getElementById('role').value;
            
            // Get doctor-specific values if role is doctor
            let doctorData = {};
            if (role === 'doctor') {
                const medicalLicense = document.getElementById('medicalLicense').value;
                const specialization = document.getElementById('specialization').value;
                const hospitalAffiliation = document.getElementById('hospitalAffiliation').value;
                const yearsOfExperience = document.getElementById('yearsOfExperience').value;
                const medicalSchool = document.getElementById('medicalSchool').value;
                
                // Validate required doctor fields
                if (!medicalLicense || !specialization) {
                    showNotification('Please fill in all required doctor fields', 'warning');
                    return;
                }
                
                doctorData = {
                    medicalLicense,
                    specialization,
                    hospitalAffiliation,
                    yearsOfExperience,
                    medicalSchool
                };
            }
            
            // Validation
            if (password !== confirmPassword) {
                showNotification('Passwords do not match', 'error');
                return;
            }
            
            if (password.length < 6) {
                showNotification('Password must be at least 6 characters long', 'warning');
                return;
            }
            
            // Simple validation
            if (firstName && lastName && email && phone && dob && gender && address && city && state && zipCode && bloodGroup && emergencyContact && emergencyPhone && username && password && role) {
                // Add loading effect to button
                const submitBtn = registerForm.querySelector('button[type="submit"]');
                const originalText = submitBtn.innerHTML;
                submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Registering...';
                submitBtn.disabled = true;
                submitBtn.style.background = 'linear-gradient(90deg, #1a73e8, #6a11cb)';
                submitBtn.style.border = 'none';
                
                // Simulate API call delay
                setTimeout(() => {
                    // Generate unique ID and QR code for the user
                    const uniqueId = generateUniqueId(role);
                    const qrCode = generateQRCode(uniqueId);
                    
                    // In a real application, this would be sent to a server for registration
                    // For demo purposes, we'll store in localStorage
                    const userData = {
                        firstName,
                        lastName,
                        email,
                        phone,
                        dob,
                        gender,
                        address,
                        city,
                        state,
                        zipCode,
                        bloodGroup,
                        emergencyContact,
                        emergencyPhone,
                        username,
                        password, // Note: In a real app, this should be hashed!
                        role,
                        uniqueId,
                        qrCode,
                        timestamp: new Date().getTime(),
                        ...doctorData // Spread doctor-specific data if role is doctor
                    };
                    
                    // Store user data with a list of all users
                    let users = JSON.parse(localStorage.getItem('users')) || {};
                    users[username] = userData;
                    localStorage.setItem('users', JSON.stringify(users));
                    
                    // For demo purposes, create a sample patient user if none exists
                    if (!users['john.doe']) {
                        const samplePatient = {
                            firstName: 'John',
                            lastName: 'Doe',
                            email: 'john.doe@example.com',
                            phone: '+1 (555) 123-4567',
                            dob: '1990-05-15',
                            gender: 'Male',
                            address: '123 Main Street',
                            city: 'New York',
                            state: 'NY',
                            zipCode: '10001',
                            bloodGroup: 'O+',
                            emergencyContact: 'Jane Doe',
                            emergencyPhone: '+1 (555) 987-6543',
                            username: 'john.doe',
                            password: 'password123',
                            role: 'patient',
                            uniqueId: 'PAT-ABC123',
                            qrCode: 'QR_CODE_FOR_PAT-ABC123',
                            timestamp: new Date().getTime()
                        };
                        users['john.doe'] = samplePatient;
                        localStorage.setItem('users', JSON.stringify(users));
                    }
                    
                    // Also store as logged in user
                    localStorage.setItem('loggedInUser', JSON.stringify({
                        username: username,
                        role: role,
                        uniqueId: uniqueId,
                        qrCode: qrCode,
                        timestamp: new Date().getTime()
                    }));
                    
                    // If this is a doctor, store doctor mapping for appointment authorization
                    if (role === 'doctor') {
                        // Create a mapping between username and full doctor name
                        const doctorFullName = `Dr. ${firstName} ${lastName}`;
                        let doctorMappings = JSON.parse(localStorage.getItem('doctorMappings')) || {};
                        doctorMappings[username] = doctorFullName;
                        localStorage.setItem('doctorMappings', JSON.stringify(doctorMappings));
                        
                        // Dispatch an event to notify that a new doctor has been registered
                        window.dispatchEvent(new CustomEvent('doctorRegistered', { detail: { username, fullName: doctorFullName } }));
                    }
                    
                    showNotification(`Registration successful! Welcome, ${username}! Redirecting...`, 'success');
                    
                    // Redirect based on role
                    setTimeout(() => {
                        switch(role) {
                            case 'doctor':
                                window.location.href = 'records.html';
                                break;
                            case 'patient':
                                window.location.href = 'profile.html';
                                break;
                            default:
                                window.location.href = 'records.html';
                        }
                    }, 1500);
                }, 1000);
            } else {
                showNotification('Please fill in all required fields', 'warning');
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