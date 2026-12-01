---
title: "Validation"
slug: "express/validation"
category: "Express.js"
description: "Using express‑validator (or similar) to sanitize and validate incoming payloads."
difficulty: "intermediate"
prerequisites:
  - "REST API Development"
relatedTopics:
  - "express/rest-api"
  - "express/centralized-error-handling"
previousTopic: "express/rest-api"
nextTopic: "express/centralized-error-handling"
---

# Validation

## Why validate?

- Prevent malformed or malicious data from entering your database.
- Provide clear, user‑friendly error messages.
- Enforce business rules at the API boundary.

## Using `express‑validator`

Install:

```bash
npm i express-validator
```

## Basic example

```js
import { body, param, validationResult } from 'express-validator';

app.post(
  '/users',
  [
    body('email').isEmail().withMessage('Must be a valid email'),
    body('password')
      .isLength({ min: 8 })
      .withMessage('Password must be at least 8 characters'),
  ],
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    // proceed with creating the user
    next();
  }
);
```

## Running the validator middleware

```js
// You can also attach the middleware directly:
app.post(
  '/items',
  body('name').optional().isString(),
  (req, res) => {
    // req.isValid() is available if using the matchedData approach
    res.json(req.body);
  }
);
```

## Common sanitizers

```js
body('username').trim().escape(); // removes whitespace & HTML entities
```

## Central error handling integration

When validation fails, the error middleware (see next topic) catches the `validationResult` and sends a consistent 400 response.

### Continue

- [Centralized Error Handling](/tutorials/express/centralized-error-handling)
