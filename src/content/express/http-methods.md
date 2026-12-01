---
title: "HTTP Methods in Express"
slug: "express/http-methods"
category: "Express.js"
description: "Using GET, POST, PUT, PATCH, DELETE and understanding status codes."
difficulty: "beginner"
prerequisites:
  - "Creating an Express Server"
relatedTopics:
  - "express/routing"
  - "express/route-parameters"
previousTopic: "express/creating-server"
nextTopic: "express/routing"
---

# HTTP Methods

Express routes are bound to an HTTP method. The most common are:

| Method | Typical use |
|--------|--------------|
| **GET** | Retrieve a resource |
| **POST** | Create a new resource |
| **PUT** | Replace a resource entirely |
| **PATCH** | Partially update a resource |
| **DELETE** | Remove a resource |

## Example: CRUD routes

```js
import express from 'express';
const app = express();
app.use(express.json());

// GET – fetch all items
app.get('/items', (req, res) => {
  res.json([{ id: 1, name: 'Widget' }]);
});

// POST – create a new item
app.post('/items', (req, res) => {
  const newItem = req.body;
  // normally you'd save to a DB
  res.status(201).json(newItem);
});

// PUT – replace item by id
app.put('/items/:id', (req, res) => {
  const { id } = req.params;
  // update logic
  res.json({ id, ...req.body });
});

// PATCH – partial update
app.patch('/items/:id', (req, res) => {
  const { id } = req.params;
  // partial update logic
  res.json({ id, updates: req.body });
});

// DELETE – remove item
app.delete('/items/:id', (req, res) => {
  const { id } = req.params;
  // delete logic
  res.json({ message: 'deleted', id });
});
```

## Status codes cheat‑sheet

- **200** – OK
- **201** – Created (POST)
- **204** – No Content (successful DELETE)
- **400** – Bad Request
- **404** – Not Found
- **500** – Internal Server Error

### Continue learning

- [Route parameters](/tutorials/express/route-parameters)
- [Query parameters](/tutorials/express/query-parameters)
