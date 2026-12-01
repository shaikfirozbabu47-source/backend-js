---
title: "Rate Limiting & Security"
slug: "advanced-backend/security"
category: "Advanced Backend"
description: "Rate limiting, CORS, security headers, and abuse prevention for production Node.js APIs."
difficulty: "intermediate"
prerequisites:
  - "Express.js"
  - "Middleware Pipeline"
relatedTopics:
  - "advanced-backend/caching"
  - "advanced-backend/logging"
  - "authentication/rbac"
previousTopic: "advanced-backend/caching"
nextTopic: "advanced-backend/logging"
---

# Rate Limiting & Security

Production APIs must defend against abuse, brute force, and common web attacks. This module covers rate limiting, CORS, security headers, and input hygiene.

## Rate Limiting

Limits how many requests a client can make in a time window. Protects against brute-force login attempts and DoS.

```js
import rateLimit from 'express-rate-limit';

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // per IP
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);
```

Stricter limit for auth endpoints:

```js
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 5 });
app.use('/api/auth/login', authLimiter);
```

For distributed systems, use a Redis-backed store (`rate-limit-redis`) so limits are shared across instances.

## CORS

Controls which origins may call your API from a browser.

```js
import cors from 'cors';

app.use(cors({
  origin: ['https://app.example.com'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));
```

Avoid `origin: '*'` when using cookies/authorization. Prefer an allowlist.

## Security Headers (Helmet)

```js
import helmet from 'helmet';
app.use(helmet());

// Content Security Policy
app.use(helmet.contentSecurityPolicy({
  directives: {
    defaultSrc: ["'self'"],
    scriptSrc: ["'self'"],
    imgSrc: ["'self'", 'data:'],
  },
}));
```

Helmet sets `X-Frame-Options`, `X-Content-Type-Options`, `Strict-Transport-Security`, and more.

## Input Validation & Sanitization

Never trust client input. Validate and sanitize on the server.

```js
import { body, validationResult } from 'express-validator';

app.post('/register', [
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 }).trim(),
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  // proceed
});
```

## Other Hardening Practices

- Use `express.json({ limit: '10kb' })` to prevent large payload DoS.
- Disable `X-Powered-By` (Helmet does this).
- Enforce HTTPS via HSTS and reverse proxy.
- Keep dependencies updated; run `npm audit`.
- Store secrets in environment variables, never in code.
- Use parameterized queries to prevent SQL injection.
- Hash passwords with bcrypt/argon2.

## Common Errors

- CORS preflight (`OPTIONS`) failing due to missing methods/headers.
- Rate limiter counting health checks, causing false positives (skip with `skip` option).
- Helmet CSP breaking inline scripts/styles.

## Security Considerations

- Apply rate limiting before authentication to protect login endpoints.
- Combine rate limiting with account lockout for repeated failures.
- Log and alert on repeated 429/401 responses.
- Review allowed origins and methods regularly.
- Treat all external input as hostile; validate at boundaries.

## Summary

Layer defenses: security headers, strict CORS, rate limiting, input validation, and dependency hygiene. No single control is sufficient; combine them and monitor for anomalies.