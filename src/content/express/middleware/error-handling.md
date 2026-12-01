---
title: "Error Handling (Express)"
slug: "express/middleware/error-handling"
category: "Express.js"
description: "Placeholder topic for centralized Express error middleware."
difficulty: "beginner"
prerequisites:
  - "Custom Middleware"
relatedTopics:
  - "express/middleware/custom"
  - "express/centralized-error-handling"
previousTopic: "express/middleware/custom"
nextTopic: "express/centralized-error-handling"
---

# Error Handling in Express

## Inline try/catch

```js
app.get('/users/:id', async (req, res, next) => {
  try {
    const user = await db.getUser(req.params.id);
    res.json(user);
  } catch (err) {
    next(err); // forward to global error handler
  }
});
```

## Dedicated error‑handling middleware (already shown in the centralized section)

Place this **after** all routes:

```js
app.use((err, req, res, next) => {
  console.error(err.stack);
  const status = err.statusCode || 500;
  res.status(status).json({ error: err.message });
});
```

## Common errors and status codes

| Error | Status | Message example |
|-------|--------|-----------------|
| Validation failure | 400 | "Validation error: email is required" |
| Unauthorized | 401 | "Invalid token" |
| Forbidden | 403 | "Access denied" |
| Not Found | 404 | "Resource not found" |
| Internal Server | 500 | "Unexpected error" |

### Continue

- [Centralized Error Handling](/tutorials/express/centralized-error-handling)
