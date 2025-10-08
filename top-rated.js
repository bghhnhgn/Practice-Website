// Top Rated Products Data
const topRatedProducts = [
    {
        id: 1,
        name: "Minimalist Watch",
        price: 249.99,
        image: "⌚",
        rating: 4.9,
        reviews: 127,
        description: "Elegant timepiece with premium materials",
        badge: "Bestseller",
        category: "accessories"
    },
    {
        id: 2,
        name: "Organic Cotton Shirt",
        price: 89.99,
        image: "👕",
        rating: 4.8,
        reviews: 89,
        description: "100% organic cotton, comfortable fit",
        badge: "Top Rated",
        category: "clothing"
    },
    {
        id: 6,
        name: "Minimalist Lamp",
        price: 129.99,
        image: "💡",
        rating: 4.7,
        reviews: 64,
        description: "Modern lighting with adjustable brightness",
        badge: "Editor's Choice",
        category: "home"
    },
    {
        id: 3,
        name: "Ceramic Coffee Mug",
        price: 34.99,
        image: "☕",
        rating: 4.6,
        reviews: 203,
        description: "Handcrafted ceramic, heat-resistant",
        badge: "Customer Favorite",
        category: "kitchen"
    },
    {
        id: 4,
        name: "Wooden Desk Organizer",
        price: 59.99,
        image: "📦",
        rating: 4.5,
        reviews: 47,
        description: "Sustainable wood, perfect for workspace",
        badge: "Eco-Friendly",
        category: "office"
    },
    {
        id: 5,
        name: "Leather Notebook",
        price: 42.99,
        image: "📓",
        rating: 4.4,
        reviews: 92,
        description: "Genuine leather cover, refillable pages",
        badge: "Popular",
        category: "stationery"
    }
];

// Cart functionality
let cart = [];
let cartTotal = 0;

// DOM Elements
const topRatedGrid = document.getElementById('top-rated-grid');
const cartSidebar = document.getElementById('cart-sidebar');
const cartItems = document.getElementById('cart-items');
const cartTotalPrice = document.getElementById('cart-total-price');
const cartCount = document.querySelector('.cart-count');
const cartBtn = document.getElementById('cart-btn');
const closeCart = document.getElementById('close-cart');
const overlay = document.getElementById('overlay');
const filterButtons = document.querySelectorAll('.filter-btn');

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    // Check if dropdown elements exist before setting up
    const customDropdown = document.getElementById('custom-dropdown');
    
    if (customDropdown) {
        setupDropdown();
    } else {
        console.error('Custom dropdown element not found!');
        // Fallback to native select if custom dropdown doesn't exist
        setupNativeSelect();
    }
    
    displayTopRatedProducts(topRatedProducts);
    setupEventListeners();
    loadCartFromStorage();
});

// Setup dropdown functionality
function setupDropdown() {
    const customDropdown = document.getElementById('custom-dropdown');
    const dropdownSelected = customDropdown.querySelector('.dropdown-selected');
    const dropdownOptions = customDropdown.querySelector('.dropdown-options');
    const options = customDropdown.querySelectorAll('.dropdown-option');
    const selectedText = dropdownSelected.querySelector('span');

    // Toggle dropdown
    dropdownSelected.addEventListener('click', (e) => {
        e.stopPropagation();
        customDropdown.classList.toggle('active');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!customDropdown.contains(e.target)) {
            customDropdown.classList.remove('active');
        }
    });

    // Handle option selection
    options.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            
            // Remove active class from all options
            options.forEach(opt => opt.classList.remove('active'));
            
            // Add active class to selected option
            option.classList.add('active');
            
            // Update selected text
            selectedText.textContent = option.querySelector('span').textContent;
            
            // Close dropdown
            customDropdown.classList.remove('active');
            
            // Sort products
            const sortValue = option.getAttribute('data-value');
            sortProducts(sortValue);
        });
    });

    // Prevent dropdown from closing when clicking on options
    dropdownOptions.addEventListener('click', (e) => {
        e.stopPropagation();
    });
}

// Fallback for native select element
function setupNativeSelect() {
    const sortSelect = document.getElementById('sort-by');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            sortProducts(e.target.value);
        });
    }
}

// Display top rated products
function displayTopRatedProducts(products) {
    if (!topRatedGrid) {
        console.error('Top rated grid element not found!');
        return;
    }
    
    topRatedGrid.innerHTML = '';
    
    products.forEach(product => {
        const stars = generateStarRating(product.rating);
        
        const productCard = document.createElement('div');
        productCard.className = 'top-rated-card';
        productCard.innerHTML = `
            <div class="top-rated-badge">${product.badge}</div>
            <div class="product-image">
                ${product.image}
                <div class="product-rating">
                    <span class="star">⭐</span> ${product.rating}
                </div>
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <p class="review-count">${product.reviews} reviews</p>
                ${stars}
                <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
            </div>
        `;
        topRatedGrid.appendChild(productCard);
    });
}

// Generate star rating display
function generateStarRating(rating) {
    const fullStars = Math.floor(rating);
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '<span class="star">⭐</span>';
    }
    
    // Add half star if needed
    if (rating % 1 >= 0.5) {
        stars += '<span class="star">⭐</span>';
    }
    
    return `<div class="star-rating">${stars}</div>`;
}

// Setup event listeners
function setupEventListeners() {
    // Add to cart buttons
    if (topRatedGrid) {
        topRatedGrid.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart')) {
                const productId = parseInt(e.target.getAttribute('data-id'));
                addToCart(productId);
            }
        });
    }
    
    // Cart toggle
    if (cartBtn) cartBtn.addEventListener('click', toggleCart);
    if (closeCart) closeCart.addEventListener('click', toggleCart);
    if (overlay) overlay.addEventListener('click', toggleCart);
    
    // Filter buttons
    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                const filter = button.getAttribute('data-filter');
                filterProducts(filter);
            });
        });
    }
    
    // Checkout button
    setupCheckoutButton();
}

// Filter products by rating
function filterProducts(filter) {
    let filteredProducts = [...topRatedProducts];
    
    switch(filter) {
        case '4.5':
            filteredProducts = topRatedProducts.filter(p => p.rating >= 4.5);
            break;
        case '4.0':
            filteredProducts = topRatedProducts.filter(p => p.rating >= 4.0);
            break;
        case 'bestseller':
            filteredProducts = topRatedProducts.filter(p => p.badge === 'Bestseller');
            break;
        default:
            filteredProducts = topRatedProducts;
    }
    
    displayTopRatedProducts(filteredProducts);
}

// Sort products - SINGLE DEFINITION (removed duplicate)
function sortProducts(sortBy) {
    let sortedProducts = [...topRatedProducts];
    
    switch(sortBy) {
        case 'rating':
            sortedProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'popular':
            sortedProducts.sort((a, b) => b.reviews - a.reviews);
            break;
        case 'price-high':
            sortedProducts.sort((a, b) => b.price - a.price);
            break;
        case 'price-low':
            sortedProducts.sort((a, b) => a.price - b.price);
            break;
        default:
            // Default sorting by rating
            sortedProducts.sort((a, b) => b.rating - a.rating);
    }
    
    displayTopRatedProducts(sortedProducts);
}

// Add product to cart
function addToCart(productId) {
    const product = topRatedProducts.find(p => p.id === productId);
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCart();
    showAddToCartAnimation();
    saveCartToStorage();
}

// Update cart display
function updateCart() {
    if (!cartItems) return;
    
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
    } else {
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-image">${item.image}</div>
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
                </div>
                <button class="cart-item-remove" data-id="${item.id}">🗑️</button>
            `;
            cartItems.appendChild(cartItem);
        });
        
        document.querySelectorAll('.cart-item-remove').forEach(button => {
            button.addEventListener('click', (e) => {
                const productId = parseInt(e.target.getAttribute('data-id'));
                removeFromCart(productId);
            });
        });
    }
    
    cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    if (cartTotalPrice) cartTotalPrice.textContent = cartTotal.toFixed(2);
    
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    if (cartCount) cartCount.textContent = totalItems;
    
    setupCheckoutButton();
}

// Remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
    saveCartToStorage();
}

// Toggle cart sidebar
function toggleCart() {
    if (!cartSidebar || !overlay) return;
    
    cartSidebar.classList.toggle('active');
    overlay.classList.toggle('active');
    document.body.style.overflow = cartSidebar.classList.contains('active') ? 'hidden' : 'auto';
}

// Setup checkout button
function setupCheckoutButton() {
    const checkoutBtn = document.querySelector('.checkout-btn');
    
    if (checkoutBtn) {
        checkoutBtn.onclick = function(e) {
            e.preventDefault();
            localStorage.setItem('cart', JSON.stringify(cart));
            window.location.href = 'checkout.html';
        };
    }
}

// Show add to cart animation
function showAddToCartAnimation() {
    const animation = document.createElement('div');
    animation.textContent = '✓ Added to cart';
    animation.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: var(--primary-color);
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        z-index: 3000;
        animation: slideIn 0.3s ease, slideOut 0.3s ease 1.7s;
    `;
    
    document.body.appendChild(animation);
    
    setTimeout(() => {
        if (document.body.contains(animation)) {
            document.body.removeChild(animation);
        }
    }, 2000);
}

// Save/Load cart from localStorage
function saveCartToStorage() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCart();
    }
}

// Add CSS for animations and dropdown
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .star-rating {
        margin: 0.5rem 0;
    }
    
    .empty-cart {
        text-align: center;
        color: var(--text-light);
        padding: 2rem;
    }
    
    /* Custom Dropdown Styles */
    .custom-dropdown {
        position: relative;
        min-width: 220px;
    }

    .dropdown-selected {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.8rem 1.5rem;
        border: 2px solid #e0e0e0;
        border-radius: 8px;
        background: var(--white);
        cursor: pointer;
        transition: var(--transition);
        font-weight: 500;
        color: var(--text-dark);
    }

    .dropdown-selected:hover {
        border-color: var(--accent-color);
        box-shadow: 0 4px 8px rgba(212, 165, 116, 0.15);
    }

    .dropdown-selected svg {
        transition: transform 0.3s ease;
    }

    .custom-dropdown.active .dropdown-selected svg {
        transform: rotate(180deg);
    }

    .dropdown-options {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: var(--white);
        border: 2px solid #e0e0e0;
        border-radius: 8px;
        margin-top: 0.5rem;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        opacity: 0;
        visibility: hidden;
        transform: translateY(-10px);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        z-index: 1000;
    }

    .custom-dropdown.active .dropdown-options {
        opacity: 1;
        visibility: visible;
        transform: translateY(0);
    }

    .dropdown-option {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.8rem 1.5rem;
        cursor: pointer;
        transition: var(--transition);
        border-bottom: 1px solid #f5f5f5;
    }

    .dropdown-option:last-child {
        border-bottom: none;
    }

    .dropdown-option:hover {
        background: rgba(44, 85, 48, 0.05);
        color: var(--primary-color);
    }

    .dropdown-option.active {
        background: var(--primary-color);
        color: var(--white);
    }

    .dropdown-option svg {
        opacity: 0.7;
    }

    .dropdown-option:hover svg,
    .dropdown-option.active svg {
        opacity: 1;
    }

    /* Dropdown icon styling */
    .dropdown-option svg {
        width: 16px;
        height: 16px;
    }
`;
document.head.appendChild(style);