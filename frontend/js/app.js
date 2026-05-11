/* ══════════════════════════════════════════════════════════════════════════
   APP — Router, Navigation, Utilities
   ══════════════════════════════════════════════════════════════════════════ */

/* ── Toast ───────────────────────────────────────────────────────────────── */
let toastTimer;
function showToast(msg, type = 'success') {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.className = `toast ${type}`;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 3000);
}

/* ── Cart Panel ──────────────────────────────────────────────────────────── */
function toggleCart() {
  const cart    = document.getElementById('sideCart');
  const overlay = document.getElementById('cartOverlay');
  if (!cart) return;
  const isOpen = cart.classList.contains('open');
  cart.classList.toggle('open');
  overlay.classList.toggle('hidden', isOpen);
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

/* ── Search ──────────────────────────────────────────────────────────────── */
function doSearch() {
  const q = document.getElementById('navSearch')?.value.trim();
  if (!q) return;
  shopState.search = q;
  shopState.category = 'all';
  shopState.page = 1;
  navigate('shop');
}

/* ── Router ──────────────────────────────────────────────────────────────── */
const routes = {
  home:     () => renderHome(),
  shop:     (a, b) => renderShop(a, b),
  product:  (id) => renderProduct(id),
  login:    () => renderLogin(),
  register: () => renderRegister(),
  checkout: () => renderCheckout(),
  orders:   () => renderOrders(),
  profile:  () => renderProfile(),
  admin:    () => renderAdmin(),
  about:    () => renderAbout(),
  wishlist: () => renderWishlist(),
};

let currentPage = null;

function navigate(page, arg1, arg2) {
  // Close cart if open
  const cart    = document.getElementById('sideCart');
  const overlay = document.getElementById('cartOverlay');
  if (cart?.classList.contains('open')) {
    cart.classList.remove('open');
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
  }

  currentPage = page;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Highlight nav
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));

  const fn = routes[page];
  if (fn) fn(arg1, arg2);
  else    renderHome();

  // Update URL hash for bookmarking
  history.pushState({ page, arg1, arg2 }, '', `#${page}${arg1 ? '/'+arg1 : ''}`);
}

/* ── Handle browser back/forward ─────────────────────────────────────────── */
window.addEventListener('popstate', (e) => {
  if (e.state?.page) navigate(e.state.page, e.state.arg1, e.state.arg2);
  else navigate('home');
});

/* ── Bootstrap ───────────────────────────────────────────────────────────── */
(async function init() {
  // Initialize auth
  await Auth.init();
  // Initialize cart
  await Cart.load();

  // Route from hash
  const hash = window.location.hash.replace('#', '');
  if (hash && routes[hash.split('/')[0]]) {
    const parts = hash.split('/');
    navigate(parts[0], parts[1]);
  } else {
    navigate('home');
  }

  // Keyboard shortcuts
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      const cart    = document.getElementById('sideCart');
      const overlay = document.getElementById('cartOverlay');
      if (cart?.classList.contains('open')) {
        cart.classList.remove('open');
        overlay.classList.add('hidden');
        document.body.style.overflow = '';
      }
    }
  });

  console.log('%cLUXE E-Commerce 🛍', 'font-size:1.5rem;font-weight:bold;color:#C9A84C');
  console.log('%cDemo credentials: demo@shop.com / password123', 'color:#8A7E74');
  console.log('%cAdmin credentials: admin@shop.com / password123', 'color:#8A7E74');
})();
