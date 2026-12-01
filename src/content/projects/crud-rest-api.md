---
title: "CRUD REST API"
slug: "projects/crud-rest-api"
category: "Projects"
description: "Build a CRUD REST API with Express and in-memory storage."
difficulty: "beginner"
prerequisites:
  - "Express.js"
  - "REST API Design"
relatedTopics:
  - "express/rest-api"
previousTopic: "projects/basic-node-http-server"
nextTopic: "projects/student-management-api"
---

# Project 2: CRUD REST API

## 1. Problem Statement

Build a REST API that performs Create, Read, Update, Delete operations on a resource (items) using Express, with in-memory storage.

## 2. Requirements

- `GET /items` — list all items.
- `GET /items/:id` — get one item.
- `POST /items` — create item (name required).
- `PUT /items/:id` — update item.
- `DELETE /items/:id` — delete item.
- Return proper status codes and JSON errors.

## 3. Technologies Used

- Node.js, Express
- No database (in-memory array)

## 4. Folder Structure

```
crud-rest-api/
├── server.js
├── routes/items.js
├── package.json
```

## 5. Installation Instructions

```bash
mkdir crud-rest-api && cd crud-rest-api
npm init -y
npm i express
```

## 6. Implementation Steps

1. Initialize Express app.
2. Add JSON body parser.
3. Create in-memory array.
4. Implement route handlers.
5. Mount router.
6. Start server.

## 7. Complete Source Code

```js
// server.js
const express = require('express');
const app = express();
app.use(express.json());

let items = [];
let nextId = 1;

app.get('/items', (req, res) => res.json(items));

app.get('/items/:id', (req, res) => {
  const item = items.find((i) => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
});

app.post('/items', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'name is required' });
  const item = { id: nextId++, name };
  items.push(item);
  res.status(201).json(item);
});

app.put('/items/:id', (req, res) => {
  const item = items.find((i) => i.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: 'Not found' });
  item.name = req.body.name ?? item.name;
  res.json(item);
});

app.delete('/items/:id', (req, res) => {
  const idx = items.findIndex((i) => i.id === Number(req.params.id));
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  items.splice(idx, 1);
  res.status(204).send();
});

app.listen(3000, () => console.log('CRUD API on http://localhost:3000'));
```

## 8. Explanation of Important Files

- `server.js`: All routes and in-memory storage in one file for simplicity.

## 9. API Testing Instructions

```bash
# Create
curl -X POST http://localhost:3000/items -H 'Content-Type: application/json' -d '{"name":"Book"}'
# List
curl http://localhost:3000/items
# Get
curl http://localhost:3000/items/1
# Update
curl -X PUT http://localhost:3000/items/1 -H 'Content-Type: application/json' -d '{"name":"Updated Book"}'
# Delete
curl -X DELETE http://localhost:3000/items/1
```

## 10. Expected Results

- Created item returned with id.
- List shows all items.
- Update modifies name.
- Delete returns 204 and removes item.

## 11. Common Errors

- `Cannot POST /items`: missing `express.json()` middleware.
- `NaN` id: ensure route param converted to Number.
- Data lost on restart (in-memory only).