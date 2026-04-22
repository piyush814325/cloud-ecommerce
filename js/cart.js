// ===== CART SYSTEM =====
const CART_KEY = 'shopcloud_cart';

function getCart() {
  return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function addToCart(productId) {
  const cart = getCart();
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;

  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart(cart);
  updateCartCount();
  showToast(`✅ ${product.name} added to cart!`, 'success');
}

function removeFromCart(productId) {
  let cart = getCart().filter(item => item.id !== productId);
  saveCart(cart);
  updateCartCount();
  renderCartPage();
}

function updateQty(productId, delta) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  saveCart(cart);
  renderCartPage();
}

function updateCartCount() {
  const cart = getCart();
  const total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll('#cartCount').forEach(el => el.textContent = total);
}

function getCartTotal() {
  const cart = getCart();
  return cart.reduce((sum, item) => {
    const p = PRODUCTS.find(x => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  }, 0);
}

function renderCartPage() {
  const container = document.getElementById('cartItems');
  const summaryEl = document.getElementById('cartSummary');
  if (!container) return;

  const cart = getCart();
  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-cart">
        <i class="fas fa-shopping-cart"></i>
        <h3>Your cart is empty</h3>
        <p>Browse our products and add something you like!</p>
        <a href="products.html" class="btn btn-primary btn-lg">Shop Now</a>
      </div>`;
    if (summaryEl) summaryEl.style.display = 'none';
    return;
  }

  if (summaryEl) summaryEl.style.display = 'block';

  container.innerHTML = cart.map(item => {
    const p = PRODUCTS.find(x => x.id === item.id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <img src="${p.image}" alt="${p.name}" class="cart-item-img"/>
        <div class="cart-item-info">
          <div class="cart-item-cat">${p.category}</div>
          <div class="cart-item-name">${p.name}</div>
          <div class="cart-item-price">${formatPrice(p.price)}</div>
        </div>
        <div class="cart-item-actions">
          <div class="qty-control">
            <button onclick="updateQty(${p.id}, -1)"><i class="fas fa-minus"></i></button>
            <span>${item.qty}</span>
            <button onclick="updateQty(${p.id}, 1)"><i class="fas fa-plus"></i></button>
          </div>
          <div class="cart-item-subtotal">${formatPrice(p.price * item.qty)}</div>
          <button class="remove-btn" onclick="removeFromCart(${p.id})"><i class="fas fa-trash"></i></button>
        </div>
      </div>`;
  }).join('');

  // Summary
  const subtotal = getCartTotal();
  const shipping = subtotal > 500 ? 0 : 99;
  const total = subtotal + shipping;
  document.getElementById('subtotalAmt').textContent = formatPrice(subtotal);
  document.getElementById('shippingAmt').textContent = shipping === 0 ? 'FREE' : formatPrice(shipping);
  document.getElementById('totalAmt').textContent = formatPrice(total);
  updateCartCount();
}

function checkout() {
  const user = getCurrentUser();
  if (!user) {
    showToast('Please login to checkout', 'error');
    setTimeout(() => window.location.href = 'login.html', 1000);
    return;
  }
  showToast('🎉 Order placed successfully!', 'success');
  saveCart([]);
  setTimeout(() => {
    renderCartPage();
    updateCartCount();
  }, 1000);
}
