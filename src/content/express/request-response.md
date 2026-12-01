---
title: "Request & Response Objects"
slug: "express/request-response"
category: "Express.js"
description: "Exploring `req` (method, headers, body, params) and `res` (status, json, send)."
difficulty: "beginner"
prerequisites:
  - "Query Parameters"
relatedTopics:
  - "express/query-parameters"
  - "express/router"
previousTopic: "express/query-parameters"
nextTopic: "express/router"
---

# Request & Response Objects

## The request object (`req`)

| Property | Description |
|----------|-------------|
| `req.method` | HTTP method (GET, POST, etc.) |
| `req.url` | Original URL string |
| `req.path` | Path portion of the URL |
| `req.query` | Parsed query-string object |
| `req.params` | Route parameter object |
| `req.body` | Parsed request body (after `express.json()`) |
| `req.headers` | HTTP headers object |
| `req.ip` | Client IP address |

## The response object (`res`)

| Method | Description |
|--------|-------------|
| `res.status(code)` | Set status code, returns `res` for chaining |
| `res.json(obj)` | Send JSON response |
| `res.send(string|obj)` | Send text or JSON (auto‑detect) |
| `res.status(404).send('Not Found')` | Combined example |
| `res.redirect('/')` | Redirect to another route |

## Typical pattern

```js
app.get('/api/health', (req, res) => {
  const { query } = req;
  // perform checks
  res.status(200).json({ status: 'OK', timestamp: new Date() });
});
```

### Continue

- [Express Router](/tutorials/express/router)
- [Controllers](/tutorials/express/controllers)
