/* ── Cart State ───────────────────────────────────────────────────────────── */
const Cart = {
  items: [],
  total: 0,
  count: 0,

  async load() {
    if (!Auth.isLoggedIn()) { this.items = []; this.total = 0; this.count = 0; this.renderCart(); return; }
    try {
      const data = await api.getCart();
      this.items = data.items;
      this.total = data.total;
      this.count = data.count;
      this.renderCart();
    } catch { this.items = []; this.renderCart(); }
  },

  async add(productId, qty = 1) {
    if (!Auth.isLoggedIn()) { showToast('Please log in to add items', 'error'); navigate('login'); return; }
    try {
      await api.addToCart(productId, qty);
      await this.load();
      showToast('Added to bag ✓', 'success');
      // flash badge
      const badge = document.getElementById('cartBadge');
      if (badge) { badge.classList.add('pulse'); setTimeout(() => badge.classList.remove('pulse'), 400); }
    } catch (e) { showToast(e.message, 'error'); }
  },

  async update(productId, qty) {
    try {
      await api.updateCart(productId, qty);
      await this.load();
    } catch (e) { showToast(e.message, 'error'); }
  },

  async remove(productId) {
    try {
      await api.removeFromCart(productId);
      await this.load();
      showToast('Removed from bag', 'info');
    } catch (e) { showToast(e.message, 'error'); }
  },

  renderCart() {
    const container = document.getElementById('cartItems');
    const footer    = document.getElementById('cartFooter');
    const badge     = document.getElementById('cartBadge');
    if (!container) return;

    // Update badge
    if (badge) {
      badge.textContent = this.count;
      badge.classList.toggle('hidden', this.count === 0);
    }

    if (!this.items || this.items.length === 0) {
      container.innerHTML = `
        <div class="cart-empty">
          <div class="empty-icon">🛍</div>
          <p>Your bag is empty</p>
          <button class="btn btn-outline mt-2" onclick="toggleCart();navigate('shop')">Browse Products</button>
        </div>`;
      if (footer) footer.classList.add('hidden');
      return;
    }

    container.innerHTML = this.items.map(item => `
      <div class="cart-item">
        <img src="${item.product.image}" alt="${item.product.name}" onerror="this.src='https://via.placeholder.com/72x72?text=LUXE'" />
        <div class="cart-item-info">
          <div class="cart-item-name">${item.product.name}</div>
          <div class="cart-item-price">$${item.product.price.toFixed(2)}</div>
          <div class="cart-item-controls">
            <button class="qty-btn" onclick="Cart.update('${item.productId}',${item.quantity-1})" ${item.quantity<=1?'style="opacity:.4"':''}>−</button>
            <span class="qty-val">${item.quantity}</span>
            <button class="qty-btn" onclick="Cart.update('${item.productId}',${item.quantity+1})">+</button>
            <button class="remove-btn" onclick="Cart.remove('${item.productId}')">✕ Remove</button>
          </div>
        </div>
      </div>`).join('');

    if (footer) {
      footer.classList.remove('hidden');
      const totalEl = document.getElementById('cartTotal');
      if (totalEl) totalEl.textContent = `$${this.total.toFixed(2)}`;
    }
  }
};
