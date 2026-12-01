---
title: "E-Commerce Backend API"
slug: "projects/ecommerce-backend-api"
category: "Projects"
description: "A capstone e-commerce backend with products, cart, orders, and roles."
difficulty: "advanced"
prerequisites:
  - "Express.js"
  - "MySQL"
  - "JWT & Access Tokens"
relatedTopics:
  - "authentication/rbac"
previousTopic: "projects/blog-api"
nextTopic: null
---

# Project 6: E-Commerce Backend API

## 1. Problem Statement

Build a capstone e-commerce backend with products, shopping cart, orders, and role-based access (admin vs customer).

## 2. Requirements

- Auth with roles (admin, customer).
- Products CRUD (admin only for write).
- Cart: add/remove items, view cart.
- Checkout: create order from cart, decrement stock.
- Orders: list own orders (customer) or all (admin).

## 3. Technologies Used

- Node.js, Express
- MySQL (mysql2), bcrypt, jsonwebtoken
- express-validator, dotenv

## 4. Folder Structure

```
ecommerce-api/
├── server.js
├── db.js
├── middleware/auth.js
├── middleware/role.js
├── routes/auth.js
├── routes/products.js
├── routes/cart.js
├── routes/orders.js
├── .env
├── package.json
```

## 5. Installation Instructions

```bash
mkdir ecommerce-api && cd ecommerce-api
npm init -y
npm i express mysql2 bcrypt jsonwebtoken express-validator dotenv
```

Create tables (simplified):

```sql
CREATE TABLE users (id INT AUTO_INCREMENT PRIMARY KEY, username VARCHAR(50) UNIQUE, password_hash VARCHAR(255), role VARCHAR(20) DEFAULT 'customer');
CREATE TABLE products (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(200), price DECIMAL(10,2), stock INT DEFAULT 0);
CREATE TABLE cart_items (id INT AUTO_INCREMENT PRIMARY KEY, user_id INT, product_id INT, quantity INT, UNIQUE KEY (user_id, product_id));
CREATE TABLE orders (id INT AUTO_INCREMENT PRIMARY KEY, user_id INT, total DECIMAL(10,2), created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE order_items (id INT AUTO_INCREMENT PRIMARY KEY, order_id INT, product_id INT, quantity INT, price DECIMAL(10,2));
```

## 6. Implementation Steps

1. Set up auth with role claim.
2. Role middleware for admin routes.
3. Products CRUD.
4. Cart endpoints.
5. Checkout transaction (order + items + stock decrement).
6. Orders listing.

## 7. Complete Source Code

```js
// middleware/role.js
module.exports = (role) => (req, res, next) => {
  if (req.user?.role !== role) return res.sendStatus(403);
  next();
};
```

```js
// routes/products.js
const express = require('express');
const pool = require('../db');
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const router = express.Router();

router.get('/', async (req, res) => {
  const [rows] = await pool.query('SELECT * FROM products');
  res.json(rows);
});

router.post('/', auth, role('admin'), async (req, res) => {
  const { name, price, stock } = req.body;
  const [result] = await pool.execute(
    'INSERT INTO products (name, price, stock) VALUES (?, ?, ?)',
    [name, price, stock ?? 0],
  );
  res.status(201).json({ id: result.insertId, name, price, stock });
});

router.put('/:id', auth, role('admin'), async (req, res) => {
  const { name, price, stock } = req.body;
  await pool.execute(
    'UPDATE products SET name = COALESCE(?, name), price = COALESCE(?, price), stock = COALESCE(?, stock) WHERE id = ?',
    [name, price, stock, req.params.id],
  );
  res.json({ id: Number(req.params.id) });
});

router.delete('/:id', auth, role('admin'), async (req, res) => {
  await pool.execute('DELETE FROM products WHERE id = ?', [req.params.id]);
  res.status(204).send();
});

module.exports = router;
```

```js
// routes/cart.js
const express = require('express');
const pool = require('../db');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/', auth, async (req, res) => {
  const [rows] = await pool.execute(
    'SELECT ci.id, ci.quantity, p.name, p.price FROM cart_items ci JOIN products p ON ci.product_id = p.id WHERE ci.user_id = ?',
    [req.user.sub],
  );
  res.json(rows);
});

router.post('/', auth, async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  await pool.execute(
    'INSERT INTO cart_items (user_id, product_id, quantity) VALUES (?, ?, ?) ON DUPLICATE KEY UPDATE quantity = quantity + VALUES(quantity)',
    [req.user.sub, productId, quantity],
  );
  res.status(201).json({ productId, quantity });
});

router.delete('/:productId', auth, async (req, res) => {
  await pool.execute('DELETE FROM cart_items WHERE user_id = ? AND product_id = ?', [req.user.sub, req.params.productId]);
  res.status(204).send();
});

module.exports = router;
```

```js
// routes/orders.js
const express = require('express');
const pool = require('../db');
const auth = require('../middleware/auth');
const role = require('../middleware/role');
const router = express.Router();

router.post('/checkout', auth, async (req, res) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [cart] = await conn.execute(
      'SELECT ci.product_id, ci.quantity, p.price, p.stock FROM cart_items ci JOIN products p ON ci.product_id = p.id WHERE ci.user_id = ?',
      [req.user.sub],
    );
    if (cart.length === 0) throw new Error('Cart empty');
    for (const item of cart) {
      if (item.stock < item.quantity) throw new Error(`Insufficient stock for product ${item.product_id}`);
    }
    const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    const [orderRes] = await conn.execute('INSERT INTO orders (user_id, total) VALUES (?, ?)', [req.user.sub, total]);
    const orderId = orderRes.insertId;
    for (const item of cart) {
      await conn.execute(
        'INSERT INTO order_items (order_id, product_id, quantity, price) VALUES (?, ?, ?, ?)',
        [orderId, item.product_id, item.quantity, item.price],
      );
      await conn.execute('UPDATE products SET stock = stock - ? WHERE id = ?', [item.quantity, item.product_id]);
    }
    await conn.execute('DELETE FROM cart_items WHERE user_id = ?', [req.user.sub]);
    await conn.commit();
    res.status(201).json({ orderId, total });
  } catch (err) {
    await conn.rollback();
    res.status(400).json({ error: err.message });
  } finally {
    conn.release();
  }
});

router.get('/', auth, async (req, res) => {
  if (req.user.role === 'admin') {
    const [rows] = await pool.query('SELECT * FROM orders ORDER BY created_at DESC');
    return res.json(rows);
  }
  const [rows] = await pool.execute('SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC', [req.user.sub]);
  res.json(rows);
});

module.exports = router;
```

```js
// server.js
const express = require('express');
require('dotenv').config();
const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/orders');

const app = express();
app.use(express.json());
app.use('/auth', authRoutes);
app.use('/products', productRoutes);
app.use('/cart', cartRoutes);
app.use('/orders', orderRoutes);

app.listen(process.env.PORT || 3000, () => {
  console.log(`E-Commerce API on http://localhost:${process.env.PORT || 3000}`);
});
```

Auth routes can be reused from Project 4 (include role in JWT).

## 8. Explanation of Important Files

- `middleware/role.js`: Enforces role-based access.
- `routes/cart.js`: Manages per-user cart with upsert.
- `routes/orders.js`: Transactional checkout with stock decrement.

## 9. API Testing Instructions

```bash
# Admin creates product
curl -X POST http://localhost:3000/products -H "Authorization: Bearer $ADMIN_TOKEN" -H 'Content-Type: application/json' -d '{"name":"Widget","price":9.99,"stock":100}'
# Customer adds to cart
curl -X POST http://localhost:3000/cart -H "Authorization: Bearer $CUST_TOKEN" -H 'Content-Type: application/json' -d '{"productId":1,"quantity":2}'
# Checkout
curl -X POST http://localhost:3000/orders/checkout -H "Authorization: Bearer $CUST_TOKEN"
# List orders
curl http://localhost:3000/orders -H "Authorization: Bearer $CUST_TOKEN"
```

## 10. Expected Results

- Admin can manage products; customers cannot.
- Cart persists per user.
- Checkout creates order, decrements stock, clears cart.
- Customers see only their orders; admins see all.

## 11. Common Errors

- Deadlocks if transactions not released (always release connection).
- Stock not decremented due to missing transaction.
- Role not in JWT payload (sign with role).
- Duplicate cart entries (use upsert).