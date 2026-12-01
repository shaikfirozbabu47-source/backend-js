---
title: "Query Parameters"
slug: "express/query-parameters"
category: "Express.js"
description: "Accessing search‑string parameters via `req.query`."
difficulty: "beginner"
prerequisites:
  - "Route Parameters"
relatedTopics:
  - "express/route-parameters"
  - "express/request-response"
previousTopic: "express/route-parameters"
nextTopic: "express/request-response"
---

# Query Parameters

Query strings appear after `?` in a URL and are accessed via `req.query`.

## Example URL

```
/search?q=express&lang=en&sort=date
```

## Accessing values

```js
app.get('/search', (req, res) => {
  const { q, lang, sort } = req.query;
  res.json({
    query: q,
    language: lang,
    sortOrder: sort
  });
});
```

## Default values

```js
const page = req.query.page || 1;
const limit = Number(req.query.limit) || 10;
```

### Continue

- [Request & response objects](/tutorials/express/request-response)
- [Express Router](/tutorials/express/router)
