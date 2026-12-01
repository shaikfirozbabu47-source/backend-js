---
title: "Express"
slug: "npm-packages/express"
category: "npm Packages"
description: "Minimalist web framework for routing, middleware, and REST APIs in Node.js."
difficulty: "beginner"
prerequisites: []
relatedTopics: []
previousTopic: null
nextTopic: null
---

# Express

| Section | Details |
|---|---|
| **What it does** | Minimalist web framework for Node.js that provides a robust set of features for building web and mobile APIs. |
| **Why needed** | Core of the server; handles routing, middleware, request/response cycle, and integrates seamlessly with other middleware packages. |
| **Installation** | ```bash\nnpm i express\n```<br>*(Latest as of 2026: v5.3.0, MIT license)* |
| **Configuration** | Create an `index.js` (or `server.js`) and call `express()`.<br>Typical setup:```js\nimport express from 'express';\nconst app = express();\nconst PORT = process.env.PORT || 3000;\napp.listen(PORT, () => console.log(`Server running on ${PORT}`));\n``` |
| **Working example** | ```js\nimport express from 'express';\nconst app = express();\napp.get('/', (req, res) => res.send('Hello World'));\napp.listen(3000, () => console.log('Listening on port 3000'));\n``` |
| **Common use cases** | - Routing (GET, POST, PUT, DELETE)<br>- Middleware composition<br>- Static file serving (`express.static`)\n- Body‑parser integration (via `express.json()`) |
| **Common errors** | - `Cannot GET /path` – missing route handler.<br>- `TypeError: app.use is not a function` – passing non‑middleware.<br>- Port already in use – change `PORT` or kill existing process. |
| **Security considerations** | - Always keep Express up‑to‑date to patch vulnerabilities.<br>- Use `helmet` (next package) to set HTTP headers.<br>- Validate and sanitize all user inputs.<br>- Enable `trust proxy` only if behind a reverse proxy. |
