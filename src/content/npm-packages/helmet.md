---
title: "Helmet"
slug: "npm-packages/helmet"
category: "npm Packages"
description: "Sets defensive HTTP security headers in Express applications."
difficulty: "beginner"
prerequisites: []
relatedTopics: []
previousTopic: null
nextTopic: null
---

# Helmet

| Section | Details |
|---|---|
| **What it does** | Sets various HTTP response headers to secure the app (e.g., `X-Frame-Options`, `X-Content-Type-Options`, `Content-Security-Policy`). |
| **Why needed** | Hardens the application against common web attacks like click‑jacking, MIME‑type sniffing, and XSS via header injection. |
| **Installation** | ```bash\nnpm i helmet\n```<br>*(7.1.0 as of 2026, MIT)* |
| **Configuration** | ```js\nimport helmet from 'helmet';\nconst app = express();\napp.use(helmet());\n```\nFine‑tune if needed:\n```js\napp.use(helmet.contentSecurityPolicy({\n  directives: {\n    defaultSrc: ["'self'"],\n    scriptSrc: ["'self'", "'unsafe-inline'"]\n  }\n}));\n``` |
| **Working example** | ```js\nimport helmet from 'helmet';\nimport express from 'express';\nconst app = express();\napp.use(helmet());\napp.get('/', (req, res) => res.send('Secure'));\napp.listen(3000);\n``` |
| **Common use cases** | - Adding `X-XSS-Protection`, `X-Frame-Options DENY`, `Strict-Transport-Security`.\n - Preventing MIME‑type sniffing (`X-Content-Type-Options: nosniff`).\n - Implementing a custom CSP for your application. |
| **Common errors** | - `Cannot read property 'push' of undefined` – usually when customizing CSP directives incorrectly.\n - Breaking existing functionality if you block certain origins or scripts without updating your front‑end.\n - CSP reporting needs a separate endpoint if you want to collect violation reports. |
| **Security considerations** - **Never disable helmet** without a thorough security review.\n - Review generated headers with tools like `securityheaders.com`.\n - If you need to embed your site (e.g., iframes), set `X-Frame-Options` to `SAMEORIGIN` or configure CSP `frame‑ancestors`.\n - Keep helmet updated; it receives regular security fixes. |
