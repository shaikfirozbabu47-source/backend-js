---
title: "Sessions & Cookies"
slug: "authentication/sessions"
category: "Authentication & Authorization"
description: "Stateful session storage with server‑side sessions and HttpOnly, Secure, SameSite cookies."
difficulty: "intermediate"
prerequisites:
  - "Bcrypt"
relatedTopics:
  - "authentication/bcrypt"
  - "authentication/jwt"
previousTopic: "authentication/bcrypt"
nextTopic: "authentication/jwt"
---

# Sessions & Cookies

## How it works

1. Client sends login credentials → server verifies → creates a session stored in memory (Redis, DB, etc.).
2. Server sends a cookie containing the session ID.
3. On subsequent requests, the server reads the session ID from the cookie and looks up the session.

## Middleware example (express‑session)

```bash
npm i express-session connect-redis
```

```js
import session from 'express-session';
import Redis from 'connect-redis'.default;
import redis from 'redis';

const redisClient = redis.createClient(); // connect to Redis
app.use(session({
  store: new RedisStore({ client: redisClient }),
  secret: process.SESSION_SECRET, // rotate regularly
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production', // only sent over HTTPS
    sameSite: 'lax', // 'strict' if you never embed the site in iframes
    maxAge: 24 * 60 * 60 * 1000 // 1 day
  }
}));
```

## Security notes

- `httpOnly` prevents JavaScript access (mitigates XSS theft).
- `secure` ensures the cookie is only sent over HTTPS.
- `sameSite` helps prevent CSRF; use `'strict'` for complete isolation or `'lax'` for typical SPA usage.
- Rotate the `secret` periodically; a leaked secret compromises all sessions.

### Continue

- [JWT & Access Tokens](/tutorials/authentication/jwt)
