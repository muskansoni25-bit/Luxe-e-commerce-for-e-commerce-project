/* ══════════════════════════════════════════════════════════════════════════
   PAGES — All page render functions
   ══════════════════════════════════════════════════════════════════════════ */

/* ── Helpers ─────────────────────────────────────────────────────────────── */
const stars = (r) => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));

const productCard = (p) => {
  const disc = p.originalPrice > p.price ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
  const wishlisted = wishlist.has(p.id);
  return `
    <div class="product-card" onclick="navigate('product','${p.id}')">
      <div class="product-image-wrap">
        <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='https://via.placeholder.com/400x300?text=LUXE'" />
        ${p.badge ? `<div class="product-badge ${p.badge==='Sale'?'badge-sale':p.badge==='New'?'badge-new':''}">${p.badge}</div>` : ''}
        <button class="wishlist-btn ${wishlisted?'liked':''}" onclick="event.stopPropagation();toggleWishlist('${p.id}',this)" title="Wishlist">
          ${wishlisted ? '♥' : '♡'}
        </button>
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          <span class="stars">${stars(p.rating)}</span>
          <span class="rating-count">(${p.reviewCount})</span>
        </div>
        <div class="product-price">
          <span class="price-current">$${p.price.toFixed(2)}</span>
          ${disc ? `<span class="price-original">$${p.originalPrice.toFixed(2)}</span><span class="price-discount">-${disc}%</span>` : ''}
        </div>
        <div class="product-actions">
          <button class="btn btn-primary" onclick="event.stopPropagation();Cart.add('${p.id}')">Add to Bag</button>
          <button class="btn btn-outline" onclick="event.stopPropagation();navigate('product','${p.id}')">Details</button>
        </div>
      </div>
    </div>`;
};

/* ── HOME ──────────────────────────────────────────────────────────────── */
async function renderHome() {
  const app = document.getElementById('app');
  app.innerHTML = `<div class="loading">Loading</div>`;

  const [featuredRes, categoriesRes] = await Promise.all([
    api.getFeatured().catch(() => []),
    api.getCategories().catch(() => [])
  ]);

  const catIcons = { 'Electronics':'⚡','Fashion':'👗','Home & Office':'🏠','Kitchen':'☕','Sports':'🏃','Beauty':'💄' };

  app.innerHTML = `
    <!-- HERO -->
    <section class="hero">
      <div class="hero-content">
        <div class="hero-eyebrow">New Collection 2024</div>
        <h1>Curated <em>for the</em><br>Discerning<br>Shopper</h1>
        <p class="hero-desc">Premium products, thoughtfully selected. From cutting-edge electronics to artisan home goods — everything you need, nothing you don't.</p>
        <div class="hero-cta">
          <button class="btn btn-primary" onclick="navigate('shop')" style="padding:1rem 2.5rem;font-size:0.95rem">Explore Collection</button>
          <button class="btn btn-ghost" onclick="navigate('about')">Our Story →</button>
        </div>
        <div class="hero-stats">
          <div><div class="stat-value">12K+</div><div class="stat-label">Happy Customers</div></div>
          <div><div class="stat-value">500+</div><div class="stat-label">Premium Products</div></div>
          <div><div class="stat-value">4.9★</div><div class="stat-label">Average Rating</div></div>
        </div>
      </div>
      <div class="hero-visual">
        <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&q=85" alt="Luxury Shopping" class="hero-image" />
        <div class="hero-tag">✦ Free shipping over $50</div>
      </div>
    </section>

    <!-- CATEGORIES BAR -->
    <div class="categories-bar">
      <div class="categories-scroll">
        ${categoriesRes.map(c => `
          <div class="cat-chip" onclick="navigate('shop','${c.name}')">
            <span class="cat-icon">${catIcons[c.name]||'🛍'}</span>
            <span class="cat-name">${c.name}</span>
            <span class="cat-count">${c.count} items</span>
          </div>`).join('')}
      </div>
    </div>

    <!-- FEATURED PRODUCTS -->
    <section class="products-section">
      <div class="container">
        <div class="products-header">
          <div>
            <div class="section-label">Handpicked for you</div>
            <h2 class="section-title">Featured Products</h2>
          </div>
          <button class="btn btn-outline" onclick="navigate('shop')">View All →</button>
        </div>
        <div class="product-grid">
          ${featuredRes.map((p, i) => `<div class="stagger-${(i%4)+1}">${productCard(p)}</div>`).join('')}
        </div>
      </div>
    </section>

    <!-- BANNER -->
    <section style="background:var(--dark);color:var(--white);padding:5rem 2rem;text-align:center">
      <div style="max-width:600px;margin:0 auto">
        <div class="section-label" style="color:var(--gold)">Limited Time</div>
        <h2 style="font-size:clamp(1.8rem,4vw,3.5rem);margin-bottom:1rem">Up to 40% Off<br><em>Select Items</em></h2>
        <p style="color:rgba(255,255,255,0.6);margin-bottom:2rem">Don't miss out on our biggest sale of the season. Ends Sunday.</p>
        <button class="btn btn-gold" onclick="navigate('shop',null,'Sale')" style="font-size:1rem;padding:1rem 2.5rem">Shop the Sale</button>
      </div>
    </section>

    <!-- TRUST SIGNALS -->
    <section style="padding:4rem 2rem;border-top:1px solid var(--border)">
      <div style="max-width:1000px;margin:0 auto;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:2rem;text-align:center">
        ${[
          ['🚚','Free Shipping','On orders over $50'],
          ['↩','Easy Returns','30-day return policy'],
          ['🔒','Secure Payment','256-bit SSL encryption'],
          ['🎁','Gift Wrapping','Available on all orders'],
        ].map(([icon,title,desc]) => `
          <div>
            <div style="font-size:2rem;margin-bottom:0.75rem">${icon}</div>
            <h4 style="margin-bottom:0.25rem;font-size:1rem">${title}</h4>
            <p style="font-size:0.8rem;color:var(--warm-grey)">${desc}</p>
          </div>`).join('')}
      </div>
    </section>
  `;
}

/* ── SHOP PAGE ─────────────────────────────────────────────────────────── */
let shopState = { category: 'all', sort: 'default', page: 1, search: '' };

async function renderShop(category, search) {
  if (category) shopState.category = category;
  if (search)   shopState.search   = search;
  const app = document.getElementById('app');
  app.innerHTML = `<div class="loading">Loading products</div>`;

  const [productsRes, categoriesRes] = await Promise.all([
    api.getProducts({ category: shopState.category, sort: shopState.sort, page: shopState.page, search: shopState.search, limit: 9 }),
    api.getCategories()
  ]);

  app.innerHTML = `
    <div class="shop-layout">
      <!-- SIDEBAR -->
      <aside class="sidebar">
        <div class="sidebar-section">
          <h4>Categories</h4>
          <div class="sidebar-link ${shopState.category==='all'?'active':''}" onclick="shopState.category='all';shopState.page=1;renderShop()">
            All Products <span>${categoriesRes.reduce((s,c)=>s+c.count,0)}</span>
          </div>
          ${categoriesRes.map(c => `
            <div class="sidebar-link ${shopState.category===c.name?'active':''}" onclick="shopState.category='${c.name}';shopState.page=1;renderShop()">
              ${c.name} <span>${c.count}</span>
            </div>`).join('')}
        </div>
        <div class="sidebar-section">
          <h4>Price Range</h4>
          <div class="price-range">
            <input type="range" min="0" max="1500" value="1500" id="priceMax" oninput="document.getElementById('priceVal').textContent=this.value" />
            <div style="display:flex;justify-content:space-between;font-size:0.75rem;color:var(--warm-grey)">
              <span>$0</span><span>Up to $<span id="priceVal">1500</span></span>
            </div>
            <button class="btn btn-outline" style="padding:0.5rem;font-size:0.75rem" onclick="shopState.page=1;api.getProducts({category:shopState.category,sort:shopState.sort,maxPrice:document.getElementById('priceMax').value,page:1}).then(r=>{document.getElementById('productsGrid').innerHTML=r.products.map(p=>productCard(p)).join('') || '<div class=empty-state>No products found</div>'})">Apply Filter</button>
          </div>
        </div>
        <div class="sidebar-section">
          <h4>Quick Search</h4>
          <div class="search-wrap" style="width:100%">
            <input type="text" id="shopSearch" placeholder="Search products..." style="width:100%;flex:1" value="${shopState.search}" onkeydown="if(event.key==='Enter'){shopState.search=this.value;shopState.page=1;renderShop()}" />
            <button onclick="shopState.search=document.getElementById('shopSearch').value;shopState.page=1;renderShop()">⌕</button>
          </div>
        </div>
      </aside>

      <!-- MAIN -->
      <div>
        <div class="products-header">
          <div>
            <h2>${shopState.category==='all'?'All Products':shopState.category}</h2>
            <p style="color:var(--warm-grey);font-size:0.85rem;margin-top:0.25rem">${productsRes.total} products</p>
          </div>
          <div class="filter-bar">
            <select class="filter-select" id="sortSelect" onchange="shopState.sort=this.value;shopState.page=1;renderShop()">
              <option value="default" ${shopState.sort==='default'?'selected':''}>Featured</option>
              <option value="price_asc" ${shopState.sort==='price_asc'?'selected':''}>Price: Low to High</option>
              <option value="price_desc" ${shopState.sort==='price_desc'?'selected':''}>Price: High to Low</option>
              <option value="rating" ${shopState.sort==='rating'?'selected':''}>Top Rated</option>
            </select>
          </div>
        </div>

        <div class="product-grid" id="productsGrid">
          ${productsRes.products.length
            ? productsRes.products.map(p => productCard(p)).join('')
            : '<div class="empty-state"><div class="icon">🔍</div><p>No products found</p></div>'}
        </div>

        ${productsRes.pages > 1 ? `
          <div class="pagination">
            ${Array.from({length: productsRes.pages}, (_,i) => `
              <button class="page-btn ${shopState.page===i+1?'active':''}" onclick="shopState.page=${i+1};renderShop()">${i+1}</button>`).join('')}
          </div>` : ''}
      </div>
    </div>`;
}

/* ── PRODUCT DETAIL ─────────────────────────────────────────────────────── */
async function renderProduct(id) {
  const app = document.getElementById('app');
  app.innerHTML = `<div class="loading">Loading product</div>`;
  try {
    const p = await api.getProduct(id);
    const disc = p.originalPrice > p.price ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;

    app.innerHTML = `
      <div class="product-detail">
        <div class="breadcrumb">
          <span onclick="navigate('home')">Home</span> /
          <span onclick="navigate('shop','${p.category}')">${p.category}</span> /
          <span style="color:var(--dark)">${p.name}</span>
        </div>
        <div class="detail-grid">
          <div>
            <img src="${p.image}" alt="${p.name}" class="detail-image-main" onerror="this.src='https://via.placeholder.com/600x600?text=LUXE'" />
            ${p.tags.length ? `<div style="margin-top:1rem">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>` : ''}
          </div>
          <div class="detail-info">
            <div class="detail-category">${p.category}</div>
            <h1 class="detail-name">${p.name}</h1>
            <div class="detail-rating">
              <span class="stars" style="color:var(--gold)">${stars(p.rating)}</span>
              <span>${p.rating} (${p.reviewCount} reviews)</span>
            </div>
            <div class="detail-price">
              <span class="price-current">$${p.price.toFixed(2)}</span>
              ${disc ? `<span class="price-original">$${p.originalPrice.toFixed(2)}</span><span class="price-discount">Save ${disc}%</span>` : ''}
            </div>
            <p class="detail-desc">${p.description}</p>
            <div class="detail-stock">● ${p.stock > 10 ? 'In Stock' : p.stock > 0 ? `Only ${p.stock} left!` : 'Out of Stock'}</div>
            <div class="qty-control">
              <label>Qty</label>
              <div class="qty-wrap">
                <button class="qty-btn" onclick="changeDetailQty(-1)">−</button>
                <span class="qty-val" id="detailQty">1</span>
                <button class="qty-btn" onclick="changeDetailQty(1)">+</button>
              </div>
            </div>
            <div class="detail-cta">
              <button class="btn btn-primary" onclick="Cart.add('${p.id}', parseInt(document.getElementById('detailQty').textContent))" ${p.stock===0?'disabled':''}>
                Add to Bag
              </button>
              <button class="btn btn-outline" onclick="toggleWishlist('${p.id}',this)" id="detailWishBtn">
                ${wishlist.has(p.id)?'♥ Wishlisted':'♡ Wishlist'}
              </button>
            </div>
            <div class="detail-features">
              ${[
                ['🚚','Free Delivery','On orders over $50. Standard 3-5 days.'],
                ['↩','Easy Returns','30-day hassle-free return policy.'],
                ['🔒','Secure Checkout','Your payment info is always protected.'],
              ].map(([icon,title,desc]) => `
                <div class="feature-item">
                  <span class="feature-icon">${icon}</span>
                  <div class="feature-text"><h5>${title}</h5><p>${desc}</p></div>
                </div>`).join('')}
            </div>
          </div>
        </div>

        <!-- REVIEWS -->
        <div style="margin-top:4rem;padding-top:3rem;border-top:1px solid var(--border)">
          <h2 style="margin-bottom:2rem">Customer Reviews</h2>
          ${Auth.isLoggedIn() ? `
            <div style="background:var(--white);padding:1.5rem;border-radius:var(--r);margin-bottom:2rem;border:1px solid var(--border)">
              <h4 style="margin-bottom:1rem;font-size:1rem">Write a Review</h4>
              <div style="display:flex;gap:0.5rem;margin-bottom:1rem">
                ${[1,2,3,4,5].map(n=>`<button onclick="setReviewRating(${n})" class="qty-btn" id="star${n}" style="width:36px;height:36px;font-size:1.1rem">★</button>`).join('')}
              </div>
              <textarea id="reviewComment" placeholder="Share your experience..." style="width:100%;padding:0.75rem;border:1px solid var(--border);border-radius:var(--r);font-family:var(--font-body);resize:vertical;min-height:80px;outline:none;margin-bottom:1rem"></textarea>
              <button class="btn btn-primary" onclick="submitReview('${p.id}')">Submit Review</button>
            </div>` : `<p style="color:var(--warm-grey);margin-bottom:2rem;font-size:0.9rem"><a onclick="navigate('login')" style="color:var(--dark);cursor:pointer">Log in</a> to leave a review.</p>`}
          <div id="reviewsList">
            ${p.reviews && p.reviews.length ? p.reviews.map(r => `
              <div style="padding:1.5rem 0;border-bottom:1px solid var(--border)">
                <div style="display:flex;justify-content:space-between;margin-bottom:0.5rem">
                  <strong style="font-size:0.9rem">${r.userName}</strong>
                  <span style="color:var(--warm-grey);font-size:0.75rem">${new Date(r.createdAt).toLocaleDateString()}</span>
                </div>
                <div style="color:var(--gold);margin-bottom:0.5rem">${stars(r.rating)}</div>
                <p style="color:var(--warm-grey);font-size:0.85rem">${r.comment||''}</p>
              </div>`).join('') : '<p style="color:var(--warm-grey)">No reviews yet. Be the first!</p>'}
          </div>
        </div>
      </div>`;
  } catch (e) {
    app.innerHTML = `<div class="empty-state"><div class="icon">😕</div><h3>Product not found</h3><button class="btn btn-outline mt-2" onclick="navigate('shop')">Back to Shop</button></div>`;
  }
}

let detailQtyVal = 1;
function changeDetailQty(d) {
  detailQtyVal = Math.max(1, detailQtyVal + d);
  const el = document.getElementById('detailQty');
  if (el) el.textContent = detailQtyVal;
}

let reviewRating = 0;
function setReviewRating(r) {
  reviewRating = r;
  [1,2,3,4,5].forEach(n => {
    const btn = document.getElementById(`star${n}`);
    if (btn) btn.style.color = n <= r ? 'var(--gold)' : 'var(--border)';
  });
}

async function submitReview(productId) {
  if (!reviewRating) { showToast('Please select a rating', 'error'); return; }
  const comment = document.getElementById('reviewComment')?.value || '';
  try {
    await api.addReview(productId, { rating: reviewRating, comment });
    showToast('Review submitted!', 'success');
    renderProduct(productId);
  } catch (e) { showToast(e.message, 'error'); }
}

/* ── WISHLIST ─────────────────────────────────────────────────────────────── */
const wishlist = new Set(JSON.parse(localStorage.getItem('wishlist') || '[]'));

function toggleWishlist(id, btn) {
  if (wishlist.has(id)) {
    wishlist.delete(id);
    if (btn) btn.innerHTML = '♡'; if (btn) btn.classList.remove('liked');
    showToast('Removed from wishlist', 'info');
  } else {
    wishlist.add(id);
    if (btn) btn.innerHTML = '♥'; if (btn) btn.classList.add('liked');
    showToast('Added to wishlist ♥', 'success');
  }
  localStorage.setItem('wishlist', JSON.stringify([...wishlist]));
}

async function renderWishlist() {
  const app = document.getElementById('app');
  if (wishlist.size === 0) {
    app.innerHTML = `<div class="empty-state" style="padding:6rem 2rem"><div class="icon">♡</div><h3>Your wishlist is empty</h3><p>Save items you love for later.</p><button class="btn btn-outline mt-2" onclick="navigate('shop')">Browse Products</button></div>`;
    return;
  }
  app.innerHTML = `<div class="loading">Loading wishlist</div>`;
  const products = await Promise.all([...wishlist].map(id => api.getProduct(id).catch(() => null)));
  const valid = products.filter(Boolean);
  app.innerHTML = `
    <div class="container" style="padding-top:3rem;padding-bottom:3rem">
      <h2 style="margin-bottom:2rem">My Wishlist (${valid.length})</h2>
      <div class="product-grid">${valid.map(p => productCard(p)).join('')}</div>
    </div>`;
}

/* ── LOGIN PAGE ─────────────────────────────────────────────────────────── */
function renderLogin() {
  document.getElementById('app').innerHTML = `
    <div class="auth-page">
      <div class="auth-card">
        <div class="logo" style="text-align:center;margin-bottom:1.5rem;font-size:1.5rem">LUXE</div>
        <h2>Welcome Back</h2>
        <p class="auth-subtitle">Sign in to your account</p>
        <div class="auth-form" id="loginForm">
          <div class="form-group full">
            <label>Email</label>
            <input type="email" id="loginEmail" placeholder="you@example.com" value="demo@shop.com" />
          </div>
          <div class="form-group full">
            <label>Password</label>
            <input type="password" id="loginPw" placeholder="••••••••" value="password123" onkeydown="if(event.key==='Enter')doLogin()" />
          </div>
          <button class="btn btn-primary full" onclick="doLogin()" style="margin-top:0.5rem">Sign In</button>
          <div style="text-align:center;position:relative;margin:0.5rem 0">
            <hr style="border-color:var(--border)"/>
            <span style="background:var(--white);padding:0 0.75rem;position:absolute;top:-0.6rem;left:50%;transform:translateX(-50%);font-size:0.75rem;color:var(--warm-grey)">or try</span>
          </div>
          <button class="btn btn-outline full" onclick="doDemoLogin()">Demo Login (auto-filled)</button>
        </div>
        <p class="auth-link">No account? <a onclick="navigate('register')">Create one →</a></p>
      </div>
    </div>`;
}

async function doLogin() {
  const email = document.getElementById('loginEmail')?.value;
  const pw    = document.getElementById('loginPw')?.value;
  if (!email || !pw) { showToast('Fill in all fields', 'error'); return; }
  try {
    await Auth.login(email, pw);
    showToast(`Welcome back! 👋`, 'success');
    navigate('home');
  } catch (e) { showToast(e.message, 'error'); }
}

async function doDemoLogin() {
  try {
    await Auth.login('demo@shop.com', 'password123');
    showToast('Logged in as Demo User 👋', 'success');
    navigate('home');
  } catch (e) { showToast(e.message, 'error'); }
}

/* ── REGISTER PAGE ──────────────────────────────────────────────────────── */
function renderRegister() {
  document.getElementById('app').innerHTML = `
    <div class="auth-page">
      <div class="auth-card">
        <div class="logo" style="text-align:center;margin-bottom:1.5rem;font-size:1.5rem">LUXE</div>
        <h2>Create Account</h2>
        <p class="auth-subtitle">Join thousands of happy shoppers</p>
        <div class="auth-form">
          <div class="form-group full">
            <label>Full Name</label>
            <input type="text" id="regName" placeholder="Jane Doe" />
          </div>
          <div class="form-group full">
            <label>Email</label>
            <input type="email" id="regEmail" placeholder="you@example.com" />
          </div>
          <div class="form-group full">
            <label>Password</label>
            <input type="password" id="regPw" placeholder="Min. 6 characters" onkeydown="if(event.key==='Enter')doRegister()" />
          </div>
          <button class="btn btn-primary full" onclick="doRegister()" style="margin-top:0.5rem">Create Account</button>
        </div>
        <p class="auth-link">Already have an account? <a onclick="navigate('login')">Sign in →</a></p>
      </div>
    </div>`;
}

async function doRegister() {
  const name  = document.getElementById('regName')?.value;
  const email = document.getElementById('regEmail')?.value;
  const pw    = document.getElementById('regPw')?.value;
  if (!name || !email || !pw) { showToast('Fill in all fields', 'error'); return; }
  try {
    await Auth.register(name, email, pw);
    showToast('Account created! Welcome 🎉', 'success');
    navigate('home');
  } catch (e) { showToast(e.message, 'error'); }
}

/* ── CHECKOUT PAGE ──────────────────────────────────────────────────────── */
async function renderCheckout() {
  if (!Auth.isLoggedIn()) { showToast('Please log in to checkout', 'error'); navigate('login'); return; }
  const app = document.getElementById('app');
  app.innerHTML = `<div class="loading">Loading checkout</div>`;
  const cart = await api.getCart();
  if (!cart.items.length) { navigate('shop'); return; }

  const user = Auth.user;

  app.innerHTML = `
    <div class="checkout-layout">
      <div class="checkout-form">
        <h2>Checkout</h2>
        <div class="form-section">
          <h3>Shipping Information</h3>
          <div class="form-grid">
            <div class="form-group full"><label>Full Name</label><input id="shName" value="${user.name}" /></div>
            <div class="form-group full"><label>Address</label><input id="shStreet" placeholder="123 Main St" /></div>
            <div class="form-group"><label>City</label><input id="shCity" placeholder="New York" /></div>
            <div class="form-group"><label>State</label><input id="shState" placeholder="NY" /></div>
            <div class="form-group"><label>ZIP Code</label><input id="shZip" placeholder="10001" /></div>
            <div class="form-group"><label>Country</label><input id="shCountry" value="USA" /></div>
          </div>
        </div>
        <div class="form-section">
          <h3>Payment Information</h3>
          <div style="background:var(--cream);border-radius:var(--r);padding:1rem;font-size:0.85rem;color:var(--warm-grey);margin-bottom:1rem">
            🔒 Demo mode — no real payment processed
          </div>
          <div class="form-grid">
            <div class="form-group full"><label>Card Number</label><input placeholder="4242 4242 4242 4242" value="4242 4242 4242 4242" /></div>
            <div class="form-group"><label>Expiry</label><input placeholder="MM/YY" value="12/28" /></div>
            <div class="form-group"><label>CVC</label><input placeholder="123" value="123" /></div>
          </div>
        </div>
        <button class="btn btn-primary" style="width:100%;padding:1rem;font-size:1rem" onclick="doCheckout()">
          Place Order — $${cart.total.toFixed(2)}
        </button>
      </div>

      <div class="order-summary">
        <h3>Order Summary</h3>
        <div class="summary-items">
          ${cart.items.map(i => `
            <div class="summary-item">
              <img src="${i.product.image}" onerror="this.src='https://via.placeholder.com/56?text=LUXE'" />
              <div class="summary-item-name">${i.product.name} × ${i.quantity}</div>
              <div class="summary-item-price">$${(i.product.price * i.quantity).toFixed(2)}</div>
            </div>`).join('')}
        </div>
        <hr class="summary-divider" />
        <div class="summary-row"><span>Subtotal</span><span>$${cart.total.toFixed(2)}</span></div>
        <div class="summary-row"><span>Shipping</span><span>${cart.total >= 50 ? 'Free 🎉' : '$9.99'}</span></div>
        <div class="summary-row"><span>Tax (8%)</span><span>$${(cart.total * 0.08).toFixed(2)}</span></div>
        <div class="summary-row total">
          <span>Total</span>
          <span>$${(cart.total + (cart.total >= 50 ? 0 : 9.99) + cart.total * 0.08).toFixed(2)}</span>
        </div>
      </div>
    </div>`;
}

async function doCheckout() {
  const shippingAddress = {
    name:    document.getElementById('shName')?.value,
    street:  document.getElementById('shStreet')?.value,
    city:    document.getElementById('shCity')?.value,
    state:   document.getElementById('shState')?.value,
    zip:     document.getElementById('shZip')?.value,
    country: document.getElementById('shCountry')?.value,
  };
  if (!shippingAddress.street || !shippingAddress.city) { showToast('Please fill shipping details', 'error'); return; }
  try {
    const result = await api.placeOrder({ shippingAddress, paymentMethod: 'card' });
    await Cart.load();
    renderOrderSuccess(result.order);
  } catch (e) { showToast(e.message, 'error'); }
}

function renderOrderSuccess(order) {
  document.getElementById('app').innerHTML = `
    <div class="success-page">
      <div class="success-icon">🎉</div>
      <h2>Order Placed!</h2>
      <p style="color:var(--warm-grey);margin:1rem 0">Thank you for shopping with LUXE</p>
      <div style="background:var(--white);display:inline-block;padding:1rem 2rem;border-radius:var(--r);margin:1.5rem 0;border:1px solid var(--border)">
        <div style="font-size:0.7rem;color:var(--warm-grey);letter-spacing:0.1em;text-transform:uppercase">Order ID</div>
        <div style="font-family:var(--font-mono);font-size:1.2rem;font-weight:700">${order.id}</div>
      </div>
      <p style="color:var(--warm-grey);font-size:0.9rem;margin-bottom:2rem">Total: <strong>$${order.total.toFixed(2)}</strong></p>
      <div style="display:flex;gap:1rem;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary" onclick="navigate('orders')">View Orders</button>
        <button class="btn btn-outline" onclick="navigate('shop')">Continue Shopping</button>
      </div>
    </div>`;
}

/* ── ORDERS PAGE ─────────────────────────────────────────────────────────── */
async function renderOrders() {
  if (!Auth.isLoggedIn()) { navigate('login'); return; }
  const app = document.getElementById('app');
  app.innerHTML = `<div class="loading">Loading orders</div>`;
  const orders = await api.getOrders().catch(() => []);

  app.innerHTML = `
    <div class="orders-page">
      <h2 style="margin-bottom:2rem">My Orders</h2>
      ${orders.length === 0
        ? `<div class="empty-state"><div class="icon">📦</div><h3>No orders yet</h3><button class="btn btn-outline mt-2" onclick="navigate('shop')">Start Shopping</button></div>`
        : orders.map(o => `
            <div class="order-card">
              <div class="order-header">
                <div>
                  <div class="order-id">${o.id}</div>
                  <div class="order-date">${new Date(o.createdAt).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'})}</div>
                </div>
                <span class="order-status status-${o.status}">${o.status}</span>
              </div>
              <div class="order-items">
                ${o.items.map(i=>`<img src="${i.image}" class="order-item-thumb" title="${i.name}" onerror="this.src='https://via.placeholder.com/56?text=LUXE'" />`).join('')}
              </div>
              <div class="order-footer">
                <span style="font-size:0.85rem;color:var(--warm-grey)">${o.items.length} item${o.items.length>1?'s':''}</span>
                <span style="font-family:var(--font-mono);font-size:1rem;font-weight:700">$${o.total.toFixed(2)}</span>
              </div>
            </div>`).join('')}
    </div>`;
}

/* ── PROFILE PAGE ────────────────────────────────────────────────────────── */
function renderProfile() {
  if (!Auth.isLoggedIn()) { navigate('login'); return; }
  const u = Auth.user;
  document.getElementById('app').innerHTML = `
    <div class="profile-page">
      <div class="profile-header">
        <div class="avatar">${u.name[0].toUpperCase()}</div>
        <div>
          <h3>${u.name}</h3>
          <p style="color:var(--warm-grey);font-size:0.85rem">${u.email}</p>
          <span class="tag">${u.role}</span>
        </div>
      </div>
      <div style="background:var(--white);border-radius:var(--r);padding:2rem;border:1px solid var(--border)">
        <h3 style="margin-bottom:1.5rem;font-size:1.1rem">Update Profile</h3>
        <div class="form-grid">
          <div class="form-group full"><label>Full Name</label><input id="profName" value="${u.name}" /></div>
          <div class="form-group full"><label>Email</label><input value="${u.email}" disabled style="opacity:0.5" /></div>
        </div>
        <h4 style="margin:1.5rem 0 1rem;font-size:0.9rem">Shipping Address</h4>
        <div class="form-grid">
          <div class="form-group full"><label>Street</label><input id="profStreet" value="${u.address?.street||''}" /></div>
          <div class="form-group"><label>City</label><input id="profCity" value="${u.address?.city||''}" /></div>
          <div class="form-group"><label>State</label><input id="profState" value="${u.address?.state||''}" /></div>
          <div class="form-group"><label>ZIP</label><input id="profZip" value="${u.address?.zip||''}" /></div>
          <div class="form-group"><label>Country</label><input id="profCountry" value="${u.address?.country||'USA'}" /></div>
        </div>
        <button class="btn btn-primary mt-2" onclick="saveProfile()">Save Changes</button>
      </div>
      <div style="margin-top:2rem;display:flex;gap:1rem">
        <button class="btn btn-outline" onclick="navigate('orders')">View Orders</button>
        <button class="btn btn-ghost" onclick="Auth.logout()">Logout</button>
      </div>
    </div>`;
}

async function saveProfile() {
  const name    = document.getElementById('profName')?.value;
  const address = {
    street:  document.getElementById('profStreet')?.value,
    city:    document.getElementById('profCity')?.value,
    state:   document.getElementById('profState')?.value,
    zip:     document.getElementById('profZip')?.value,
    country: document.getElementById('profCountry')?.value,
  };
  try {
    const res = await api.updateProfile({ name, address });
    Auth.user = res.user;
    Auth.renderAuthArea();
    showToast('Profile updated ✓', 'success');
  } catch (e) { showToast(e.message, 'error'); }
}

/* ── ADMIN PAGE ──────────────────────────────────────────────────────────── */
async function renderAdmin() {
  if (!Auth.isLoggedIn() || Auth.user.role !== 'admin') { navigate('home'); return; }
  const app = document.getElementById('app');
  app.innerHTML = `<div class="loading">Loading admin</div>`;
  const [stats, products, orders] = await Promise.all([
    api.getStats().catch(()=>({totalOrders:0,totalRevenue:0,totalProducts:0,totalUsers:0,byStatus:{}})),
    api.getProducts({limit:50}).catch(()=>({products:[]})),
    api.getOrders().catch(()=>[])
  ]);

  app.innerHTML = `
    <div class="admin-page">
      <h2 style="margin-bottom:2rem">Admin Dashboard</h2>
      <div class="stats-grid">
        ${[
          ['Total Revenue','$'+stats.totalRevenue.toFixed(2)],
          ['Total Orders',stats.totalOrders],
          ['Products',stats.totalProducts],
          ['Users',stats.totalUsers],
        ].map(([label,val]) => `<div class="stat-card"><div class="stat-label">${label}</div><div class="stat-value">${val}</div></div>`).join('')}
      </div>

      <h3 style="margin-bottom:1rem">Recent Orders</h3>
      <div style="background:var(--white);border-radius:var(--r);border:1px solid var(--border);overflow:hidden;margin-bottom:3rem">
        <table class="admin-table">
          <thead><tr><th>Order ID</th><th>Items</th><th>Total</th><th>Status</th><th>Date</th><th>Action</th></tr></thead>
          <tbody>
            ${orders.slice(0,10).map(o => `
              <tr>
                <td><code>${o.id}</code></td>
                <td>${o.items.length} item(s)</td>
                <td>$${o.total.toFixed(2)}</td>
                <td><span class="order-status status-${o.status}">${o.status}</span></td>
                <td>${new Date(o.createdAt).toLocaleDateString()}</td>
                <td>
                  <select onchange="adminUpdateOrder('${o.id}',this.value)" style="font-size:0.75rem;padding:0.25rem">
                    <option>Update...</option>
                    ${['confirmed','processing','shipped','delivered','cancelled'].map(s=>`<option value="${s}">${s}</option>`).join('')}
                  </select>
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>

      <h3 style="margin-bottom:1rem">Products</h3>
      <div style="background:var(--white);border-radius:var(--r);border:1px solid var(--border);overflow:auto">
        <table class="admin-table">
          <thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Rating</th><th>Action</th></tr></thead>
          <tbody>
            ${products.products.map(p => `
              <tr>
                <td>${p.name}</td>
                <td>${p.category}</td>
                <td>$${p.price.toFixed(2)}</td>
                <td>${p.stock}</td>
                <td>★${p.rating}</td>
                <td>
                  <button class="btn btn-danger" style="padding:0.3rem 0.75rem;font-size:0.75rem" onclick="adminDeleteProduct('${p.id}','${p.name.replace(/'/g,"\\'")}')">Delete</button>
                </td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>`;
}

async function adminUpdateOrder(id, status) {
  if (!status || status === 'Update...') return;
  try {
    await api.updateOrder(id, { status });
    showToast(`Order updated to ${status}`, 'success');
  } catch (e) { showToast(e.message, 'error'); }
}

async function adminDeleteProduct(id, name) {
  if (!confirm(`Delete "${name}"?`)) return;
  try {
    await api.deleteProduct(id);
    showToast('Product deleted', 'success');
    renderAdmin();
  } catch (e) { showToast(e.message, 'error'); }
}

/* ── ABOUT PAGE ──────────────────────────────────────────────────────────── */
function renderAbout() {
  document.getElementById('app').innerHTML = `
    <div class="about-page">
      <div class="about-hero">
        <div class="section-label">Our Story</div>
        <h1>Premium Shopping,<br><em>Redefined</em></h1>
        <p>LUXE was founded with a simple belief: quality products shouldn't require compromise. We curate only the finest goods from around the world, bringing them to discerning shoppers who value craftsmanship over convenience.</p>
      </div>
      <div class="about-grid">
        ${[
          ['✦','Our Mission','To connect quality-conscious shoppers with products that last a lifetime — not just a season. Every item in our collection is chosen with care.'],
          ['◈','Curation Process','Our team personally tests and evaluates each product. Less than 3% of items submitted to us make it to our store. That\'s the LUXE standard.'],
          ['◇','Sustainability','We prioritize brands committed to ethical manufacturing, sustainable materials, and fair labor practices. Good shopping can be good for the world.'],
          ['◉','Community','Over 12,000 customers trust LUXE for their most important purchases. Join a community that values quality, honesty, and beautiful things.'],
        ].map(([icon,title,desc]) => `
          <div class="about-item">
            <div style="font-size:1.5rem;margin-bottom:0.75rem;color:var(--gold)">${icon}</div>
            <h3>${title}</h3>
            <p>${desc}</p>
          </div>`).join('')}
      </div>
      <div style="text-align:center;padding:3rem;background:var(--dark);border-radius:var(--r);color:var(--white)">
        <h2 style="margin-bottom:1rem">Start Shopping Today</h2>
        <p style="color:rgba(255,255,255,0.6);margin-bottom:2rem">Discover why thousands choose LUXE for their premium purchases.</p>
        <button class="btn btn-gold" onclick="navigate('shop')">Explore Collection</button>
      </div>
    </div>`;
}
