document.addEventListener('DOMContentLoaded', function() {
    // Initialize cart functionality
    setupCart();
    setupMobileMenu();
});

function setupCart() {
    const cartBtn = document.getElementById('cart-btn');
    const cartSidebar = document.getElementById('cart-sidebar');
    const closeCartBtn = document.getElementById('close-cart');

    cartBtn.addEventListener('click', () => {
        cartSidebar.classList.add('active');
    });

    closeCartBtn.addEventListener('click', () => {
        cartSidebar.classList.remove('active');
    });
}

function setupMobileMenu() {
    const menuBtn = document.getElementById('menu-btn');
    const navLinks = document.querySelector('.nav-links');

    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}