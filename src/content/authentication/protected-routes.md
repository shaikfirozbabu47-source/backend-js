---
title: "Protected Routes"
slug: "authentication/protected-routes"
category: "Authentication & Authorization"
description: "How to secure API routes using JWT middleware and role checks."
difficulty: "intermediate"
prerequisites:
  - "Refresh Tokens"
relatedTopics:
  - "authentication/refresh-tokens"
  - "authentication/rbac"
previousTopic: "authentication/refresh-tokens"
nextTopic: "authentication/rbac"
---

# Protected Routes

## Basic JWT protection (already shown in the JWT topic)

```js
import jwt from 'jsonwebtoken';

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
}
```

## Applying the middleware

```js
import express from 'express';
const router = express.Router();

// Every route below needs a valid JWT
router.get('/', authenticateToken, (req, res) => {
  res.json({ message: `Hello ${req.user.username}` });
});

router.post('/', authenticateToken, async (req, res) => {
  // create resource, using req.user.id etc.
  res.status(201).json({ ok: true });
});

export default router;
```

## Role‑based access (intro)

```js
function authorize(allowedRoles) {
  return (req, res, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    next();
  };
}
```

```js
router.get('/admin', authenticateToken, authorize(['admin']), (req, res) => {
  res.json({ adminOnly: true });
});
```

### Continue

- [Role‑Based Access Control](/tutorials/authentication/rbac)
