---
title: "Jsonwebtoken"
slug: "npm-packages/jsonwebtoken"
category: "npm Packages"
description: "Sign and verify JSON Web Tokens (JWT) for stateless API authentication."
difficulty: "beginner"
prerequisites: []
relatedTopics: []
previousTopic: null
nextTopic: null
---

# Jsonwebtoken

| Section | Details |
|---|---|
| **What it does** | Creates and validates JSON Web Tokens (JWT) for authentication and information exchange. |
| **Why needed** | Stateless authentication: client sends token on each request; server verifies signature without looking up a session store. |
| **Installation** | ```bash\nnpm i jsonwebtoken\n```<br>*(v9.0.2 as of 2026, MIT)* |
| **Configuration** | Generate a secret (or use an env variable).<br>`const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key';`\nSet expiration: `const expiresIn = '1h';` |
| **Working example** | ```js\nimport jwt from 'jsonwebtoken';\nimport express from 'express';\nimport 'dotenv/config';\n\nconst app = express();\napp.use(express.json());\n\n// Generate token on login\napp.post('/login', (req, res) => {\n  const { username, password } = req.body;\n  // ... verify password against DB\n  const token = jwt.sign({ sub: username }, process.env.JWT_SECRET, { expiresIn: '1h' });\n  res.json({ token });\n});\n\n// Protect a route\nfunction authenticateToken(req, res, next) {\n  const authHeader = req.headers['authorization'];\n  const token = authHeader && authHeader.split(' ')[1]; // Bearer <token>\n  if (!token) return res.sendStatus(401);\n  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {\n    if (err) return res.sendStatus(403);\n    req.user = user;\n    next();\n  });\n}\n\napp.get('/profile', authenticateToken, (req, res) => {\n  res.json({ message: `Hello ${req.user.sub}` });\n});\n\napp.listen(3000, () => console.log('Listening on 3000'));\n``` |
| **Common use cases** | - Session‑less authentication (SPA, mobile apps).\n- Role‑based access (embed role claim in payload).\n- Token revocation via blacklist or short expiry + refresh‑token flow.\n- Securely transmitting user ID between services. |
| **Common errors** | - `JsonWebTokenError: jwt malformed` – malformed token string.\n - `TokenExpiredError` – token past its `expiresIn`.\n - `invalid signature` – wrong secret or key mismatch.\n - Forgetting `Bearer ` prefix when sending token. |
| **Security considerations** | - **Keep `JWT_SECRET` secret** and rotate periodically.\n- Use **HMAC SHA‑256** (`HS256`) for simple apps; consider RSA signatures for multi‑service environments.\n- Set short lifespan for access tokens (15‑60 min) and use refresh tokens for long‑term sessions.\n- Include only minimal claims (sub, role, iat, exp).\n- Always verify token signature on the server; never trust client payload.\n- Use `algorithms: ['HS256']` explicitly to avoid algorithm confusion attacks. |
