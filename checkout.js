// Checkout functionality
document.addEventListener('DOMContentLoaded', function() {
    loadOrderSummary();
    setupPaymentMethods();
    setupFormValidation();
});

// Load order summary from localStorage
function loadOrderSummary() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const orderItems = document.getElementById('order-items');
    const subtotalElement = document.getElementById('subtotal');
    const taxElement = document.getElementById('tax');
    const grandTotalElement = document.getElementById('grand-total');
    
    let subtotal = 0;
    
    // Clear existing items
    orderItems.innerHTML = '';
    
    if (cart.length === 0) {
        orderItems.innerHTML = '<p>Your cart is empty</p>';
        updateTotals(0, 5.99, 0);
        return;
    }
    
    // Add each item to the order summary
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        orderItem.innerHTML = `
            <div class="item-details">
                <h4>${item.name}</h4>
                <p>Qty: ${item.quantity}</p>
            </div>
            <div class="item-price">$${itemTotal.toFixed(2)}</div>
        `;
        orderItems.appendChild(orderItem);
    });
    
    // Calculate tax (8% example)
    const tax = subtotal * 0.08;
    const shipping = 5.99;
    const grandTotal = subtotal + tax + shipping;
    
    updateTotals(subtotal, shipping, tax, grandTotal);
}

// Update total amounts
function updateTotals(subtotal, shipping, tax, grandTotal) {
    document.getElementById('subtotal').textContent = `$${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = `$${shipping.toFixed(2)}`;
    document.getElementById('tax').textContent = `$${tax.toFixed(2)}`;
    document.getElementById('grand-total').textContent = `$${grandTotal.toFixed(2)}`;
}

// Setup payment method selection
function setupPaymentMethods() {
    const paymentOptions = document.querySelectorAll('.payment-option');
    
    paymentOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from all options
            paymentOptions.forEach(opt => opt.classList.remove('active'));
            
            // Add active class to clicked option
            this.classList.add('active');
            
            // Show corresponding payment form
            const method = this.getAttribute('data-method');
            showPaymentForm(method);
        });
    });
}

// Show the selected payment form
function showPaymentForm(method) {
    // Hide all payment forms
    document.querySelectorAll('.payment-form').forEach(form => {
        form.classList.add('hidden');
    });
    
    // Show selected payment form
    document.getElementById(`${method}-form`).classList.remove('hidden');
}

// Setup form validation
function setupFormValidation() {
    const form = document.getElementById('checkout-form');
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (validateForm()) {
            processOrder();
        }
    });
    
    // Real-time validation for card number
    document.getElementById('card-number').addEventListener('input', function(e) {
        let value = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        let formattedValue = value.match(/.{1,4}/g)?.join(' ');
        e.target.value = formattedValue || value;
    });
    
    // Real-time validation for expiry date
    document.getElementById('expiry-date').addEventListener('input', function(e) {
        let value = e.target.value.replace(/\//g, '').replace(/[^0-9]/gi, '');
        if (value.length >= 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        e.target.value = value;
    });
    
    // Real-time validation for CVV
    document.getElementById('cvv').addEventListener('input', function(e) {
        e.target.value = e.target.value.replace(/[^0-9]/gi, '');
    });
}

// Validate the entire form
function validateForm() {
    const requiredFields = document.querySelectorAll('input[required], select[required]');
    let isValid = true;
    
    requiredFields.forEach(field => {
        field.classList.remove('error');
        
        if (!field.value.trim()) {
            field.classList.add('error');
            isValid = false;
            showError(field, 'This field is required');
        } else {
            // Field-specific validation
            switch(field.id) {
                case 'email':
                    if (!isValidEmail(field.value)) {
                        field.classList.add('error');
                        isValid = false;
                        showError(field, 'Please enter a valid email address');
                    }
                    break;
                case 'card-number':
                    if (!isValidCardNumber(field.value)) {
                        field.classList.add('error');
                        isValid = false;
                        showError(field, 'Please enter a valid card number');
                    }
                    break;
                case 'expiry-date':
                    if (!isValidExpiryDate(field.value)) {
                        field.classList.add('error');
                        isValid = false;
                        showError(field, 'Please enter a valid expiry date (MM/YY)');
                    }
                    break;
                case 'cvv':
                    if (!isValidCVV(field.value)) {
                        field.classList.add('error');
                        isValid = false;
                        showError(field, 'Please enter a valid CVV');
                    }
                    break;
            }
        }
    });
    
    return isValid;
}

// Validation functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidCardNumber(cardNumber) {
    const cleaned = cardNumber.replace(/\s+/g, '');
    return cleaned.length >= 13 && cleaned.length <= 19 && /^\d+$/.test(cleaned);
}

function isValidExpiryDate(expiryDate) {
    const regex = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
    if (!regex.test(expiryDate)) return false;
    
    const [month, year] = expiryDate.split('/');
    const now = new Date();
    const currentYear = now.getFullYear() % 100;
    const currentMonth = now.getMonth() + 1;
    
    if (parseInt(year) < currentYear) return false;
    if (parseInt(year) === currentYear && parseInt(month) < currentMonth) return false;
    
    return true;
}

function isValidCVV(cvv) {
    return cvv.length >= 3 && cvv.length <= 4 && /^\d+$/.test(cvv);
}

// Show error message
function showError(field, message) {
    // Remove existing error message
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Add error message
    const errorElement = document.createElement('div');
    errorElement.className = 'error-message';
    errorElement.style.cssText = `
        color: var(--error-color);
        font-size: 0.8rem;
        margin-top: 0.3rem;
    `;
    errorElement.textContent = message;
    
    field.parentNode.appendChild(errorElement);
}

// Process the order
function processOrder() {
    const loadingOverlay = document.getElementById('loading-overlay');
    const successModal = document.getElementById('success-modal');
    
    // Show loading overlay
    loadingOverlay.classList.remove('hidden');
    
    // Simulate API call delay
    setTimeout(() => {
        // Hide loading overlay
        loadingOverlay.classList.add('hidden');
        
        // Generate random order number
        const orderNumber = 'MIN-' + new Date().getFullYear() + '-' + Math.random().toString(36).substr(2, 6).toUpperCase();
        document.getElementById('order-number').textContent = orderNumber;
        
        // Show success modal
        successModal.classList.remove('hidden');
        
        // Clear cart
        localStorage.removeItem('cart');
        
    }, 2000);
}

// Add CSS for error states
const errorStyles = document.createElement('style');
errorStyles.textContent = `
    .error {
        border-color: var(--error-color) !important;
        box-shadow: 0 0 0 2px rgba(231, 76, 60, 0.1) !important;
    }
`;
document.head.appendChild(errorStyles);