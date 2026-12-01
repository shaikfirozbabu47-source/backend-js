---
title: "Route Parameters"
slug: "express/route-parameters"
category: "Express.js"
description: "Extracting dynamic values from URLs using `:param` syntax."
difficulty: "beginner"
prerequisites:
  - "HTTP Methods"
relatedTopics:
  - "express/http-methods"
  - "express/routing"
previousTopic: "express/http-methods"
nextTopic: "express/query-parameters"
---

# Route Parameters

Route parameters are used to capture values specified at positions in the URL.

## Syntax

```js
app.get('/users/:id', (req, res) => {
  const { id } = req.params;
  res.json({ userId: id });
});
```

## Example: user profile

```js
app.get('/users/:id/profile', (req, res) => {
  const { id } = req.params;
  // fetch profile for user `id`
  res.json({ userId: id, theme: 'dark' });
});
```

## Multiple parameters

```js
app.get('/posts/:year/:month/:day', (req, res) => {
  const { year, month, day } = req.params;
  res.json({ date: `${year}-${month}-${day}` });
});
```

### Continue

- [Query parameters](/tutorials/express/query-parameters)
- [Request & response objects](/tutorials/express/request-response)
