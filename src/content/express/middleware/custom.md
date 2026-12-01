---
title: "Custom Middleware"
slug: "express/middleware/custom"
category: "Express.js"
description: "Placeholder topic for logging and request validation middleware."
difficulty: "beginner"
prerequisites:
  - "Express Router"
relatedTopics:
  - "express/router"
  - "express/middleware/error-handling"
previousTopic: "express/router"
nextTopic: "express/middleware/error-handling"
---

# Custom Middleware

## What is custom middleware?

Middleware functions are functions that have access to the request (`req`), response (`res`), and the next middleware function in the application’s request‑response cycle (`next`). Custom middleware lets you execute code, modify req/res, end the request cycle, or call the next middleware.

## Basic example – a logger

```js
const logger = (req, res, next) => {
  console.log(`${req.method} ${req.path} - ${new Date().toISOString()}`);
  next(); // MUST call next to continue the cycle
};

app.use(logger); // Mount the middleware globally
```

## Example – body parser (already built‑in)

```js
app.use(express.json()); // Parses JSON bodies
```

## Example – request time logger

```js
app.use((req, res, next) => {
  req.requestTime = Date.now();
  next();
});
```

## Chaining middleware

```js
app.use(
  [
    (req, res, next) => {
      console.log('Step 1');
      next();
    },
    (req, res, next) => {
      console.log('Step 2');
      next();
    }
  ]
);
```

## 404 handler (middleware that catches unknown routes)

```js
app.use((req, res) => {
  res.status(404).json({ error: 'Not Found' });
});
```

### Continue

- [Error Handling](/tutorials/express/middleware/error-handling)
