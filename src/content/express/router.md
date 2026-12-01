---
title: "Express Router"
slug: "express/router"
category: "Express.js"
description: "Modularizing routes with `express.Router()` and organizing code."
difficulty: "beginner"
prerequisites:
  - "Request & Response Objects"
relatedTopics:
  - "express/controllers"
  - "express/rest-api"
previousTopic: "express/request-response"
nextTopic: "express/controllers"
---

# Express Router

## Why use a Router?

- Keep route handlers organized by feature or resource.
- Mount routers on specific base paths.
- Enable multiple developers to work on different route files simultaneously.

## Basic example

**api/posts.js**

```js
import express from 'express';
const router = express.Router();

// GET /api/posts
router.get('/', (req, res) => {
  res.json({ message: 'List of posts' });
});

// POST /api/posts
router.post('/', (req, res) => {
  const post = req.body;
  res.status(201).json(post);
});

export default router;
```

**index.js**

```js
import express from 'express';
import postsRouter from './api/posts';

const app = express();
app.use('/api/posts', postsRouter);   // mount under /api/posts

app.listen(3000, () => console.log('Server running on port 3000'));
```

## Router options

```js
const router = express.Router({ mergeParams: true });
// mergeParams allows accessing parent router's params (e.g., /users/:id/posts)
```

### Continue

- [Controllers](/tutorials/express/controllers)
- [REST API Development](/tutorials/express/rest-api)
