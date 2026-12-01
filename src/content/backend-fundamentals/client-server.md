---
title: "Client-Server Architecture"
slug: "backend-fundamentals/client-server"
category: "Backend Fundamentals"
description: "Understand how clients and servers divide responsibilities over a network, how multiple clients share one backend, and how Node.js acts as a server process."
difficulty: "beginner"
prerequisites:
  - "What Is Backend Development? (Frontend vs Backend)"
relatedTopics:
  - "backend-fundamentals/how-the-internet-works"
  - "backend-fundamentals/http-protocol"
  - "nodejs/http-module"
previousTopic: "backend-fundamentals/what-is-backend"
nextTopic: "backend-fundamentals/how-the-internet-works"
---

## What Is Client-Server Architecture?

**Client-server architecture** is a distributed system model where work is divided between two distinct roles over a network:

- **Client (Service Requester)**: An application that initiates communication when a user or automated job needs data or an action performed. Examples include web browsers, iOS/Android apps, desktop tools, and `curl`.
- **Server (Service Provider)**: A continuously running process bound to a network port that waits for incoming requests, executes backend logic, reads or writes data, and sends back responses.

Unlike a local script that runs once and exits, a backend server stays alive 24/7, ready to handle requests from thousands of clients concurrently.

```text
+--------------------+
|   Web Browser      | ----+
+--------------------+     |
                           |      Network       +-----------------------+       +-----------+
+--------------------+     +------------------> |                       |       |           |
|   Mobile App       | -----------------------> |    Backend Server     | <---> |  Database |
+--------------------+     |  (HTTP Requests)   |  (Port 3000 / 443)    |       |  (MySQL)  |
                           |                    +-----------------------+       +-----------+
+--------------------+     |
|   CLI / Script     | ----+
+--------------------+
```

## Request-Response Cycle

In classic client-server communication, the client **always** initiates the conversation:

1. **Connect**: The client opens a network connection to the server's IP address and port number (for example, port `443` for HTTPS or `3000` during local development).
2. **Request**: The client transmits a formatted request specifying what resource or action it wants.
3. **Process**: The server parses the request, validates credentials and input, and queries any needed databases or services.
4. **Respond**: The server writes a structured response (status code, metadata headers, and body payload) back over the connection.

> [!NOTE]
> One backend server can serve a React web app, a mobile app, and partner webhooks simultaneously because every client speaks the same network protocol (HTTP) and data format (JSON).

## Ports and Listening Processes

An IP address identifies a machine on a network, while a **port** (an integer from `0` to `65535`) identifies a specific program running on that machine. When you run a Node.js backend locally on port `3000` and MySQL on port `3306`, both processes run on `localhost` (`127.0.0.1`) without colliding because they listen on different ports.

### Example Node.js Server

Even without third-party frameworks, Node.js includes the built-in `node:http` module to create a working server process:

```js
import http from 'node:http'

const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ status: 'ok', uptime: process.uptime() }))
    return
  }

  res.writeHead(404, { 'Content-Type': 'application/json' })
  res.end(JSON.stringify({ error: 'Route not found' }))
})

server.listen(3000, () => {
  console.log('Server listening on http://localhost:3000')
})
```

Start the server and send a client request from a terminal:

```bash
node server.js
curl http://localhost:3000/health
```

The server returns this JSON response:

```json
{
  "status": "ok",
  "uptime": 12.418
}
```

## Key Properties of Modern Backend Servers

- **Statelessness**: Instead of storing each user's temporary conversation inside server RAM, modern HTTP backends treat every request independently and store durable state in a database or shared cache. This allows you to run multiple copies of your backend behind a load balancer.
- **Separation of concerns**: Frontend deployments (static HTML/JS/CSS on a CDN) and backend deployments (API servers + databases) can be updated, scaled, and monitored independently.

> [!WARNING]
> Avoid storing critical user state in global JavaScript variables inside your server process. If the server restarts—or if a load balancer routes the next request to a second server instance—in-memory variables are lost.

## Summary

Client-server architecture separates user-facing clients from long-running backend servers over a network. Clients initiate requests to a host and port, and the server validates, processes, persists, and responds cleanly—allowing multiple client applications to share one secure backend.
