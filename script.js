// Cart State Management
let cartState = [];

// DOM Elements
const cartBtn = document.querySelector('.cart-btn');
const cartOverlay = document.getElementById('cart-overlay');
const cartDrawer = document.getElementById('cart-drawer');
const drawerClose = document.querySelector('.drawer-close');
const cartItemsContainer = document.getElementById('cart-items');
const cartSubtotal = document.getElementById('cart-subtotal');
const cartBadge = document.getElementById('cart-count');
const searchInput = document.getElementById('search');
const productGrid = document.getElementById('product-grid');
const productCards = document.querySelectorAll('.product-card');
const wishlistBtn = document.querySelector('.wishlist-btn');

// Initialize event listeners
function initializeEventListeners() {
  cartBtn.addEventListener('click', openCart);
  drawerClose.addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);
  searchInput.addEventListener('input', handleSearch);
  wishlistBtn.addEventListener('click', toggleHeaderWishlist);

  // Product card buttons
  productCards.forEach(card => {
    const addBtn = card.querySelector('.product-btn');
    const heartBtn = card.querySelector('.wishlist-heart');

    addBtn.addEventListener('click', () => addToCart(card));
    heartBtn.addEventListener('click', () => toggleWishlist(heartBtn));
  });
}

// Cart Management
function addToCart(card) {
  const productId = card.getAttribute('data-product-id');
  const productName = card.getAttribute('data-product-name');
  const productPrice = parseInt(card.getAttribute('data-product-price'));

  const existingItem = cartState.find(item => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cartState.push({
      id: productId,
      name: productName,
      price: productPrice,
      quantity: 1
    });
  }

  updateCartUI();
  openCart();
}

function removeFromCart(productId) {
  cartState = cartState.filter(item => item.id !== productId);
  updateCartUI();
}

function updateQuantity(productId, delta) {
  const item = cartState.find(item => item.id === productId);
  if (item) {
    item.quantity += delta;
    if (item.quantity <= 0) {
      removeFromCart(productId);
    } else {
      updateCartUI();
    }
  }
}

function updateCartUI() {
  // Update badge
  const totalItems = cartState.reduce((sum, item) => sum + item.quantity, 0);
  cartBadge.textContent = totalItems;

  // Render cart items
  renderCartItems();

  // Update subtotal
  const subtotal = cartState.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartSubtotal.textContent = `$${subtotal.toLocaleString()}`;
}

function renderCartItems() {
  cartItemsContainer.innerHTML = '';

  if (cartState.length === 0) {
    cartItemsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #9da3b0; padding: 2rem;">Your bag is empty</p>';
    return;
  }

  cartState.forEach(item => {
    const cartItem = document.createElement('div');
    cartItem.className = 'cart-item';
    cartItem.innerHTML = `
      <div class="cart-item-content">
        <p class="cart-item-name">${item.name}</p>
        <p class="cart-item-price">$${item.price}</p>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="window.updateQuantity('${item.id}', -1)">−</button>
        <span class="qty-display">${item.quantity}</span>
        <button class="qty-btn" onclick="window.updateQuantity('${item.id}', 1)">+</button>
        <button class="remove-btn" onclick="window.removeFromCart('${item.id}')">Remove</button>
      </div>
    `;
    cartItemsContainer.appendChild(cartItem);
  });
}

function openCart() {
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('open');
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('open');
}

// Expose functions to global scope for onclick handlers
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;

// Search Functionality
function handleSearch(e) {
  const query = e.target.value.toLowerCase().trim();

  productCards.forEach(card => {
    const productName = card.getAttribute('data-product-name').toLowerCase();
    const matches = productName.includes(query);

    if (query === '' || matches) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });
}

// Wishlist Functionality
function toggleWishlist(heartBtn) {
  heartBtn.classList.toggle('active');
}

function toggleHeaderWishlist() {
  wishlistBtn.classList.toggle('active');
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeEventListeners);
