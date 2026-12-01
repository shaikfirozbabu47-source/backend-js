---
title: "JWT & Access Tokens"
slug: "authentication/jwt"
category: "Authentication & Authorization"
description: "JSON Web Tokens: signing, verification, access token lifecycle, and storage."
difficulty: "intermediate"
prerequisites:
  - "Sessions & Cookies"
relatedTopics:
  - "authentication/sessions"
  - "authentication/refresh-tokens"
previousTopic: "authentication/sessions"
nextTopic: "authentication/refresh-tokens"
---

# JWT & Access Tokens

## What is a JWT?

A JWT consists of three Base64‑urlencoded parts: **header**, **payload**, **signature**.

```text
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.xxx.yyy
```

## Signing (creation)

```bash
npm i jsonwebtoken
```

```js
import jwt from 'jsonwebtoken';

const token = jwt.sign(
  { sub: userId, role: 'user' },   // payload
  process.env.JWT_SECRET,          // secret key
  { expiresIn: '15m' }             // access token lifespan
);
```

## Verification (middleware)

```js
function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>

  if (!token) return res.sendStatus(401);

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403); // invalid/expired
    req.user = user;
    next();
  });
}
```

## Access vs Refresh Tokens

- **Access token**: short‑lived (15‑30 min), used for API calls.
- **Refresh token**: long‑lived (7‑30 days), stored HTTP‑only cookie or secure storage; used to obtain a new access token without re‑logging in.

```js
// Refresh endpoint
app.post('/token/refresh', async (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken) return res.sendStatus(401);
  jwt.verify(refreshToken, process.env.REFRESH_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    // issue new access token
    const newAccess = jwt.sign({ sub: user.sub, role: user.role },
                                 process.env.JWT_SECRET, { expiresIn: '15m' });
    res.json({ accessToken: newAccess });
  });
});
```

### Continue

- [Refresh Tokens](/tutorials/authentication/refresh-tokens)
