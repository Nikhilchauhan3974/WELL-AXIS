// Hospital Details Page Functionality
document.addEventListener('DOMContentLoaded', function() {
    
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
    
    // Make showNotification globally available
    window.showNotification = showNotification;
    // Check if user is logged in
    const loggedInUser = JSON.parse(localStorage.getItem('loggedInUser'));
    if (!loggedInUser) {
        window.location.href = 'login.html';
        return;
    }

    // Tab functionality
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all buttons and contents
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Show corresponding content
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Sample Indian reviews data
    let reviews = [
        {
            id: 1,
            name: "Amitabh Khanna",
            rating: 5,
            date: "December 10, 2023",
            text: "Exceptional cardiac care during my bypass surgery. The team was professional and compassionate throughout my recovery."
        },
        {
            id: 2,
            name: "Priya Nair",
            rating: 4,
            date: "November 28, 2023",
            text: "Great pediatric care for my child. Dr. Meena Iyer is wonderful with kids and very knowledgeable."
        },
        {
            id: 3,
            name: "Rajiv Malhotra",
            rating: 5,
            date: "November 15, 2023",
            text: "The emergency room staff saved my life during a heart attack. Quick response and excellent treatment."
        },
        {
            id: 4,
            name: "Sunita Rao",
            rating: 5,
            date: "October 22, 2023",
            text: "Excellent maternity services. The nursing staff was attentive and caring throughout my delivery."
        }
    ];

    // Display reviews
    function displayReviews() {
        const reviewsList = document.querySelector('.reviews-list');
        const reviewItems = document.querySelectorAll('.review-item');
        
        // Clear existing reviews except the first one (which contains the template)
        for (let i = 1; i < reviewItems.length; i++) {
            reviewItems[i].remove();
        }
        
        // Add reviews to the list
        reviews.forEach((review, index) => {
            const reviewElement = document.createElement('div');
            reviewElement.className = 'review-item';
            reviewElement.style.animationDelay = `${index * 0.1}s`;
            reviewElement.innerHTML = `
                <div class="review-header">
                    <h4>${review.name}</h4>
                    <div class="rating">${'★'.repeat(review.rating)}${'☆'.repeat(5-review.rating)}</div>
                </div>
                <p class="review-date">${review.date}</p>
                <p class="review-text">${review.text}</p>
                <div style="position: absolute; top: 10px; right: 10px; width: 30px; height: 30px; background: linear-gradient(135deg, #1a73e8, #6a11cb); border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 4px rgba(26, 115, 232, 0.3);">
                    <i class="fas fa-star" style="color: white; font-size: 14px;"></i>
                </div>
            `;
            reviewsList.appendChild(reviewElement);
        });
    }

    // Handle review form submission
    const reviewForm = document.getElementById('reviewForm');
    if (reviewForm) {
        reviewForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const reviewerName = document.getElementById('reviewerName').value;
            const rating = document.getElementById('rating').value;
            const reviewText = document.getElementById('reviewText').value;
            
            if (reviewerName && rating && reviewText) {
                const newReview = {
                    id: reviews.length > 0 ? Math.max(...reviews.map(r => r.id)) + 1 : 1,
                    name: reviewerName,
                    rating: parseInt(rating),
                    date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' }),
                    text: reviewText
                };
                
                reviews.unshift(newReview);
                displayReviews();
                reviewForm.reset();
                showNotification('Thank you for your review!', 'success');
            } else {
                showNotification('Please fill in all fields', 'warning');
            }
        });
    }

    // Initial display of reviews
    displayReviews();
    
    // Set active link in navbar
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('nav ul li a');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
});