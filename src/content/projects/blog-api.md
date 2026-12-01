---
title: "Blog API"
slug: "projects/blog-api"
category: "Projects"
description: "A blog backend with posts, comments, and user authentication."
difficulty: "advanced"
prerequisites:
  - "Express.js"
  - "JWT & Access Tokens"
  - "MySQL"
relatedTopics:
  - "authentication/jwt"
previousTopic: "projects/authentication-api"
nextTopic: "projects/ecommerce-backend-api"
---

# Project 5: Blog API

## 1. Problem Statement

Build a blog backend supporting users, posts, and comments. Posts and comments require authentication; only authors can edit/delete their own content.

## 2. Requirements

- User registration and login (JWT).
- `GET /posts` — list posts (public).
- `POST /posts` — create post (auth).
- `PUT /posts/:id` — update own post (auth + ownership).
- `DELETE /posts/:id` — delete own post (auth + ownership).
- `POST /posts/:id/comments` — add comment (auth).
- `GET /posts/:id/comments` — list comments.

## 3. Technologies Used

- Node.js, Express
- MySQL (mysql2), bcrypt, jsonwebtoken
- express-validator

## 4. Folder Structure

```
blog-api/
├── server.js
├── db.js
├── middleware/auth.js
├── routes/auth.js
├── routes/posts.js
├── routes/comments.js
├── .env
├── package.json
```

## 5. Installation Instructions

```bash
mkdir blog-api && cd blog-api
npm init -y
npm i express mysql2 bcrypt jsonwebtoken express-validator dotenv
```

Create tables:

```sql
CREATE TABLE users (id INT AUTO_INCREMENT PRIMARY KEY, username VARCHAR(50) UNIQUE, password_hash VARCHAR(255));
CREATE TABLE posts (id INT AUTO_INCREMENT PRIMARY KEY, user_id INT, title VARCHAR(200), body TEXT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (user_id) REFERENCES users(id));
CREATE TABLE comments (id INT AUTO_INCREMENT PRIMARY KEY, post_id INT, user_id INT, body TEXT, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY (post_id) REFERENCES posts(id), FOREIGN KEY (user_id) REFERENCES users(id));
```

## 6. Implementation Steps

1. Set up auth (reuse from Project 4).
2. Implement posts routes with ownership checks.
3. Implement comments routes nested under posts.
4. Wire everything in server.js.

## 7. Complete Source Code

```js
// db.js
const mysql = require('mysql2/promise');
require('dotenv').config();
module.exports = mysql.createPool({
  host: process.env.DB_HOST, user: process.env.DB_USER,
  password: process.env.DB_PASSWORD, database: process.env.DB_NAME,
  connectionLimit: 10,
});
```

```js
// middleware/auth.js
const jwt = require('jsonwebtoken');
module.exports = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.sendStatus(401);
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user; next();
  });
};
```

```js
// routes/posts.js
const express = require('express');
const pool = require('../db');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  const [rows] = await pool.query(
    'SELECT p.id, p.title, p.body, p.created_at, u.username FROM posts p JOIN users u ON p.user_id = u.id ORDER BY p.created_at DESC',
  );
  res.json(rows);
});

router.post('/', auth, async (req, res) => {
  const { title, body } = req.body;
  if (!title || !body) return res.status(400).json({ error: 'title and body required' });
  const [result] = await pool.execute(
    'INSERT INTO posts (user_id, title, body) VALUES (?, ?, ?)',
    [req.user.sub, title, body],
  );
  res.status(201).json({ id: result.insertId, title, body });
});

router.put('/:id', auth, async (req, res) => {
  const { title, body } = req.body;
  const [rows] = await pool.execute('SELECT user_id FROM posts WHERE id = ?', [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ error: 'Not found' });
  if (rows[0].user_id !== req.user.sub) return res.status(403).json({ error: 'Forbidden' });
  await pool.execute('UPDATE posts SET title = COALESCE(?, title), body = COALESCE(?, body) WHERE id = ?', [title, body, req.params.id]);
  res.json({ id: Number(req.params.id), title, body });
});

router.delete('/:id', auth, async (req, res) => {
  const [rows] = await pool.execute('SELECT user_id FROM posts WHERE id = ?', [req.params.id]);
  if (rows.length === 0) return res.status(404).json({ error: 'Not found' });
  if (rows[0].user_id !== req.user.sub) return res.status(403).json({ error: 'Forbidden' });
  await pool.execute('DELETE FROM posts WHERE id = ?', [req.params.id]);
  res.status(204).send();
});

module.exports = router;
```

```js
// routes/comments.js
const express = require('express');
const pool = require('../db');
const auth = require('../middleware/auth');
const router = express.Router({ mergeParams: true });

router.get('/', async (req, res) => {
  const [rows] = await pool.execute(
    'SELECT c.id, c.body, c.created_at, u.username FROM comments c JOIN users u ON c.user_id = u.id WHERE c.post_id = ? ORDER BY c.created_at ASC',
    [req.params.postId],
  );
  res.json(rows);
});

router.post('/', auth, async (req, res) => {
  const { body } = req.body;
  if (!body) return res.status(400).json({ error: 'body required' });
  const [result] = await pool.execute(
    'INSERT INTO comments (post_id, user_id, body) VALUES (?, ?, ?)',
    [req.params.postId, req.user.sub, body],
  );
  res.status(201).json({ id: result.insertId, body });
});

module.exports = router;
```

```js
// server.js
const express = require('express');
require('dotenv').config();
const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');
const commentRoutes = require('./routes/comments');

const app = express();
app.use(express.json());
app.use('/auth', authRoutes);
app.use('/posts', postRoutes);
app.use('/posts/:postId/comments', commentRoutes);

app.listen(process.env.PORT || 3000, () => {
  console.log(`Blog API on http://localhost:${process.env.PORT || 3000}`);
});
```

## 8. Explanation of Important Files

- `routes/posts.js`: CRUD with ownership enforcement.
- `routes/comments.js`: Nested comments under posts using `mergeParams`.
- `middleware/auth.js`: JWT verification.

## 9. API Testing Instructions

```bash
# Register & login (see Project 4)
# Create post
curl -X POST http://localhost:3000/posts -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' -d '{"title":"Hello","body":"First post"}'
# List
curl http://localhost:3000/posts
# Comment
curl -X POST http://localhost:3000/posts/1/comments -H "Authorization: Bearer $TOKEN" -H 'Content-Type: application/json' -d '{"body":"Nice post"}'
curl http://localhost:3000/posts/1/comments
```

## 10. Expected Results

- Public can read posts/comments.
- Authenticated users create content.
- Only authors can modify/delete their posts.

## 11. Common Errors

- `Cannot POST /posts/:postId/comments`: route mounting order or missing mergeParams.
- Ownership check compares user id incorrectly (string vs number).
- SQL foreign key violations if user/post missing.