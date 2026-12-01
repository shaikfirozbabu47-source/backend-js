---
title: "Authentication API"
slug: "projects/authentication-api"
category: "Projects"
description: "A JWT-based authentication API with registration, login, and protected routes."
difficulty: "intermediate"
prerequisites:
  - "Express.js"
  - "JWT & Access Tokens"
  - "Bcrypt"
relatedTopics:
  - "authentication/jwt"
  - "authentication/bcrypt"
previousTopic: "projects/student-management-api"
nextTopic: "projects/blog-api"
---

# Project 4: Authentication API

## 1. Problem Statement

Build an authentication service with user registration, login, and a protected profile route using JWT and bcrypt.

## 2. Requirements

- `POST /auth/register` — create user with hashed password.
- `POST /auth/login` — verify credentials, return JWT.
- `GET /auth/profile` — protected route requiring valid JWT.
- Store users in MySQL.
- Validate input with express-validator.

## 3. Technologies Used

- Node.js, Express
- MySQL (mysql2), bcrypt, jsonwebtoken
- express-validator, dotenv

## 4. Folder Structure

```
auth-api/
├── server.js
├── db.js
├── routes/auth.js
├── middleware/auth.js
├── .env
├── package.json
```

## 5. Installation Instructions

```bash
mkdir auth-api && cd auth-api
npm init -y
npm i express mysql2 bcrypt jsonwebtoken express-validator dotenv
```

Create users table:

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'user'
);
```

## 6. Implementation Steps

1. Configure env (DB creds, JWT secret).
2. Create DB pool.
3. Implement register/login routes with validation.
4. Create JWT auth middleware.
5. Protect profile route.

## 7. Complete Source Code

```js
// .env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=secret
DB_NAME=authdb
JWT_SECRET=supersecret
PORT=3000
```

```js
// db.js
const mysql = require('mysql2/promise');
require('dotenv').config();
const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 10,
});
module.exports = pool;
```

```js
// middleware/auth.js
const jwt = require('jsonwebtoken');
module.exports = (req, res, next) => {
  const header = req.headers.authorization;
  const token = header && header.split(' ')[1];
  if (!token) return res.sendStatus(401);
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};
```

```js
// routes/auth.js
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const pool = require('../db');
const router = express.Router();

router.post('/register', [
  body('username').isLength({ min: 3 }),
  body('password').isLength({ min: 6 }),
], async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { username, password } = req.body;
  const hash = await bcrypt.hash(password, 12);
  try {
    const [result] = await pool.execute(
      'INSERT INTO users (username, password_hash) VALUES (?, ?)',
      [username, hash],
    );
    res.status(201).json({ id: result.insertId, username });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return res.status(409).json({ error: 'Username taken' });
    res.status(500).json({ error: 'Server error' });
  }
});

router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  const [rows] = await pool.execute('SELECT * FROM users WHERE username = ?', [username]);
  if (rows.length === 0) return res.status(401).json({ error: 'Invalid credentials' });
  const user = rows[0];
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

router.get('/profile', require('../middleware/auth'), async (req, res) => {
  const [rows] = await pool.execute('SELECT id, username, role FROM users WHERE id = ?', [req.user.sub]);
  res.json(rows[0]);
});

module.exports = router;
```

```js
// server.js
const express = require('express');
require('dotenv').config();
const authRoutes = require('./routes/auth');

const app = express();
app.use(express.json());
app.use('/auth', authRoutes);

app.listen(process.env.PORT || 3000, () => {
  console.log(`Auth API on http://localhost:${process.env.PORT || 3000}`);
});
```

## 8. Explanation of Important Files

- `middleware/auth.js`: Verifies JWT and attaches user to request.
- `routes/auth.js`: Registration, login, protected profile.

## 9. API Testing Instructions

```bash
# Register
curl -X POST http://localhost:3000/auth/register -H 'Content-Type: application/json' -d '{"username":"alice","password":"secret123"}'
# Login
TOKEN=$(curl -s -X POST http://localhost:3000/auth/login -H 'Content-Type: application/json' -d '{"username":"alice","password":"secret123"}' | jq -r .token)
# Profile
curl http://localhost:3000/auth/profile -H "Authorization: Bearer $TOKEN"
```

## 10. Expected Results

- Register creates user with hashed password.
- Login returns JWT.
- Profile returns user data with valid token; 401/403 otherwise.

## 11. Common Errors

- `JsonWebTokenError`: malformed token or wrong secret.
- `TokenExpiredError`: token past expiry.
- Storing plain passwords (must hash).
- Forgetting `Bearer ` prefix.