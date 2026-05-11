/* ── API Helper ───────────────────────────────────────────────────────────── */
const API_BASE = '/api';

const api = {
  token: () => localStorage.getItem('token'),

  headers() {
    const h = { 'Content-Type': 'application/json' };
    const t = this.token();
    if (t) h['Authorization'] = `Bearer ${t}`;
    return h;
  },

  async request(method, path, body) {
    try {
      const res = await fetch(`${API_BASE}${path}`, {
        method, headers: this.headers(),
        body: body ? JSON.stringify(body) : undefined
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed');
      return data;
    } catch (err) {
      throw err;
    }
  },

  get:    (path)         => api.request('GET',    path),
  post:   (path, body)   => api.request('POST',   path, body),
  put:    (path, body)   => api.request('PUT',    path, body),
  patch:  (path, body)   => api.request('PATCH',  path, body),
  delete: (path)         => api.request('DELETE', path),

  // ── Auth ────────────────────────────────────────────────────────────────
  login:    (email, password) => api.post('/auth/login', { email, password }),
  register: (name, email, pw) => api.post('/auth/register', { name, email, password: pw }),
  me:       ()                => api.get('/auth/me'),
  updateProfile: (data)       => api.put('/auth/profile', data),

  // ── Products ─────────────────────────────────────────────────────────────
  getProducts:    (params = {}) => api.get('/products?' + new URLSearchParams(params).toString()),
  getFeatured:    ()             => api.get('/products/featured'),
  getCategories:  ()             => api.get('/products/categories'),
  getProduct:     (id)           => api.get(`/products/${id}`),
  createProduct:  (data)         => api.post('/products', data),
  updateProduct:  (id, data)     => api.put(`/products/${id}`, data),
  deleteProduct:  (id)           => api.delete(`/products/${id}`),
  addReview:      (id, data)     => api.post(`/products/${id}/review`, data),

  // ── Cart ─────────────────────────────────────────────────────────────────
  getCart:       ()           => api.get('/cart'),
  addToCart:     (id, qty=1)  => api.post('/cart', { productId: id, quantity: qty }),
  updateCart:    (id, qty)    => api.put(`/cart/${id}`, { quantity: qty }),
  removeFromCart:(id)         => api.delete(`/cart/${id}`),
  clearCart:     ()           => api.delete('/cart'),

  // ── Orders ───────────────────────────────────────────────────────────────
  getOrders:   ()           => api.get('/orders'),
  getOrder:    (id)         => api.get(`/orders/${id}`),
  placeOrder:  (data)       => api.post('/orders', data),
  updateOrder: (id, data)   => api.patch(`/orders/${id}/status`, data),
  getStats:    ()           => api.get('/orders/stats/summary'),
};
