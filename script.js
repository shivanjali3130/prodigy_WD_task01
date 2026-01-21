let cartItems = [
    { id: 1, name: "Fresh Garden Salad", price: 180, quantity: 2 },
    { id: 2, name: "Cheese Platter", price: 450, quantity: 1 },
    { id: 3, name: "Crispy Corn Delight", price: 150, quantity: 3 }
];

document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ DOM loaded, initializing...');
    initializeFeatures();
    handleCategoryFilter();
    initializeNavbarScroll();
    showAllProductsInitial();
});


function initializeNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.navbar a');
    
    if (!navbar) return;
    
    
    let lastScrollY = window.scrollY;
    
    window.addEventListener('scroll', function() {
        const currentScrollY = window.scrollY;
        
        
        if (currentScrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        lastScrollY = currentScrollY;
    });
    
   
    navLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    console.log('✅ Interactive navigation initialized!');
}

function initializeFeatures() {
    
    const navLinks = document.querySelectorAll('.navbar a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            navLinks.forEach(l => l.classList.remove('active'));
            
            this.classList.add('active');
            
            let href = this.getAttribute('href');
            let targetSection = null;
            
            console.log('Navigation clicked:', href); 
            
            
            if (href === 'home' || href === '#home') {
                targetSection = document.querySelector('section.home, #home');
            } else if (href === 'product' || href === '#product') {
                targetSection = document.querySelector('main.container');
            } else if (href === 'review' || href === '#review') {
                targetSection = document.querySelector('.reviews-header');
            } else if (href === '#contact' || href === 'contact') {
               
                targetSection = document.querySelector('section#contact') || 
                               document.querySelector('#contact') ||
                               document.querySelector('.contact');
            } else if (href === 'feature' || href === '#features' || href === 'services') {
                targetSection = document.querySelector('section#features') || 
                               document.querySelector('#features') ||
                               document.querySelector('section.features');
            } else if (href.startsWith('#')) {
                targetSection = document.querySelector(href);
            }
            
            console.log('Target section found:', targetSection); 
            
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; 
                console.log('Scrolling to:', offsetTop);
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            } else {
                console.error('Section not found for:', href);
            }
        });
    });
    
    const searchBtn = document.getElementById('search-btn');
    const searchBar = document.getElementById('search-bar');
    const searchClose = document.getElementById('search-close');
    const searchInput = document.getElementById('search-input');

    if (searchBtn && searchBar) {
        searchBtn.addEventListener('click', function() {
            searchBar.classList.add('active');
            if (searchInput) {
                setTimeout(() => searchInput.focus(), 100);
            }
        });

        if (searchClose) {
            searchClose.addEventListener('click', function() {
                searchBar.classList.remove('active');
                if (searchInput) searchInput.value = '';
            });
        }

        searchBar.addEventListener('click', function(e) {
            if (e.target === searchBar) {
                searchBar.classList.remove('active');
                if (searchInput) searchInput.value = '';
            }
        });

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && searchBar.classList.contains('active')) {
                searchBar.classList.remove('active');
                if (searchInput) searchInput.value = '';
            }
        });
    }

    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const query = e.target.value.toLowerCase();
            console.log('Searching for:', query);
        });
    }

    const receiptBtn = document.getElementById('receipt-btn');
    const cartModal = document.getElementById('cart-modal');
    const cartClose = document.getElementById('cart-close');

    if (receiptBtn && cartModal) {
        receiptBtn.addEventListener('click', function() {
            cartModal.classList.add('active');
            renderCart();
        });

        if (cartClose) {
            cartClose.addEventListener('click', function() {
                cartModal.classList.remove('active');
            });
        }

        cartModal.addEventListener('click', function(e) {
            if (e.target === cartModal) {
                cartModal.classList.remove('active');
            }
        });

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && cartModal.classList.contains('active')) {
                cartModal.classList.remove('active');
            }
        });
    }

    // USER LOGIN/SIGNUP FUNCTIONALITY
    const loginBtn = document.getElementById('login-btn');
    const userModal = document.getElementById('user-modal');
    const userClose = document.getElementById('user-close');

    if (loginBtn && userModal) {
        loginBtn.addEventListener('click', function() {
            userModal.classList.add('active');
            showLogin();
        });

        if (userClose) {
            userClose.addEventListener('click', function() {
                userModal.classList.remove('active');
            });
        }

        userModal.addEventListener('click', function(e) {
            if (e.target === userModal) {
                userModal.classList.remove('active');
            }
        });

        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && userModal.classList.contains('active')) {
                userModal.classList.remove('active');
            }
        });
    }

    updateCartCount();
    
    document.addEventListener('click', function(event) {
        const starterDropdown = document.getElementById('starterDropdown');
        const mainCourseDropdown = document.getElementById('mainCourseDropdown');
        
        if (starterDropdown && !starterDropdown.contains(event.target)) {
            starterDropdown.classList.remove('active');
        }
        
        if (mainCourseDropdown && !mainCourseDropdown.contains(event.target)) {
            mainCourseDropdown.classList.remove('active');
        }
    });
    
    console.log('✅ All features initialized!');
}

// DROPDOWN FUNCTIONS
function toggleStarterDropdown() {
    const starterDropdown = document.getElementById('starterDropdown');
    const mainCourseDropdown = document.getElementById('mainCourseDropdown');
    
    if (mainCourseDropdown) mainCourseDropdown.classList.remove('active');
    if (starterDropdown) starterDropdown.classList.toggle('active');
}

function toggleDropdown() {
    const starterDropdown = document.getElementById('starterDropdown');
    const mainCourseDropdown = document.getElementById('mainCourseDropdown');
    
    if (starterDropdown) starterDropdown.classList.remove('active');
    if (mainCourseDropdown) mainCourseDropdown.classList.toggle('active');
}

function filterCategory(category) {
    const allBtns = document.querySelectorAll('.category-btn:not(.dropdown .category-btn)');
    allBtns.forEach(btn => btn.classList.remove('active'));
    
    const dropdownBtns = document.querySelectorAll('.dropdown .category-btn');
    dropdownBtns.forEach(btn => btn.classList.remove('active'));
    
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    dropdownItems.forEach(item => item.classList.remove('active'));
    
    if (event && event.target) {
        event.target.classList.add('active');
    }
    
    if (category === 'veg-starter' || category === 'nonveg-starter') {
        const starterBtn = document.querySelector('#starterDropdown .category-btn');
        if (starterBtn) starterBtn.classList.add('active');
    } else if (category === 'veg-main' || category === 'nonveg-main' || category === 'Roti-main' || category === 'Rice-main') {
        const mainCourseBtn = document.querySelector('#mainCourseDropdown .category-btn');
        if (mainCourseBtn) mainCourseBtn.classList.add('active');
    }
    
    filterProducts(category);
    
    const starterDropdown = document.getElementById('starterDropdown');
    const mainCourseDropdown = document.getElementById('mainCourseDropdown');
    if (starterDropdown) starterDropdown.classList.remove('active');
    if (mainCourseDropdown) mainCourseDropdown.classList.remove('active');
}

function filterProducts(category) {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const cardCategory = card.getAttribute('data-category');
        
        if (category === 'all' || cardCategory === category) {
            card.style.display = 'block';
            card.classList.add('visible');
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100);
        } else {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.display = 'none';
                card.classList.remove('visible');
            }, 300);
        }
    });
    
    updatePageTitle(category);
}

function showAllProductsInitial() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.style.display = 'block';
        card.classList.add('visible');
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
    });
}

function updatePageTitle(category) {
    const pageTitle = document.querySelector('.page-title');
    const pageSubtitle = document.querySelector('.page-subtitle');
    
    if (!pageTitle || !pageSubtitle) return;
    
    switch(category) {
        case 'veg-starter':
            pageTitle.textContent = 'Vegetarian Starters';
            pageSubtitle.textContent = 'Fresh and delicious vegetarian appetizers to begin your meal';
            break;
        case 'nonveg-starter':
            pageTitle.textContent = 'Non-Vegetarian Starters';
            pageSubtitle.textContent = 'Savory non-vegetarian appetizers bursting with flavor';
            break;
        case 'veg-main':
            pageTitle.textContent = 'Vegetarian Main Courses';
            pageSubtitle.textContent = 'Discover our delicious vegetarian main courses made with fresh ingredients';
            break;
        case 'nonveg-main':
            pageTitle.textContent = 'Non-Vegetarian Main Courses';
            pageSubtitle.textContent = 'Savor our premium non-vegetarian dishes prepared with authentic flavors';
            break;
        case 'Roti-main':
            pageTitle.textContent = 'Roti';
            pageSubtitle.textContent = 'Explore our range of Indian breads freshly made to complement your meal.';
            break; 
        case 'Rice-main':
            pageTitle.textContent = 'Rice';
            pageSubtitle.textContent = 'Enjoy a variety of aromatic and flavorful rice dishes to satisfy your cravings.';
            break;        
        case 'desserts':
            pageTitle.textContent = 'Sweet Desserts';
            pageSubtitle.textContent = 'End your meal on a sweet note with our delightful desserts';
            break;
        case 'beverages':
            pageTitle.textContent = 'Refreshing Beverages';
            pageSubtitle.textContent = 'Quench your thirst with our selection of hot and cold beverages';
            break;
        case 'Cafe Bites':
            pageTitle.textContent = 'Cafe Bites';
            pageSubtitle.textContent = 'Quick and delicious bites perfect for any time of day';
            break;
        case 'all':
            pageTitle.textContent = 'Our Delicious Food';
            pageSubtitle.textContent = 'Discover our carefully crafted menu featuring fresh ingredients and authentic flavors that will delight your taste buds';
            break;
        default:

            break;
    }
}

function handleCategoryFilter() {
    const categoryBtns = document.querySelectorAll('.category-btn:not(.dropdown .category-btn)');
    
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const category = this.getAttribute('data-category');
            
            if (category) {
                categoryBtns.forEach(b => b.classList.remove('active'));
                
                const dropdownBtns = document.querySelectorAll('.dropdown .category-btn');
                dropdownBtns.forEach(btn => btn.classList.remove('active'));
                
                const dropdownItems = document.querySelectorAll('.dropdown-item');
                dropdownItems.forEach(item => item.classList.remove('active'));
                
                this.classList.add('active');
                
                filterProducts(category);
                
                const starterDropdown = document.getElementById('starterDropdown');
                const mainCourseDropdown = document.getElementById('mainCourseDropdown');
                if (starterDropdown) starterDropdown.classList.remove('active');
                if (mainCourseDropdown) mainCourseDropdown.classList.remove('active');
            }
        });
    });
}

function showAllItems() {
    const allBtns = document.querySelectorAll('.category-btn');
    allBtns.forEach(btn => btn.classList.remove('active'));
    
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    dropdownItems.forEach(item => item.classList.remove('active'));
    
    filterProducts('all');
}

function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    
    if (!cartItemsContainer) return;

    if (cartItems.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        updateTotal();
        return;
    }

    cartItemsContainer.innerHTML = cartItems.map(item => `
        <div class="cart-item">
            <div class="item-details">
                <h4>${item.name}</h4>
                <p class="item-price">₹${item.price}</p>
            </div>
            <div class="item-controls">
                <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                <span class="quantity">${item.quantity}</span>
                <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                <button class="remove-btn" onclick="removeItem(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
            <p class="item-total">₹${item.price * item.quantity}</p>
        </div>
    `).join('');

    updateTotal();
}

function updateQty(id, change) {
    const item = cartItems.find(i => i.id === id);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeItem(id);
        } else {
            renderCart();
            updateCartCount();
        }
    }
}

function removeItem(id) {
    cartItems = cartItems.filter(i => i.id !== id);
    renderCart();
    updateCartCount();
}

function updateTotal() {
    const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.05;
    const total = subtotal + tax;

    const subtotalEl = document.getElementById('subtotal');
    const taxEl = document.getElementById('tax');
    const totalEl = document.getElementById('total');

    if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toFixed(2)}`;
    if (taxEl) taxEl.textContent = `₹${tax.toFixed(2)}`;
    if (totalEl) totalEl.textContent = `₹${total.toFixed(2)}`;
}

function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (!cartCount) return;

    const count = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = count;
    cartCount.style.display = count > 0 ? 'flex' : 'none';
}

function checkout() {
    if (cartItems.length === 0) {
        alert('Your cart is empty!');
        return;
    }
    
    const total = document.getElementById('total').textContent;
    alert(`✅ Proceeding to checkout...\n\nTotal Amount: ${total}\n\nThank you for your order!`);
}

function addToCart(id, name, price) {
    const existingItem = cartItems.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cartItems.push({
            id: id,
            name: name,
            price: price,
            quantity: 1
        });
    }
    
    updateCartCount();
    showNotification(`✅ ${name} added to cart!`);
}

function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: linear-gradient(135deg, #22c55e, #16a34a);
        color: white;
        padding: 1.5rem 2.5rem;
        border-radius: 1rem;
        box-shadow: 0 1rem 2rem rgba(0, 0, 0, 0.2);
        z-index: 10001;
        font-size: 1.6rem;
        font-weight: 500;
        animation: slideInRight 0.3s ease;
    `;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

function showLogin() {
    const loginForm = document.getElementById('login-form-container');
    const signupForm = document.getElementById('signup-form-container');
    const showLoginBtn = document.getElementById('show-login');
    const showSignupBtn = document.getElementById('show-signup');

    if (loginForm) loginForm.classList.add('active');
    if (signupForm) signupForm.classList.remove('active');
    if (showLoginBtn) showLoginBtn.classList.add('active');
    if (showSignupBtn) showSignupBtn.classList.remove('active');
}

function showSignup() {
    const signupForm = document.getElementById('signup-form-container');
    const loginForm = document.getElementById('login-form-container');
    const showSignupBtn = document.getElementById('show-signup');
    const showLoginBtn = document.getElementById('show-login');

    if (signupForm) signupForm.classList.add('active');
    if (loginForm) loginForm.classList.remove('active');
    if (showSignupBtn) showSignupBtn.classList.add('active');
    if (showLoginBtn) showLoginBtn.classList.remove('active');
}

function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (!email || !password) {
        alert('❌ Please fill in all fields!');
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('❌ Please enter a valid email address!');
        return;
    }

    console.log('Login attempt:', { email });
    
    alert(`✅ Login Successful!\n\nWelcome back!\nEmail: ${email}`);
    
    const userModal = document.getElementById('user-modal');
    if (userModal) userModal.classList.remove('active');
    
    e.target.reset();
}

function handleSignup(e) {
    e.preventDefault();
    
    const fullName = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const phone = document.getElementById('signup-phone').value;
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;

    if (!fullName || !email || !phone || !password || !confirmPassword) {
        alert('❌ Please fill in all fields!');
        return;
    }

    if (fullName.trim().length < 3) {
        alert('❌ Name must be at least 3 characters long!');
        return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('❌ Please enter a valid email address!');
        return;
    }

    const phoneRegex = /^\d{10}$/;
    if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
        alert('❌ Please enter a valid 10-digit phone number!');
        return;
    }

    if (password.length < 6) {
        alert('❌ Password must be at least 6 characters long!');
        return;
    }

    if (password !== confirmPassword) {
        alert('❌ Passwords do not match!');
        return;
    }

    console.log('Signup attempt:', { fullName, email, phone });
    
    alert(`✅ Account Created Successfully!\n\nWelcome, ${fullName}!\n\nYou can now login with your credentials.`);
    
    const userModal = document.getElementById('user-modal');
    if (userModal) userModal.classList.remove('active');
    
    e.target.reset();
}

const ratingStars = document.querySelectorAll('.rating-star');
const ratingText = document.getElementById('ratingText');
let selectedRating = 0;

ratingStars.forEach(star => {
    star.addEventListener('click', function() {
        selectedRating = parseInt(this.dataset.rating);
        updateRatingDisplay(selectedRating);
        updateRatingText(selectedRating);
    });

    star.addEventListener('mouseover', function() {
        const hoverRating = parseInt(this.dataset.rating);
        updateRatingDisplay(hoverRating);
    });
});

const ratingStarsContainer = document.getElementById('ratingStars');
if (ratingStarsContainer) {
    ratingStarsContainer.addEventListener('mouseleave', function() {
        updateRatingDisplay(selectedRating);
    });
}

function updateRatingDisplay(rating) {
    ratingStars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

function updateRatingText(rating) {
    const texts = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'];
    if (ratingText) {
        ratingText.textContent = texts[rating] || 'Click to rate';
    }
}

const reviewForm = document.getElementById('reviewForm');
if (reviewForm) {
    reviewForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (selectedRating === 0) {
            alert('Please select a rating before submitting your review.');
            return;
        }

        const formData = new FormData(this);
        const reviewData = {
            name: formData.get('name'),
            email: formData.get('email'),
            rating: selectedRating,
            review: formData.get('review')
        };

        console.log('Review submitted:', reviewData);
        
        alert('Thank you for your review! It will be published after moderation.');
        this.reset();
        selectedRating = 0;
        updateRatingDisplay(0);
        updateRatingText(0);
    });
}

// Review filters
const ratingFilter = document.getElementById('rating-filter');
const sortFilter = document.getElementById('sort-filter');
const searchReviews = document.getElementById('search-reviews');

if (ratingFilter) ratingFilter.addEventListener('change', filterReviews);
if (sortFilter) sortFilter.addEventListener('change', sortReviews);
if (searchReviews) searchReviews.addEventListener('input', searchReviewsFunc);

function filterReviews() {
    const selectedRating = document.getElementById('rating-filter').value;
    const reviewCards = document.querySelectorAll('.review-card');
    
    reviewCards.forEach(card => {
        if (selectedRating === 'all') {
            card.style.display = 'block';
        } else {
            const cardRating = card.querySelectorAll('.review-rating .star:not(.empty)').length;
            card.style.display = cardRating == selectedRating ? 'block' : 'none';
        }
    });
}

function sortReviews() {
    const sortBy = document.getElementById('sort-filter').value;
    const reviewsGrid = document.getElementById('reviewsGrid');
    const reviewCards = Array.from(document.querySelectorAll('.review-card'));
    
    reviewCards.sort((a, b) => {
        switch(sortBy) {
            case 'highest':
                const aRating = a.querySelectorAll('.review-rating .star:not(.empty)').length;
                const bRating = b.querySelectorAll('.review-rating .star:not(.empty)').length;
                return bRating - aRating;
            case 'lowest':
                const aRatingLow = a.querySelectorAll('.review-rating .star:not(.empty)').length;
                const bRatingLow = b.querySelectorAll('.review-rating .star:not(.empty)').length;
                return aRatingLow - bRatingLow;
            default:
                return 0;
        }
    });
    
    if (reviewsGrid) {
        reviewsGrid.innerHTML = '';
        reviewCards.forEach(card => reviewsGrid.appendChild(card));
    }
}

function searchReviewsFunc() {
    const searchTerm = document.getElementById('search-reviews').value.toLowerCase();
    const reviewCards = document.querySelectorAll('.review-card');
    
    reviewCards.forEach(card => {
        const reviewText = card.querySelector('.review-text').textContent.toLowerCase();
        const reviewerName = card.querySelector('.reviewer-details h4').textContent.toLowerCase();
        
        if (reviewText.includes(searchTerm) || reviewerName.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = searchTerm === '' ? 'block' : 'none';
        }
    });
}

// Helpful button functionality
document.querySelectorAll('.helpful-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const currentCount = parseInt(this.textContent.match(/\d+/)[0]);
        this.innerHTML = `👍 Helpful (${currentCount + 1})`;
        this.style.color = '#667eea';
        this.style.borderColor = '#667eea';
    });
});


window.addToCart = addToCart;
window.updateQty = updateQty;
window.removeItem = removeItem;
window.checkout = checkout;
window.showLogin = showLogin;
window.showSignup = showSignup;
window.handleLogin = handleLogin;
window.handleSignup = handleSignup;
window.toggleStarterDropdown = toggleStarterDropdown;
window.toggleDropdown = toggleDropdown;
window.filterCategory = filterCategory;
window.showAllItems = showAllItems;

console.log('✅ Interactive features ready!');