---
title: "Structured Logging"
slug: "advanced-backend/logging"
category: "Advanced Backend"
description: "Request tracing, structured logs, and production logging practices for Node.js backends."
difficulty: "intermediate"
prerequisites:
  - "Express.js"
  - "Middleware Pipeline"
relatedTopics:
  - "advanced-backend/security"
  - "advanced-backend/testing"
previousTopic: "advanced-backend/security"
nextTopic: "advanced-backend/testing"
---

# Structured Logging

Logs are the primary observability tool for backend services. Structured (JSON) logging makes logs searchable, filterable, and machine-parseable.

## Why Structured Logging

- Plain text logs are hard to query at scale.
- JSON logs integrate with log aggregators (ELK, Datadog, Loki).
- Consistent fields enable dashboards and alerts.

## Popular Libraries

- **pino** — fast, low-overhead JSON logger.
- **winston** — flexible, multi-transport.
- **morgan** — HTTP request logging middleware.

```bash
npm i pino pino-http
```

## Basic Setup with Pino

```js
import pino from 'pino';
const logger = pino({ level: process.env.LOG_LEVEL || 'info' });

logger.info({ userId: 42 }, 'User logged in');
logger.error({ err }, 'Failed to process payment');
```

## HTTP Request Logging

```js
import pinoHttp from 'pino-http';
app.use(pinoHttp({ logger }));
```

Each request gets a log line with method, URL, status, and response time, plus a request ID.

## Request Tracing with Correlation IDs

Propagate a unique ID through the request lifecycle and downstream calls.

```js
import { randomUUID } from 'crypto';

app.use((req, res, next) => {
  req.id = req.headers['x-request-id'] || randomUUID();
  res.setHeader('X-Request-Id', req.id);
  next();
});
```

Include `req.id` in every log entry to correlate logs across services.

## Log Levels

- `trace` / `debug` — development details.
- `info` — normal operations.
- `warn` — unexpected but handled.
- `error` — failures requiring attention.
- `fatal` — process cannot continue.

Set level via environment: `LOG_LEVEL=warn` in production.

## What to Log

- Request method, path, status, duration.
- User ID (not PII-heavy data).
- Errors with stack traces.
- Business events (order placed, payment failed).

## What NOT to Log

- Passwords, tokens, secrets.
- Full request bodies with sensitive data.
- Credit card numbers, SSNs.

Redact sensitive fields:

```js
const logger = pino({
  redact: ['req.headers.authorization', 'password', 'token'],
});
```

## Log Transport & Rotation

- Development: pretty-print to console (`pino-pretty`).
- Production: write JSON to stdout; let the platform (Docker, systemd, cloud) collect.
- Use log rotation (`rotating-file-stream` or platform-level) to prevent disk fill.

## Common Mistakes

- Using `console.log` in production (no levels, no structure).
- Logging synchronously to disk in hot paths (blocks event loop).
- Missing correlation IDs across microservices.
- Logging too verbosely (cost and noise).

## Security Considerations

- Never log secrets or full tokens.
- Restrict log file permissions.
- Sanitize user input before logging to prevent log injection.
- Centralize logs; avoid storing sensitive data long-term.

## Summary

Adopt a structured logger, propagate request IDs, redact sensitive fields, and tune log levels per environment. Logs should answer "what happened, for whom, and why" without exposing secrets.