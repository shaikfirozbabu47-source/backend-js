---
title: "REST API Development"
slug: "express/rest-api"
category: "Express.js"
description: "Building CRUD APIs following REST conventions, resource naming, and HTTP methods."
difficulty: "intermediate"
prerequisites:
  - "Controllers"
relatedTopics:
  - "express/controllers"
  - "express/validation"
previousTopic: "express/controllers"
nextTopic: "express/validation"
---

# REST API Development

## REST fundamentals

- **Resources** are identified by URLs (e.g., `/users`, `/posts/:id`).
- Use **standard HTTP methods** for CRUD:
  - `GET` – retrieve a resource or collection
  - `POST` – create a new resource
  - `PUT` – replace a resource entirely
  - `PATCH` – partially update a resource
  - `DELETE` – remove a resource
- Return appropriate **status codes**.

## Example: Simple User API

**controllers/userController.js**

```js
import { v4 as uuidv4 } from 'uuid';

export const listUsers = (req, res) => {
  // normally fetch from DB
  res.json([{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }]);
};

export const createUser = (req, res) => {
  const { name } = req.body;
  const newUser = { id: uuidv4(), name };
  res.status(201).json(newUser);
};

export const getUserById = (req, res) => {
  const { id } = req.params;
  // find user by id
  res.json({ id, name: 'Sample User' });
};

export const updateUser = (req, res) => {
  const { id } = req.params;
  const updates = req.body;
  res.json({ id, ...updates });
};

export const deleteUser = (req, res) => {
  const { id } = req.params;
  res.json({ message: 'deleted', id });
};
```

**routes/userRoutes.js**

```js
import express from 'express';
import {
  listUsers,
  createUser,
  getUserById,
  updateUser,
  deleteUser,
} from '../controllers/userController';

const router = express.Router();

router.get('/', listUsers);
router.post('/', createUser);
router.get('/:id', getUserById);
router.patch('/:id', updateUser);
router.delete('/:id', deleteUser);

export default router;
```

**index.js**

```js
import express from 'express';
import userRouter from './routes/userRoutes';

const app = express();
app.use(express.json());
app.use('/api/users', userRouter);

app.listen(3000, () => console.log('REST API running on port 3000'));
```

## Best practices

- Use **noun**‑based URLs (`/users`, not `/getUsers`).
- Keep responses **stateless**.
- Apply **validation** on incoming payloads.
- Centralize **error handling** (next topic).

### Continue

- [Validation](/tutorials/express/validation)
- [Centralized Error Handling](/tutorials/express/centralized-error-handling)
