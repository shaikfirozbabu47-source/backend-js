---
title: "Cookie-parser"
slug: "npm-packages/cookie-parser"
category: "npm Packages"
description: "Parses the Cookie header and populates req.cookies and req.signedCookies."
difficulty: "beginner"
prerequisites: []
relatedTopics: []
previousTopic: null
nextTopic: null
---

# Cookie-parser

| Section | Details |
|---|---|
| **What it does** | Parses the `Cookie` header and populates `req.cookies` and `req.signedCookies` (when using `cookie-session` or signed cookies). |
| **Why needed** | Essential for handling user sessions, remembering preferences, and working with client‑side cookies in a secure way. |
| **Installation** | ```bash\nnpm i cookie-parser\n```<br>*(1.4.7 as of 2026, MIT)* |
| **Configuration** | ```js\nimport cookieParser from 'cookie-parser';\nconst app = express();\napp.use(cookieParser());\n// Optionally set a secret for signing cookies:\napp.use(cookieParser('my‑secret‑key'));\n``` |
| **Working example** | ```js\nimport cookieParser from 'cookie-parser';\nimport express from 'express';\nconst app = express();\napp.use(cookieParser());\n\napp.get('/', (req, res) => {\n  console.log('Cookies:', req.cookies);\n  res.cookie('theme', 'dark', { maxAge: 900000, httpOnly: true });\n  res.send('Cookie set')\n});\n\napp.listen(3000, () => console.log('Listening on 3000'));\n``` |
| **Common use cases** | - Storing session identifiers (often paired with `express-session`).\n - Remembering user preferences (theme, language).\n - API token caching on the client.\n - CSRF protection when combined with `csurf`. |
| **Common errors** | - `TypeError: cannot read property 'cookies' of undefined` – forgetting `app.use(cookieParser())` before route handlers that need `req.cookies`.\n - Signed cookie tampering if the secret is weak or exposed.\n - Cookies not sent over HTTPS (browsers may block `secure` flag). |
| **Security considerations** | - **Always use the `secure` flag** in production so cookies are only sent over HTTPS.\n - Set `httpOnly` to `true` to prevent JavaScript access ( mitigates XSS theft).\n - Rotate signing secrets periodically; never hard‑code them.\n - Use `sameSite: 'lax'` or `'strict'` to mitigate CSRF.\n - Limit cookie size (usually ≤4 KB) to avoid performance issues.\n - Consider using `express-session` with a server‑side store (Redis) rather than cookie‑based sessions for sensitive data. |
