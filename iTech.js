// iTech.js

// Configuration constants
const API_BASE_URL = 'https://api.example.com';

// Error handling
async function fetchData(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error('Network response was not ok');
        return await response.json();
    } catch (error) {
        console.error('Fetch error:', error);
    }
}

// Search/filter functionality
function searchProducts(products, query) {
    return products.filter(product => product.name.toLowerCase().includes(query.toLowerCase()));
}

// Shopping cart functionality
let cart = [];
function addToCart(product) {
    cart.push(product);
    updateCartUI();
}
function updateCartUI() {
    console.log('Cart updated:', cart);
}

// Sorting function
function sortProducts(products, key) {
    return products.sort((a, b) => (a[key] > b[key]) ? 1 : -1);
}

// Accessibility features
function setAccessibilityAttributes(element) {
    element.setAttribute('aria-label', 'Product name');
}

// WhatsApp integration
function shareOnWhatsApp(product) {
    const message = `Check out this product: ${product.name}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`);
}

// Displaying product details
function displayProductDetails(product) {
    console.log('Product details:', product);
}

// Loading state management
function toggleLoadingState(isLoading) {
    const loader = document.getElementById('loader');
    loader.style.display = isLoading ? 'block' : 'none';
}

// Responsive images setup
function setupResponsiveImages(images) {
    images.forEach(image => {
        image.src = `${image.src}?w=600`; // Example for responsive image sizing
    });
}

// Event delegation example
document.addEventListener('click', function(event) {
    if (event.target.matches('.add-to-cart')) {
        const product = event.target.dataset.product;
        addToCart(product);
    }
});

// Initialize application
async function init() {
    toggleLoadingState(true);
    const products = await fetchData(`${API_BASE_URL}/products`);
    toggleLoadingState(false);
    displayProducts(products);
}

init();