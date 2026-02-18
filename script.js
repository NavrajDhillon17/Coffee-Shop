// Brew Haven Coffee Shop JavaScript
 
// Shopping Cart Functionality
let cart = JSON.parse(localStorage.getItem('brewHavenCart')) || [];
 
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}
 
function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
 
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: parseFloat(price),
            quantity: 1
        });
    }
 
    localStorage.setItem('brewHavenCart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`${name} added to cart!`);
}
 
function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('brewHavenCart', JSON.stringify(cart));
    updateCartCount();
    displayCart();
}
 
function updateCartQuantity(index, quantity) {
    if (quantity <= 0) {
        removeFromCart(index);
    } else {
        cart[index].quantity = quantity;
        localStorage.setItem('brewHavenCart', JSON.stringify(cart));
        updateCartCount();
        displayCart();
    }
}
 
function displayCart() {
    const cartItems = document.getElementById('cartItems');
    const cartTotal = document.getElementById('cartTotal');
 
    if (!cartItems || !cartTotal) return;
 
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-center">Your cart is empty</p>';
        cartTotal.textContent = '0.00';
        return;
    }
 
    let html = '';
    let total = 0;
 
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
 
        html += `
            <div class="cart-item d-flex justify-content-between align-items-center mb-3">
                <div class="d-flex align-items-center">
                    <div class="me-3">
                        <h6 class="mb-0">${item.name}</h6>
                        <small class="text-muted">$${item.price.toFixed(2)}</small>
                    </div>
                    <div class="quantity-controls">
                        <button class="btn btn-sm btn-outline-secondary" onclick="updateCartQuantity(${index}, ${item.quantity - 1})">-</button>
                        <span class="mx-2">${item.quantity}</span>
                        <button class="btn btn-sm btn-outline-secondary" onclick="updateCartQuantity(${index}, ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <div class="d-flex align-items-center">
                    <span class="fw-bold me-3">$${itemTotal.toFixed(2)}</span>
                    <button class="btn btn-sm btn-danger" onclick="removeFromCart(${index})">
                        <i class="bi bi-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });
 
    cartItems.innerHTML = html;
    cartTotal.textContent = total.toFixed(2);
}
 
// Gallery Filter Functionality
function initGalleryFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
 
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const filter = button.dataset.filter;
 
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
 
            // Filter gallery items
            galleryItems.forEach(item => {
                if (filter === 'all' || item.dataset.category === filter) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}
 
// Image Modal Functionality
function initImageModal() {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const viewButtons = document.querySelectorAll('.view-btn');
 
    viewButtons.forEach(button => {
        button.addEventListener('click', () => {
            const imgSrc = button.dataset.img;
            if (modalImage) {
                modalImage.src = imgSrc;
            }
        });
    });
}
 
// Form Validation
function initContactForm() {
    const form = document.getElementById('contactForm');
    const successModal = new bootstrap.Modal(document.getElementById('successModal'));
 
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
 
            if (form.checkValidity()) {
                // Simulate form submission
                const formData = new FormData(form);
                const data = Object.fromEntries(formData);
 
                console.log('Form submitted:', data);
 
                // Show success modal
                successModal.show();
 
                // Reset form
                form.reset();
                form.classList.remove('was-validated');
 
                // Handle newsletter subscription
                if (data.newsletter) {
                    console.log('Newsletter subscription requested');
                }
            } else {
                form.classList.add('was-validated');
            }
        });
    }
}
 
// Counter Animation
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    const speed = 200;
 
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const increment = target / speed;
 
        const updateCount = () => {
            const count = +counter.innerText;
 
            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 1);
            } else {
                counter.innerText = target.toLocaleString();
            }
        };
 
        // Start animation when element is in viewport
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCount();
                    observer.unobserve(entry.target);
                }
            });
        });
 
        observer.observe(counter);
    });
}
 
// Smooth Scrolling
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}
 
// Notification System
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} position-fixed top-0 start-50 translate-middle-x mt-3`;
    notification.style.zIndex = '9999';
    notification.textContent = message;
 
    document.body.appendChild(notification);
 
    setTimeout(() => {
        notification.remove();
    }, 3000);
}
 
// Navbar Scroll Effect
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    let lastScroll = 0;
 
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
 
        if (currentScroll <= 0) {
            navbar.classList.remove('scrolled');
        } else {
            navbar.classList.add('scrolled');
        }
 
        lastScroll = currentScroll;
    });
}
 
// Loading Animation
function showLoading() {
    const loader = document.createElement('div');
    loader.id = 'pageLoader';
    loader.innerHTML = `
        <div class="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center" style="background: rgba(0,0,0,0.8); z-index: 9999;">
            <div class="spinner-border text-primary" role="status">
                <span class="visually-hidden">Loading...</span>
            </div>
        </div>
    `;
    document.body.appendChild(loader);
}
 
function hideLoading() {
    const loader = document.getElementById('pageLoader');
    if (loader) {
        loader.remove();
    }
}
 
// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Update cart count on page load
    updateCartCount();
 
    // Initialize cart modal
    const cartModal = document.getElementById('cartModal');
    const cartBtn = document.getElementById('cartBtn');
 
    if (cartModal && cartBtn) {
        cartBtn.addEventListener('click', () => {
            displayCart();
            const modal = new bootstrap.Modal(cartModal);
            modal.show();
        });
    }
 
    // Add to cart buttons
    document.querySelectorAll('.add-to-cart').forEach(button => {
        button.addEventListener('click', () => {
            const name = button.dataset.name;
            const price = button.dataset.price;
            addToCart(name, price);
        });
    });
 
    // Initialize gallery filter
    initGalleryFilter();
 
    // Initialize image modal
    initImageModal();
 
    // Initialize contact form
    initContactForm();
 
    // Initialize counters
    animateCounters();
 
    // Initialize smooth scrolling
    initSmoothScrolling();
 
    // Initialize navbar scroll effect
    initNavbarScroll();
 
    // Hide loading screen
    hideLoading();
 
    // Add page transitions
    document.body.classList.add('fade-in');
});
 
// Checkout functionality
document.addEventListener('DOMContentLoaded', () => {
    const checkoutBtn = document.getElementById('checkoutBtn');
 
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showNotification('Your cart is empty!', 'warning');
                return;
            }
 
            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            showNotification(`Order total: $${total.toFixed(2)}. Redirecting to checkout...`, 'success');
 
            // Simulate checkout process
            setTimeout(() => {
                cart = [];
                localStorage.setItem('brewHavenCart', JSON.stringify(cart));
                updateCartCount();
                bootstrap.Modal.getInstance(document.getElementById('cartModal')).hide();
                showNotification('Order placed successfully!', 'success');
            }, 2000);
        });
    }
});
 
// Add CSS for transitions
const additionalCSS = `
    .gallery-item {
        transition: all 0.3s ease;
    }
 
    .gallery-card {
        position: relative;
        overflow: hidden;
        border-radius: 10px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    }
 
    .gallery-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        opacity: 0;
        transition: opacity 0.3s ease;
    }
 
    .gallery-card:hover .gallery-overlay {
        opacity: 1;
    }
 
    .gallery-info {
        color: white;
        text-align: center;
        padding: 20px;
    }
 
    .quantity-controls {
        display: flex;
        align-items: center;
        gap: 5px;
    }
 
    .cart-item {
        padding: 15px;
        border-bottom: 1px solid #eee;
    }
 
    .navbar.scrolled {
        background-color: rgba(44, 24, 16, 0.98) !important;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    }
 
    .fade-in {
        animation: fadeIn 0.5s ease-in;
    }
 
    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }
 
    .contact-info-card {
        padding: 30px;
        border-radius: 15px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        background: white;
        transition: transform 0.3s ease;
    }
 
    .contact-info-card:hover {
        transform: translateY(-5px);
    }
 
    .value-card, .team-card, .testimonial-card {
        padding: 30px;
        border-radius: 15px;
        background: white;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
        transition: transform 0.3s ease;
    }
 
    .value-card:hover, .team-card:hover, .testimonial-card:hover {
        transform: translateY(-5px);
    }
 
    .menu-card {
        transition: transform 0.3s ease;
    }
 
    .menu-card:hover {
        transform: translateY(-10px);
    }
`;
 
// Inject additional CSS
const styleSheet = document.createElement('style');
styleSheet.textContent = additionalCSS;
document.head.appendChild(styleSheet);

// Coffee Quiz Data
const quizData = {
    questions: [
        {
            question: "What time of day do you usually drink coffee?",
            options: ["Morning", "Afternoon", "Evening", "Anytime"]
        },
        {
            question: "How do you like your coffee?",
            options: ["Strong & Bold", "Medium", "Light & Smooth", "Sweet & Flavored"]
        },
        {
            question: "What's your coffee mood?",
            options: ["Energized & Productive", "Relaxed & Cozy", "Social & Friendly", "Adventurous"]
        },
        {
            question: "Preferred coffee style?",
            options: ["Classic & Simple", "Artistic & Fancy", "Quick & Easy", "Specialty & Unique"]
        }
    ],
    results: {
        "morning-strong-energized-classic": "Classic Espresso",
        "morning-medium-relaxed-artistic": "Cappuccino",
        "morning-light-social-specialty": "Vanilla Latte",
        "afternoon-bold-productive-quick": "Americano",
        "afternoon-medium-cozy-artistic": "Caramel Macchiato",
        "evening-light-relaxed-sweet": "Decaf Vanilla Latte",
        "anytime-bold-adventurous-specialty": "Cold Brew",
        "default": "House Blend - A perfect balance for everyone!"
    }
};

let currentQuestion = 0;
let quizAnswers = [];

// Initialize Quiz
function initQuiz() {
    const quizOptions = document.querySelectorAll('.quiz-option');
    
    if (quizOptions.length > 0) {
        quizOptions.forEach(option => {
            option.addEventListener('click', function() {
                selectQuizAnswer(this);
            });
        });
    }
}

// Select Quiz Answer
function selectQuizAnswer(button) {
    document.querySelectorAll('.quiz-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    
    button.classList.add('selected');
    
    quizAnswers[currentQuestion] = button.dataset.answer;
    
    setTimeout(() => {
        nextQuestion();
    }, 500);
}

// Next Question
function nextQuestion() {
    currentQuestion++;
    
    if (currentQuestion < quizData.questions.length) {
        document.getElementById('questionText').textContent = quizData.questions[currentQuestion].question;
        
        const optionsContainer = document.getElementById('quizOptions');
        optionsContainer.innerHTML = '';
        
        quizData.questions[currentQuestion].options.forEach((option, index) => {
            const button = document.createElement('button');
            button.className = 'btn btn-outline-primary quiz-option m-2';
            button.textContent = option;
            button.dataset.answer = option.toLowerCase().replace(/\s+/g, '');
            button.addEventListener('click', function() {
                selectQuizAnswer(this);
            });
            optionsContainer.appendChild(button);
        });
        
        const progress = ((currentQuestion + 1) / quizData.questions.length) * 100;
        const progressBar = document.querySelector('.progress-bar');
        progressBar.style.width = progress + '%';
        progressBar.textContent = 'Question ' + (currentQuestion + 1) + ' of ' + quizData.questions.length;
        progressBar.setAttribute('aria-valuenow', progress);
    } else {
        showQuizResult();
    }
}

// Show Quiz Result
function showQuizResult() {
    const questionContainer = document.getElementById('quizQuestion');
    const optionsContainer = document.getElementById('quizOptions');
    const progressContainer = document.getElementById('quizProgress');
    const resultContainer = document.getElementById('quizResult');
    const resultContent = document.getElementById('resultContent');
    
    questionContainer.classList.add('hidden');
    optionsContainer.classList.add('hidden');
    progressContainer.classList.add('hidden');
    
    const resultKey = quizAnswers.join('-');
    let coffeeRecommendation = quizData.results[resultKey] || quizData.results.default;
    
    resultContent.innerHTML = '<div class="text-center"><i class="bi bi-cup-hot display-1 text-primary mb-3"></i><h3 class="text-primary">' + coffeeRecommendation + '</h3><p class="lead">Based on your preferences, we recommend trying our ' + coffeeRecommendation + '!</p><button class="btn btn-primary btn-lg mt-3" onclick="window.location.href=\'menu.html\'"><i class="bi bi-cart-plus me-2"></i>Try It Now</button></div>';
    
    resultContainer.classList.remove('hidden');
}

// Reset Quiz
function resetQuiz() {
    currentQuestion = 0;
    quizAnswers = [];
    
    // Reset UI
    const questionContainer = document.getElementById('quizQuestion');
    const optionsContainer = document.getElementById('quizOptions');
    const progressContainer = document.getElementById('quizProgress');
    const resultContainer = document.getElementById('quizResult');
    const resultContent = document.getElementById('resultContent');
    
    // Show question and options, hide result
    questionContainer.classList.remove('hidden');
    optionsContainer.classList.remove('hidden');
    progressContainer.classList.remove('hidden');
    resultContainer.classList.add('hidden');
    
    // Reset to first question
    document.getElementById('questionText').textContent = quizData.questions[0].question;
    
    // Reset options
    optionsContainer.innerHTML = '';
    quizData.questions[0].options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'btn btn-outline-primary quiz-option m-2';
        button.textContent = option;
        button.dataset.answer = option.toLowerCase().replace(/\s+/g, '');
        button.addEventListener('click', function() {
            selectQuizAnswer(this);
        });
        optionsContainer.appendChild(button);
    });
    
    // Reset progress
    const progressBar = document.querySelector('.progress-bar');
    progressBar.style.width = '25%';
    progressBar.textContent = 'Question 1 of 4';
    progressBar.setAttribute('aria-valuenow', 25);
    
    // Clear result content
    resultContent.innerHTML = '';
}

// Initialize quiz when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initQuiz();
});