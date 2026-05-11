// ========== FOOD DATABASE ==========
const foodDatabase = [
    { id: 1, name: "Margherita Pizza", category: "pizza", price: 12.99, rating: 4.5, image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=400&h=300&fit=crop", featured: true },
    { id: 2, name: "Pepperoni Feast", category: "pizza", price: 15.99, rating: 4.8, image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400&h=300&fit=crop", featured: true },
    { id: 3, name: "Classic Cheeseburger", category: "burger", price: 10.99, rating: 4.7, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop", featured: true },
    { id: 4, name: "Double Smash Burger", category: "burger", price: 13.99, rating: 4.9, image: "https://images.unsplash.com/photo-1553979459-d2229ba7433a?w=400&h=300&fit=crop", featured: false },
    { id: 5, name: "French Fries", category: "fastfood", price: 4.99, rating: 4.3, image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop", featured: true },
    { id: 6, name: "Chicken Wings", category: "fastfood", price: 8.99, rating: 4.6, image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=400&h=300&fit=crop", featured: false },
    { id: 7, name: "Coca Cola", category: "drinks", price: 2.99, rating: 4.4, image: "https://images.unsplash.com/photo-1554866585-cd94860790a6?w=400&h=300&fit=crop", featured: false },
    { id: 8, name: "Milkshake", category: "drinks", price: 5.99, rating: 4.7, image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&h=300&fit=crop", featured: true },
    { id: 9, name: "Chocolate Lava Cake", category: "desserts", price: 6.99, rating: 4.9, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop", featured: true },
    { id: 10, name: "Cheesecake", category: "desserts", price: 7.99, rating: 4.8, image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&h=300&fit=crop", featured: false }
];

let cart = JSON.parse(localStorage.getItem('cart')) || [];
let currentCategory = 'all';
let searchQuery = '';

// ========== UTILITIES ==========
function showToast(message) {
    const toast = document.getElementById('toastMessage');
    toast.textContent = message;
    toast.style.display = 'block';
    setTimeout(() => toast.style.display = 'none', 2500);
}

function updateCartUI() {
    localStorage.setItem('cart', JSON.stringify(cart));
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElem = document.getElementById('cartCountNav');
    if (cartCountElem) cartCountElem.textContent = count;
    renderCartDynamic();
    updateCheckoutSummary();
}

function addToCart(productId) {
    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
        existingItem.quantity += 1;
        showToast(`Added another ${existingItem.name} to cart!`);
    } else {
        const product = foodDatabase.find(f => f.id === productId);
        cart.push({ ...product, quantity: 1 });
        showToast(`${product.name} added to cart!`);
    }
    updateCartUI();
}

// ========== DYNAMIC CART RENDER ==========
function renderCartDynamic() {
    const container = document.getElementById('cartDynamicContent');
    if (!container) return;
    
    if (cart.length === 0) {
        // EMPTY CART - CENTERED LAYOUT
        container.innerHTML = `
            <div class="cart-empty-centered">
                <i class="fas fa-shopping-bag"></i>
                <h3>Your cart is empty</h3>
                <p>Looks like you haven't added any items yet</p>
                <button class="btn-secondary" onclick="document.getElementById('menu').scrollIntoView({behavior:'smooth'})">
                    <i class="fas fa-utensils"></i> Browse Menu
                </button>
            </div>
        `;
    } else {
        // CART WITH ITEMS - LEFT (Cart Items) + RIGHT (Order Summary)
        const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
        const tax = subtotal * 0.1;
        const deliveryFee = 2.99;
        const total = subtotal + deliveryFee + tax;
        
        container.innerHTML = `
            <div class="cart-with-items">
                <!-- LEFT SIDE: Cart Items -->
                <div class="cart-items-section">
                    <div class="cart-header">
                        <span>Product</span>
                        <span>Quantity</span>
                        <span>Subtotal</span>
                        <span></span>
                    </div>
                    <div class="cart-items-list">
                        ${cart.map((item, idx) => `
                            <div class="cart-item">
                                <div class="cart-item-info">
                                    <img src="${item.image}" class="cart-item-img" alt="${item.name}" onerror="this.src='https://placehold.co/70x70/ff6b35/white?text=${item.name.charAt(0)}'">
                                    <div class="cart-item-details">
                                        <h4>${item.name}</h4>
                                        <div class="item-price">$${item.price.toFixed(2)}</div>
                                    </div>
                                </div>
                                <div class="cart-item-quantity">
                                    <button class="quantity-btn qty-decr" data-idx="${idx}">−</button>
                                    <span class="quantity-value">${item.quantity}</span>
                                    <button class="quantity-btn qty-incr" data-idx="${idx}">+</button>
                                </div>
                                <div class="cart-item-total">$${(item.price * item.quantity).toFixed(2)}</div>
                                <div class="remove-item" data-idx="${idx}">
                                    <i class="fas fa-trash-alt"></i>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <!-- RIGHT SIDE: Order Summary -->
                <div class="order-summary-section">
                    <h3><i class="fas fa-receipt"></i> Order Summary</h3>
                    <div class="summary-row">
                        <span>Subtotal</span>
                        <span>$${subtotal.toFixed(2)}</span>
                    </div>
                    <div class="summary-row">
                        <span>Delivery Fee</span>
                        <span>$${deliveryFee.toFixed(2)}</span>
                    </div>
                    <div class="summary-row">
                        <span>Tax (10%)</span>
                        <span>$${tax.toFixed(2)}</span>
                    </div>
                    <div class="summary-row total">
                        <span>Total</span>
                        <span>$${total.toFixed(2)}</span>
                    </div>
                    <button class="btn-primary" id="proceedToCheckoutBtn">
                        Proceed to Checkout <i class="fas fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        `;
        
        // Add event listeners for quantity buttons
        document.querySelectorAll('.qty-incr').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.idx);
                cart[idx].quantity++;
                updateCartUI();
            });
        });
        
        document.querySelectorAll('.qty-decr').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.idx);
                if (cart[idx].quantity > 1) {
                    cart[idx].quantity--;
                } else {
                    cart.splice(idx, 1);
                }
                updateCartUI();
            });
        });
        
        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.dataset.idx);
                cart.splice(idx, 1);
                updateCartUI();
                showToast('Item removed from cart');
            });
        });
        
        const proceedBtn = document.getElementById('proceedToCheckoutBtn');
        if (proceedBtn) {
            proceedBtn.addEventListener('click', () => {
                if (cart.length > 0) {
                    document.getElementById('checkout').scrollIntoView({ behavior: 'smooth' });
                } else {
                    showToast('Your cart is empty!');
                }
            });
        }
    }
}

// ========== RENDER FUNCTIONS ==========
function renderFeaturedGrid() {
    const featured = foodDatabase.filter(f => f.featured === true);
    const grid = document.getElementById('featuredGrid');
    if (!grid) return;
    
    grid.innerHTML = featured.map(food => `
        <div class="food-card">
            <img src="${food.image}" class="food-img" alt="${food.name}" onerror="this.src='https://placehold.co/400x300/ff6b35/white?text=${food.name}'">
            <div class="food-info">
                <div class="food-name">${food.name}</div>
                <div class="rating">${'★'.repeat(Math.floor(food.rating))}${food.rating % 1 ? '½' : ''} (${food.rating})</div>
                <div class="price">$${food.price.toFixed(2)}</div>
                <button class="add-to-cart-featured" data-id="${food.id}">🍽️ Add to Cart</button>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('.add-to-cart-featured').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            addToCart(id);
        });
    });
}

function renderMenu() {
    const grid = document.getElementById('menuGrid');
    if (!grid) return;
    
    let filtered = foodDatabase.filter(f => currentCategory === 'all' || f.category === currentCategory);
    if (searchQuery) {
        filtered = filtered.filter(f => f.name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    
    if (filtered.length === 0) {
        grid.innerHTML = '<div style="text-align:center;padding:3rem;grid-column:1/-1;">No items found 😢</div>';
        return;
    }
    
    grid.innerHTML = filtered.map(food => `
        <div class="food-card">
            <img src="${food.image}" class="food-img" alt="${food.name}" onerror="this.src='https://placehold.co/400x300/ff6b35/white?text=${food.name}'">
            <div class="food-info">
                <div class="food-name">${food.name}</div>
                <div class="rating">${'★'.repeat(Math.floor(food.rating))}${food.rating % 1 ? '½' : ''} (${food.rating})</div>
                <div class="price">$${food.price.toFixed(2)}</div>
                <button class="add-to-cart" data-id="${food.id}">🛒 Add to Cart</button>
            </div>
        </div>
    `).join('');
    
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.dataset.id);
            addToCart(id);
        });
    });
}

function updateCheckoutSummary() {
    const subtotal = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const total = subtotal + 2.99 + subtotal * 0.1;
    const summaryDiv = document.getElementById('checkoutDetails');
    
    if (summaryDiv && cart.length > 0) {
        summaryDiv.innerHTML = `
            <div class="order-items-summary">
                ${cart.map(item => `
                    <div class="order-item-row">
                        <span>${item.name} x${item.quantity}</span>
                        <span>$${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                `).join('')}
            </div>
            <div class="order-total">
                <div class="order-total-row">
                    <span>Total</span>
                    <span>$${total.toFixed(2)}</span>
                </div>
            </div>
        `;
    } else if (summaryDiv) {
        summaryDiv.innerHTML = `<p style="text-align:center; color: var(--text-secondary);">Your cart is empty</p>`;
    }
}

function renderCheckoutPage() {
    const grid = document.getElementById('checkoutGrid');
    if (!grid) return;
    
    grid.innerHTML = `
        <div class="checkout-form-container">
            <form id="checkoutForm">
                <div class="form-section">
                    <h3><i class="fas fa-user"></i> Personal Information</h3>
                    <div class="form-row">
                        <div class="form-group">
                            <label>Full Name *</label>
                            <input type="text" id="fullName" placeholder="John Doe" required>
                        </div>
                        <div class="form-group">
                            <label>Email *</label>
                            <input type="email" id="email" placeholder="john@example.com" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label>Phone Number *</label>
                        <input type="tel" id="phone" placeholder="+1 234 567 8900" required>
                    </div>
                </div>
                
                <div class="form-section">
                    <h3><i class="fas fa-map-marker-alt"></i> Delivery Address</h3>
                    <div class="form-group">
                        <label>Street Address *</label>
                        <textarea id="address" rows="2" placeholder="Enter your full address" required></textarea>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>City</label>
                            <input type="text" id="city" placeholder="New York">
                        </div>
                        <div class="form-group">
                            <label>Zip Code</label>
                            <input type="text" id="zip" placeholder="10001">
                        </div>
                    </div>
                </div>
                
                <div class="form-section">
                    <h3><i class="fas fa-credit-card"></i> Payment Method</h3>
                    <div class="payment-methods">
                        <label class="payment-option">
                            <input type="radio" name="payment" value="Credit Card" checked>
                            <span><i class="fab fa-cc-visa"></i> Credit Card</span>
                        </label>
                        <label class="payment-option">
                            <input type="radio" name="payment" value="PayPal">
                            <span><i class="fab fa-paypal"></i> PayPal</span>
                        </label>
                        <label class="payment-option">
                            <input type="radio" name="payment" value="Cash on Delivery">
                            <span><i class="fas fa-money-bill-wave"></i> Cash on Delivery</span>
                        </label>
                    </div>
                </div>
                
                <button type="submit" class="btn-primary">Place Order <i class="fas fa-check"></i></button>
            </form>
        </div>
        <div class="order-summary-sidebar">
            <h3>Your Order</h3>
            <div id="checkoutDetails"></div>
            <small style="display: block; margin-top: 1rem; text-align: center; color: var(--text-secondary);">
                <i class="fas fa-clock"></i> Estimated delivery: 20-30 min
            </small>
        </div>
    `;
    
    updateCheckoutSummary();
    
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.onsubmit = (e) => {
            e.preventDefault();
            if (cart.length === 0) {
                showToast('Cart is empty! Add items before checkout.');
                return;
            }
            const fullName = document.getElementById('fullName')?.value;
            if (!fullName) {
                showToast('Please fill in your name');
                return;
            }
            alert(`🎉 Thank you ${fullName}! Your order has been placed successfully!\n\nYour food will arrive in 20-30 minutes!`);
            cart = [];
            updateCartUI();
            checkoutForm.reset();
            showToast('Order placed successfully! 🎉');
            document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
        };
    }
}

// ========== EVENT HANDLERS ==========
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) preloader.style.display = 'none';
    }, 800);
    
    renderFeaturedGrid();
    renderMenu();
    renderCartDynamic();
    renderCheckoutPage();
    updateCartUI();
    
    // Category filters
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            renderMenu();
        });
    });
    
    // Search functionality
    const searchBtn = document.getElementById('globalSearchBtn');
    const searchInput = document.getElementById('globalSearchInput');
    const performSearch = () => {
        searchQuery = searchInput.value.trim();
        renderMenu();
    };
    if (searchBtn) searchBtn.addEventListener('click', performSearch);
    if (searchInput) searchInput.addEventListener('keypress', (e) => e.key === 'Enter' && performSearch());
    
    // Theme toggle
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            const isDark = document.body.getAttribute('data-theme') === 'dark';
            document.body.setAttribute('data-theme', isDark ? 'light' : 'dark');
            localStorage.setItem('theme', isDark ? 'light' : 'dark');
        });
    }
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) document.body.setAttribute('data-theme', savedTheme);
    
    // Cart icon click
    const cartIcon = document.getElementById('cartIconBtn');
    if (cartIcon) {
        cartIcon.addEventListener('click', () => {
            document.getElementById('cart').scrollIntoView({ behavior: 'smooth' });
        });
    }
    
    // Hamburger menu
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.style.display = navLinks.style.display === 'flex' ? 'none' : 'flex';
        });
    }
    
    console.log("FlavorHaven is ready! 🍕");
});