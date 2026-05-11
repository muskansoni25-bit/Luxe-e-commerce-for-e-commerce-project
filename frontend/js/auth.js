/* ── Auth State ───────────────────────────────────────────────────────────── */
const Auth = {
  user: null,

  isLoggedIn() { return !!localStorage.getItem('token') && !!this.user; },

  async init() {
    const token = localStorage.getItem('token');
    if (!token) { this.renderAuthArea(); return; }
    try {
      this.user = await api.me();
      this.renderAuthArea();
    } catch {
      this.logout(true);
    }
  },

  async login(email, password) {
    const data = await api.login(email, password);
    localStorage.setItem('token', data.token);
    this.user = data.user;
    this.renderAuthArea();
    await Cart.load();
    return data;
  },

  async register(name, email, password) {
    const data = await api.register(name, email, password);
    localStorage.setItem('token', data.token);
    this.user = data.user;
    this.renderAuthArea();
    await Cart.load();
    return data;
  },

  logout(silent = false) {
    localStorage.removeItem('token');
    this.user = null;
    Cart.items = []; Cart.renderCart();
    this.renderAuthArea();
    if (!silent) { showToast('Logged out', 'info'); navigate('home'); }
  },

  renderAuthArea() {
    const el = document.getElementById('authArea');
    if (!el) return;
    if (this.user) {
      el.innerHTML = `
        <div style="display:flex;gap:0.75rem;align-items:center">
          <button class="btn btn-ghost" onclick="navigate('orders')">Orders</button>
          <button class="btn btn-ghost" onclick="navigate('profile')" title="${this.user.name}">
            <span style="font-size:1rem">👤</span> ${this.user.name.split(' ')[0]}
          </button>
          ${this.user.role === 'admin' ? `<button class="btn btn-outline" onclick="navigate('admin')">Admin</button>` : ''}
          <button class="btn btn-ghost" onclick="Auth.logout()">Logout</button>
        </div>`;
    } else {
      el.innerHTML = `
        <div style="display:flex;gap:0.5rem">
          <button class="btn btn-ghost" onclick="navigate('login')">Login</button>
          <button class="btn btn-primary" onclick="navigate('register')">Sign Up</button>
        </div>`;
    }
  }
};
