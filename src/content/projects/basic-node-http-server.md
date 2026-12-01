---
title: "Basic Node.js HTTP Server"
slug: "projects/basic-node-http-server"
category: "Projects"
description: "Build a basic HTTP server using only Node.js core modules."
difficulty: "beginner"
prerequisites:
  - "Node.js"
  - "HTTP Protocol"
relatedTopics:
  - "nodejs/http-module"
previousTopic: null
nextTopic: "projects/crud-rest-api"
---

# Project 1: Basic Node.js HTTP Server

## 1. Problem Statement

Create a simple HTTP server without any framework (only Node.js core modules) that responds to different routes and demonstrates request/response handling.

## 2. Requirements

- Listen on a configurable port (default 3000).
- Handle `GET /` returning a welcome message.
- Handle `GET /about` returning project info.
- Handle `GET /time` returning current server time.
- Return `404` for unknown routes.
- Log each request to the console.

## 3. Technologies Used

- Node.js (core `http` and `url` modules)
- No external dependencies

## 4. Folder Structure

```
basic-http-server/
├── server.js
├── package.json
└── .env (optional)
```

## 5. Installation Instructions

```bash
mkdir basic-http-server && cd basic-http-server
npm init -y
```

No packages to install. Node.js LTS is required.

## 6. Implementation Steps

1. Create `server.js`.
2. Import `http` module.
3. Create server with request handler.
4. Parse URL and method.
5. Route to handlers.
6. Listen on port.

## 7. Complete Source Code

```js
// server.js
const http = require('http');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  const { method, url } = req;
  console.log(`${method} ${url}`);

  if (method === 'GET' && url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    return res.end('Welcome to the Basic Node.js HTTP Server!');
  }

  if (method === 'GET' && url === '/about') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ name: 'Basic HTTP Server', version: '1.0.0' }));
  }

  if (method === 'GET' && url === '/time') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ now: new Date().toISOString() }));
  }

  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not Found' }));
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
```

## 8. Explanation of Important Files

- `server.js`: Creates the HTTP server, routes requests, and sends responses.
- `package.json`: Project metadata and scripts.

## 9. API Testing Instructions

```bash
node server.js
curl http://localhost:3000/
curl http://localhost:3000/about
curl http://localhost:3000/time
curl http://localhost:3000/unknown
```

## 10. Expected Results

- `GET /` → `Welcome to the Basic Node.js HTTP Server!`
- `GET /about` → JSON with name and version.
- `GET /time` → JSON with current timestamp.
- `GET /unknown` → 404 JSON error.

## 11. Common Errors

- `EADDRINUSE`: Port already in use; change PORT or kill process.
- `Cannot GET /`: route not matched; check URL and method.
- Forgetting `res.end()` causing hanging requests.