// Search Functionality
const searchIcon = document.querySelector('#search-btn');
const searchOverlay = document.querySelector('.search-overlay');
const closeSearchBtn = document.querySelector('.close-search');
const searchInput = document.querySelector('.search-input');
const searchResults = document.querySelector('.search-results');

// Product data (replace with your actual product data)
const products = [
    { name: 'Plant 1', price: 29.99, image: 'images/plant1.jpg', category: 'Indoor' },
    { name: 'Plant 2', price: 39.99, image: 'images/plant2.jpg', category: 'Outdoor' },
    // Add more products as needed
];

// Toggle search overlay
function toggleSearchOverlay() {
    searchOverlay.classList.toggle('active');
    if (searchOverlay.classList.contains('active')) {
        searchInput.focus();
    }
}

// Close search overlay
function closeSearchOverlay() {
    searchOverlay.classList.remove('active');
    searchInput.value = '';
    searchResults.innerHTML = '';
}

// Search products
function searchProducts(query) {
    if (!query.trim()) {
        searchResults.innerHTML = '';
        return;
    }

    const filteredProducts = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
    );

    displaySearchResults(filteredProducts);
}

// Display search results
function displaySearchResults(results) {
    if (results.length === 0) {
        searchResults.innerHTML = '<p class="no-results">No products found</p>';
        return;
    }

    const resultsHTML = results.map(product => `
        <div class="search-result-item">
            <img src="${product.image}" alt="${product.name}">
            <div class="result-info">
                <h3>${product.name}</h3>
                <p class="category">${product.category}</p>
                <p class="price">$${product.price.toFixed(2)}</p>
            </div>
        </div>
    `).join('');

    searchResults.innerHTML = resultsHTML;
}

// Event Listeners
searchIcon.addEventListener('click', toggleSearchOverlay);
closeSearchBtn.addEventListener('click', closeSearchOverlay);

// Close overlay on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeSearchOverlay();
    }
});

// Search on input
let debounceTimer;
searchInput.addEventListener('input', (e) => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
        searchProducts(e.target.value);
    }, 300);
});