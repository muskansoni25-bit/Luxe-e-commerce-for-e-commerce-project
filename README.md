# LUXE E-Commerce — Full Stack Application

A complete, production-ready e-commerce web application built with **Node.js + Express** backend and a pure **HTML/CSS/JavaScript** frontend.

---

## 🚀 Quick Start

### Prerequisites
- Node.js v16+ installed

### Installation

```bash
# 1. Navigate to backend folder
cd backend

# 2. Install dependencies
npm install

# 3. Start the server
npm start
```

**Visit http://localhost:5000** — the app is now running!

---

## 🔑 Demo Credentials

| Role  | Email             | Password    |
|-------|-------------------|-------------|
| User  | demo@shop.com     | password123 |
| Admin | admin@shop.com    | password123 |

---

## 📁 Project Structure

```
ecommerce/
├── backend/
│   ├── server.js              # Express server entry point
│   ├── package.json           # Node.js dependencies
│   ├── data/
│   │   └── db.js              # In-memory database + seed data
│   ├── middleware/
│   │   └── auth.js            # JWT authentication middleware
│   └── routes/
│       ├── auth.js            # Auth routes (login, register, profile)
│       ├── products.js        # Product CRUD routes
│       ├── cart.js            # Cart management routes
│       └── orders.js          # Order processing routes
└── frontend/
    ├── index.html             # Single-page application shell
    ├── css/
    │   └── style.css          # Complete design system
    └── js/
        ├── api.js             # API client helper
        ├── auth.js            # Authentication state
        ├── cart.js            # Cart state management
        ├── pages.js           # All page render functions
        └── app.js             # App router & bootstrap
```

---

## 🛍 Features

### Customer Features
- **Browse Products** — 12 seed products across 5 categories
- **Search & Filter** — by category, price range, sort order
- **Product Details** — images, descriptions, ratings, reviews
- **Wishlist** — save favorite products (persists in localStorage)
- **Shopping Cart** — add, remove, update quantities
- **User Auth** — register, login, JWT sessions
- **Checkout** — shipping address, demo payment (no real charges)
- **Order History** — view all past orders with status
- **Profile** — update name and shipping address

### Admin Features (login as admin)
- **Dashboard** — revenue, order, product, user stats
- **Order Management** — view all orders, update status
- **Product Management** — view all products, delete products

---

## 🔌 API Endpoints

### Auth
| Method | Endpoint          | Description          |
|--------|-------------------|----------------------|
| POST   | /api/auth/register | Register new user   |
| POST   | /api/auth/login    | Login                |
| GET    | /api/auth/me       | Get current user     |
| PUT    | /api/auth/profile  | Update profile       |

### Products
| Method | Endpoint                  | Description           |
|--------|---------------------------|-----------------------|
| GET    | /api/products             | List products (filter)|
| GET    | /api/products/featured    | Featured products     |
| GET    | /api/products/categories  | Category list         |
| GET    | /api/products/:id         | Product detail        |
| POST   | /api/products             | Create (admin)        |
| PUT    | /api/products/:id         | Update (admin)        |
| DELETE | /api/products/:id         | Delete (admin)        |
| POST   | /api/products/:id/review  | Add review (auth)     |

### Cart
| Method | Endpoint           | Description    |
|--------|--------------------|----------------|
| GET    | /api/cart          | Get cart       |
| POST   | /api/cart          | Add to cart    |
| PUT    | /api/cart/:id      | Update qty     |
| DELETE | /api/cart/:id      | Remove item    |
| DELETE | /api/cart          | Clear cart     |

### Orders
| Method | Endpoint                  | Description        |
|--------|---------------------------|--------------------|
| GET    | /api/orders               | List orders        |
| GET    | /api/orders/:id           | Get order          |
| POST   | /api/orders               | Checkout           |
| PATCH  | /api/orders/:id/status    | Update status      |
| GET    | /api/orders/stats/summary | Stats (admin)      |

---

## 🔧 Extending the App

### Add a real database (MongoDB)
Replace `backend/data/db.js` with Mongoose models and connect in `server.js`:
```js
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost/luxe-shop');
```

### Add real payments (Stripe)
```js
const stripe = require('stripe')(process.env.STRIPE_KEY);
// In orders route, call stripe.paymentIntents.create(...)
```

### Deploy to production
- **Backend**: Deploy to Railway, Render, or Heroku
- **Frontend**: Serve static files through Express (already configured)
- Set `PORT`, `JWT_SECRET` as environment variables

---

## 📝 Notes
- Data is stored in-memory and resets on server restart
- Images are loaded from Unsplash (requires internet)
- JWT tokens expire in 7 days
- No real payment processing — for demo only

---

**Built with ♥ using Node.js, Express, and vanilla JavaScript**
