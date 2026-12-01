---
title: "Express.js Installation"
slug: "express/installation"
category: "Express.js"
description: "How to add Express to a Node.js project and run your first server."
difficulty: "beginner"
prerequisites:
  - "Node.js installed"
  - "npm or yarn available"
relatedTopics:
  - "express/creating-server"
  - "npm-packages/dotenv"
previousTopic: "express"
nextTopic: "express/creating-server"
---

# Installing Express

## 1️⃣ Initialize a Node.js project

If you haven't already, create a new directory and initialize a package.json:

```bash
mkdir my-express-app
cd my-express-app
npm init -y
```

## 2️⃣ Install Express

```bash
npm i express
```

## 3️⃣ Create your entry point

Create a file named `index.js` (or `server.js`) and add the following minimal setup:

```js
// index.js
import express from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

// Simple route
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
```

## 4️⃣ Run the server

```bash
node index.js
# or, for auto‑restart during development:
npx nodemon index.js
```

Open your browser to `http://localhost:3000` and you should see **"Hello World!"**.

## 5️⃣ Add environment variables (optional)

Create a `.env` file in the root:

```
PORT=3000
```

Then load it early in your app:

```js
import 'dotenv/config';
```

### 📌 Quick checklist

- [ ] `npm i express` installed
- [ ] `index.js` (or `server.js`) created
- [ ] `node index.js` runs without errors
- [ ] Browser shows the expected response
