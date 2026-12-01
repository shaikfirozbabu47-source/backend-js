---
title: "Morgan"
slug: "npm-packages/morgan"
category: "npm Packages"
description: "HTTP request logger middleware for Express."
difficulty: "beginner"
prerequisites: []
relatedTopics: []
previousTopic: null
nextTopic: null
---

# Morgan

| Section | Details |
|---|---|
| **What it does**** | HTTP request logger middleware for Express. Provides development‑friendly output (method, URL, status, response time) and a mechanism for logging to files. |
| **Why needed** | Essential for debugging, monitoring, and audit trails; also helps detect malformed requests or performance bottlenecks. |
| **Installation** | ```bash\nnpm i morgan\n```<br>*(1.10.0 as of 2026, MIT)* |
| **Configuration** | Basic:\n```js\nimport morgan from 'morgan';\nconst app = express();\napp.use(morgan('dev'));\n```\nFormats:\n - `'dev'` – concise colored output (good for console).\n - `'combined'` – Apache/Nginx combined format.\n - `'short'` – short format.\n - Custom: `morgan((tokens, req, res) => ...)` |
| **Working example** | ```js\nimport morgan from 'morgan';\nimport express from 'express';\nconst app = express();\napp.use(morgan('dev'));\napp.get('/test', (req, res) => res.send('ok'));\napp.listen(3000);\n``` |
| **Common use cases** | - Development console logging to see request velocity.\n - Production logging to a file: `morgan('combined', { stream: { write: (msg) => fs.appendFile('access.log', msg + '\\n') } })`.\n - Measuring response time to identify slow endpoints. |
| **Common errors** | - Double logging if `morgan` is used after `express.json()` and another logger.\n - Performance impact in high‑throughput apps if logging to disk synchronously; use async stream.\n - Mis‑formatted custom tokens causing `TypeError`. |
| **Security considerations** | - Do **not** log sensitive data (passwords, tokens). Use a custom formatter to strip or mask such fields.\n - Ensure log files are stored securely (restrict permissions) and rotated to avoid disk‑fill attacks.\n - In production, consider sending logs to a centralized service (Elastic, Datadog) rather than local files. |
