---
title: "Routing & Controllers"
slug: "express/routing"
category: "Express.js"
description: "Placeholder topic for route parameters, routers, and handlers."
difficulty: "beginner"
prerequisites:
  - "HTTP Methods"
relatedTopics:
  - "express/http-methods"
  - "express/route-parameters"
previousTopic: "express/http-methods"
nextTopic: "express/route-parameters"
---

# Routing & Controllers

## Basic routing

```js
const express = require('express');
const app = express();

app.get('/users', (req, res) => {
  res.json({ message: 'List of users' });
});

app.post('/users', (req, res) => {
  const user = req.body;
  // save user
  res.status(201).json(user);
});
```

## Router module

Split routes into a separate file using `express.Router()`:

**routes/users.js**

```js
const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {
  res.json({ route: 'get users' });
});

router.post('/', (req, res) => {
  res.json({ route: 'create user' });
});

module.exports = router;
```

**index.js**

```js
import express from 'express';
import userRouter from './routes/users';

const app = express();
app.use('/users', userRouter);   // mount the router

app.listen(3000, () => console.log('Running on port 3000'));
```

### Continue

- [Route parameters](/tutorials/express/route-parameters)
- [Query parameters](/tutorials/express/query-parameters)
