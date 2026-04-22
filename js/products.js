// ===== PRODUCTS DATA =====
const PRODUCTS = [
  { id: 1,  name: 'Wireless Noise-Cancelling Headphones', category: 'electronics', price: 2999, original: 4999, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&q=80', badge: 'new' },
  { id: 2,  name: 'Slim Fit Cotton Chinos', category: 'fashion', price: 899, original: 1499, image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&q=80' },
  { id: 3,  name: 'Smart LED Desk Lamp', category: 'home', price: 1299, original: 1799, image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&q=80', badge: 'new' },
  { id: 4,  name: 'Yoga Mat Pro – Non-Slip', category: 'sports', price: 599, original: 999, image: 'https://images.unsplash.com/photo-1601925228086-5bc9048e6f4a?w=400&q=80' },
  { id: 5,  name: 'Hydrating Serum with Vitamin C', category: 'beauty', price: 799, original: 1099, image: 'https://images.unsplash.com/photo-1556229174-5e42a09e45af?w=400&q=80' },
  { id: 6,  name: 'Atomic Habits – James Clear', category: 'books', price: 399, original: 599, image: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&q=80' },
  { id: 7,  name: 'Mechanical Gaming Keyboard', category: 'electronics', price: 3499, original: 4999, image: 'https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=400&q=80', badge: 'new' },
  { id: 8,  name: 'Floral Summer Dress', category: 'fashion', price: 1199, original: 1899, image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=400&q=80' },
  { id: 9,  name: 'Ceramic Pour-Over Coffee Set', category: 'home', price: 1599, original: 2099, image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80' },
  { id: 10, name: 'Resistance Bands Set (5 levels)', category: 'sports', price: 449, original: 699, image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&q=80' },
  { id: 11, name: 'Rose Gold Minimalist Watch', category: 'fashion', price: 4999, original: 7499, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80', badge: 'new' },
  { id: 12, name: 'Deep Sleep Pillow Spray', category: 'beauty', price: 549, original: 799, image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?w=400&q=80' },
];

function formatPrice(p) {
  return '₹' + p.toLocaleString('en-IN');
}

function createProductCard(product, inPage = false) {
  const badgeHtml = product.badge ? `<span class="badge-new">${product.badge.toUpperCase()}</span>` : '';
  const discount = Math.round((1 - product.price / product.original) * 100);
  return `
    <div class="product-card" onclick="viewProduct(${product.id})">
      <img class="product-img" src="${product.image}" alt="${product.name}" loading="lazy"/>
      <div class="product-info">
        <div class="product-category">${product.category} · ${discount}% off</div>
        <div class="product-name">${product.name}${badgeHtml}</div>
        <div class="product-price">
          ${formatPrice(product.price)}
          <span class="original">${formatPrice(product.original)}</span>
        </div>
        <div class="product-actions">
          <button class="btn btn-primary" onclick="event.stopPropagation(); addToCart(${product.id})">
            <i class="fas fa-cart-plus"></i> Add to Cart
          </button>
          <button class="btn btn-outline" onclick="event.stopPropagation(); wishlist(${product.id})">
            <i class="fas fa-heart"></i>
          </button>
        </div>
      </div>
    </div>`;
}

function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  if (!grid) return;
  const featured = PRODUCTS.slice(0, 4);
  grid.innerHTML = featured.map(p => createProductCard(p)).join('');
}

function renderProducts(filter = 'all', search = '') {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  let list = PRODUCTS;
  if (filter !== 'all') list = list.filter(p => p.category === filter);
  if (search) list = list.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  if (list.length === 0) {
    grid.innerHTML = '<div class="no-results"><i class="fas fa-search"></i><p>No products found.</p></div>';
    return;
  }
  grid.innerHTML = list.map(p => createProductCard(p, true)).join('');
}

function viewProduct(id) {
  // In a full app this would go to a product detail page
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  showToast(`Viewing: ${p.name}`, 'default');
}

function wishlist(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (p) showToast(`❤️ ${p.name} added to wishlist!`);
}
