---
title: "Express-validator"
slug: "npm-packages/express-validator"
category: "npm Packages"
description: "Powerful set of validators and sanitization for Express request data."
difficulty: "beginner"
prerequisites: []
relatedTopics: []
previousTopic: null
nextTopic: null
---

# Express-validator

| Section | Details |
|---|---|
| **What it does** | Powerful set of validators and sanitization for Express request data (body, query, params, headers). |
| **Why needed** | Input validation is critical to prevent injection, malformed data, and to enforce business rules before processing. |
| **Installation** | ```bash\nnpm i express-validator\n```<br>*(7.2.0 as of 2026, MIT)* |
| **Configuration** | Use the middleware chain:\n```js\nimport { body, param, validationResult } from 'express-validator';\n\napp.post('/register', [\n  body('email').isEmail().withMessage('Invalid email'),\n  body('password').isLength({ min: 8 }).withMessage('Password must be at least 8 chars'),\n  (req, res, next) => {\n    const errors = validationResult(req);\n    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });\n    next();\n  }\n],\n  async (req, res) => {\n    // proceed with safe data\n  }\n);\n``` |
| **Working example** | ```js\nimport { body, param, validationResult } from 'express-validator';\nimport express from 'express';\nconst app = express();\n\napp.put('/item/:id', [\n  param('id').isInt().withMessage('ID must be an integer'),\n  body('name').optional().isLength({ max: 50 }).withMessage('Name too long'),\n  (req, res, next) => {\n    const errors = validationResult(req);\n    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });\n    next();\n  }\n],\n  (req, res) => {\n    res.json({ message: 'Validated', id: req.params.id, name: req.body.name });\n  }\n);\n\napp.listen(3000);\n``` |
| **Common use cases** | - Register / login forms (email format, password strength).\n - API endpoint parameter validation (ID must be integer, slug format).\n - Sanitizing user‑generated content (HTML stripping).\n - Centralizing error responses with consistent format. |
| **Common errors** | - Forgetting to call `next()` after handling errors – leads to hanging request.\n - Using `optional()` incorrectly – may still run validation on `undefined`.\n - Not mapping validation errors to a client‑friendly format.\n - Overlooking `matchedData()` vs `validationResult()` – choose based on whether you need only the data that passed validation. |
| **Security considerations** | - **Never trust client‑side validation**; always re‑validate on the server.\n - Use `trim()`, `escape()` sanitizers to mitigate XSS.\n - Combine with `bcrypt`/`jwt` to ensure only valid, authenticated users perform actions.\n - Log validation failures for audit but **do not leak** raw input in production error messages.\n - Keep the list of allowed values enumerated (e.g., enum validator) rather than relying on regex alone when possible. |
