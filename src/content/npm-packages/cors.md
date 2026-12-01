---
title: "Cors"
slug: "npm-packages/cors"
category: "npm Packages"
description: "Express middleware for configuring Cross-Origin Resource Sharing headers."
difficulty: "beginner"
prerequisites: []
relatedTopics: []
previousTopic: null
nextTopic: null
---

# Cors

| Section | Details |
|---|---|
| **What it does** | Enables Cross‑Origin Resource Sharing, allowing your API to be accessed from different domains. |
| **Why needed** | Modern front‑ends (React, Vue, etc.) run on different ports/origins; CORS headers are required for browsers to allow the API calls. |
| **Installation** | ```bash\nnpm i cors\n```<br>*(v2.8.5 as of 2026, MIT)* |
| **Configuration** | Basic usage:\n```js\nimport cors from 'cors';\nconst app = express();\napp.use(cors()); // Enable CORS for all routes\n```\nYou can customize:\n```js\napp.use(cors({\n  origin: 'https://myfrontend.com',\n  methods: ['GET', 'POST'],\n  allowedHeaders: ['Content-Type', 'Authorization']\n}));\n``` |
| **Working example** | ```js\nimport cors from 'cors';\nimport express from 'express';\nconst app = express();\napp.use(cors());\napp.get('/data', (req, res) => res.json({ data: 'hello' }));\napp.listen(3000);\n``` |
| **Common use cases** | - Allowing a React app at `localhost:3000` to call an Express API at `localhost:4000`.\n - Restricting which origins may access the API (production).\n - Enabling credentials (`cookies`, `authorization` headers) with `credentials: true`. |
| **Common errors** | - `Cannot read property 'headers' of undefined` – forgetting `app.use(cors())` or misplacing it after `express.json()`.\n - Credentials not working – need `credentials: true` and the origin must be a specific domain (not `*` ) when using credentials.\n - Preflight `OPTIONS` requests failing – ensure `optionsSuccessStatus: 204` if old IE needed. |
| **Security considerations** | - **Avoid `origin: '*'`** when you need cookies/authorization; use specific origins.\n - When using `credentials: true`, the origin must be a concrete domain, not a wildcard.\n - Regularly audit allowed methods/headers; do not expose unnecessary endpoints.\n - Use `cors` with the least permissive configuration that satisfies your frontend needs. |
