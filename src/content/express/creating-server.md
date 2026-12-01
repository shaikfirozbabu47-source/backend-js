---
title: "Creating an Express Server"
slug: "express/creating-server"
category: "Express.js"
description: "Setting up an Express app, listening on a port, and basic request handling."
difficulty: "beginner"
prerequisites:
  - "Express installed"
relatedTopics:
  - "express/http-methods"
  - "express/routing"
previousTopic: "express/installation"
nextTopic: "express/http-methods"
---

# Creating Your First Express Server

## App initialization

```js
import express from 'express';
import 'dotenv/config';

const app = express();
```

## Built‑in middleware

Express doesn't parse request bodies by default. Add these two middlewares for JSON and url‑encoded data:

```js
app.use(express.json());   // parse JSON bodies
app.use(express.urlencoded({ extended: true })); // parse form data
```

## Listening on a port

```js
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
```

## Testing

Start the server (`node index.js` or `npx nodemon index.js`) and open:

- `http://localhost:3000/` → should respond with the route handler output.

### Next steps

- Define additional routes using different HTTP methods.
- Learn about **route parameters** and **query parameters**.
