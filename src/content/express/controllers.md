---
title: "Controllers"
slug: "express/controllers"
category: "Express.js"
description: "Separating business logic from routes using controller functions."
difficulty: "beginner"
prerequisites:
  - "Express Router"
relatedTopics:
  - "express/router"
  - "express/rest-api"
previousTopic: "express/router"
nextTopic: "express/rest-api"
---

# Controllers

## Concept

A **controller** is a function (or object method) that contains the business logic for a route. The route handler simply delegates to the controller.

## Example structure

**controllers/userController.js**

```js
export const getUser = (req, res) => {
  const { id } = req.params;
  // DB query or business logic
  res.json({ id, name: 'John Doe' });
};

export const createUser = (req, res) => {
  const { body } = req;
  // validate & save
  res.status(201).json(body);
};
```

**routes/userRoutes.js**

```js
import express from 'express';
import { getUser, createUser } from '../controllers/userController';

const router = express.Router();

router.get('/:id', getUser);
router.post('/', createUser);

export default router;
```

**index.js**

```js
import express from 'express';
import userRouter from './routes/userRoutes';

const app = express();
app.use('/users', userRouter);

app.listen(3000, () => console.log('Listening on port 3000'));
```

## Benefits

- Single responsibility per file.
- Easier unit testing (mock the controller).
- Reusable logic across multiple routes.

### Continue

- [REST API Development](/tutorials/express/rest-api)
- [Validation](/tutorials/express/validation)
