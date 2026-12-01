---
title: "Built-in HTTP Module"
slug: "nodejs/http-module"
category: "Node.js"
description: "Build working HTTP servers directly with Node.js's built-in node:http module—parsing URLs, query strings, headers, and JSON request bodies without frameworks."
difficulty: "beginner"
prerequisites:
  - "Events & EventEmitter"
  - "Requests, Headers & Payloads"
relatedTopics:
  - "express"
  - "nodejs/runtime"
  - "backend-fundamentals/http-protocol"
previousTopic: "nodejs/events"
nextTopic: "nodejs/runtime"
---

## How `node:http` Works

Before learning Express.js, building a small API with Node.js's built-in **`node:http`** module shows you what every Node web framework actually runs on top of.

When you call `http.createServer((req, res) => { ... })`:

- **`req` (`http.IncomingMessage`)**: A **Readable stream** and `EventEmitter` carrying `.method`, `.url`, `.headers`, and streamed request body chunks.
- **`res` (`http.ServerResponse`)**: A **Writable stream** used to set status codes (`res.writeHead`), headers, and write/end the response body (`res.end`).

## Reading Request URLs, Query Params & JSON Bodies

Because `req` is a stream, a `POST` body may arrive across multiple chunks. Using `for await (const chunk of req)` collects the body asynchronously without blocking the event loop:

```js
import http from 'node:http'

const notes = [{ id: 1, title: 'Explore node:http' }]

function sendJson(res, statusCode, data) {
  const body = JSON.stringify(data)
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  })
  res.end(body)
}

async function readJsonBody(req) {
  const chunks = []
  for await (const chunk of req) {
    chunks.push(chunk)
  }
  const raw = Buffer.concat(chunks).toString('utf8')
  return raw ? JSON.parse(raw) : {}
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`)

  try {
    if (req.method === 'GET' && url.pathname === '/api/notes') {
      return sendJson(res, 200, { data: notes })
    }

    if (req.method === 'POST' && url.pathname === '/api/notes') {
      const payload = await readJsonBody(req)
      if (!payload.title?.trim()) {
        return sendJson(res, 400, { error: 'title is required' })
      }

      const created = { id: notes.length + 1, title: payload.title.trim() }
      notes.push(created)
      return sendJson(res, 201, created)
    }

    return sendJson(res, 404, { error: 'Route not found' })
  } catch (err) {
    if (err instanceof SyntaxError) {
      return sendJson(res, 400, { error: 'Invalid JSON payload' })
    }
    return sendJson(res, 500, { error: 'Internal server error' })
  }
})

server.listen(3000, () => {
  console.log('HTTP server running at http://localhost:3000')
})
```

## Testing the Server with `curl`

Run `node server.js` in one terminal, then test both endpoints in another:

```bash
curl http://localhost:3000/api/notes
curl -X POST http://localhost:3000/api/notes \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Express next"}'
```

Expected output:

```json
{"data":[{"id":1,"title":"Explore node:http"}]}
{"id":2,"title":"Learn Express next"}
```

> [!TIP]
> Passing `Buffer.byteLength(body)` for `Content-Length` is accurate even when responses contain multi-byte UTF-8 characters like accented letters or emojis.

## Why Frameworks Like Express Exist

Writing raw `node:http` servers works cleanly for tiny health-check services, but as an API grows to 40 endpoints you quickly end up reinventing:

- Dynamic route parameters (`/api/notes/:id`)
- Reusable authentication and validation middleware chains
- Automatic JSON body parsing and size limits
- Centralized error handling

Express.js wraps `node:http` to provide all of those features cleanly while keeping `req` and `res` compatible with Node's underlying HTTP streams.

## Common Mistakes

- **Forgetting `return` after `res.end(...)`**: Calling `sendJson(...)` without `return` continues executing the rest of the function and triggers `ERR_HTTP_HEADERS_SENT` (*"Cannot set headers after they are sent to the client"*).
- **Splitting `req.url` manually instead of using `new URL()`**: Manual string splitting breaks as soon as a URL includes query strings like `/api/notes?archived=false`.

## Summary

The built-in `node:http` module powers every Node.js web server by exposing incoming requests (`req`) as readable streams and responses (`res`) as writable streams. Understanding it directly demystifies how Express works under the hood.
