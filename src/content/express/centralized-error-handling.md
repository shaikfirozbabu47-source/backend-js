---
title: "Centralized Error Handling"
slug: "express/centralized-error-handling"
category: "Express.js"
description: "Global error‑handling middleware pattern to catch and format errors consistently."
difficulty: "intermediate"
prerequisites:
  - "Validation"
relatedTopics:
  - "express/validation"
  - "express/rest-api"
previousTopic: "express/validation"
nextTopic: null
---

# Centralized Error Handling

## The problem

Without a global handler, each route may have its own try/catch, leading to duplicated code and inconsistent error formats.

## Solution: error‑handling middleware

Place this **after** all other middleware and routes:

```js
app.use((err, req, res, next) => {
  // Log the error (avoid sending stack traces in production)
  console.error(err.stack);

  // Determine status code
  const status = err.statusCode || 500;

  // Send a consistent JSON response
  res.status(status).json({
    error: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
  });
});
```

## Example usage

```js
import express from 'express';
import userRouter from './routes/userRoutes';

const app = express();
app.use(express.json());

// Routes
app.use('/api/users', userRouter);

// Global error handler (must be last!)
app.use((err, req, res, next) => {
  const status = err.statusCode || 500;
  res.status(status).json({ error: err.message });
});

app.listen(3000, () => console.log('Server running on port 3000'));
```

## Creating custom error classes

```js
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    Error.captureStackTrace(this, this.constructor);
  }
}

// Usage in a controller
try {
  // some async operation that may fail
  throw new AppError('User not found', 404);
} catch (err) {
  next(err); // forwards to the global handler
});
```

## Benefits

- **Consistent shape** of error JSON across the whole API.
- **Separation of concerns** – route handlers stay focused on business logic.
- **Easier debugging** – central log output.
- **Production safety** – omit stack traces when `NODE_ENV=production`.

### 📌 Quick checklist

- [ ] Error‑handling middleware is the **last** `app.use()` call.
- [ ] All route handlers call `next(err)` on errors.
- [ ] Custom `AppError` (or similar) class sets `statusCode`.
- [ ] Response format includes `error` message and, in development, `stack`.
